const crypto = require('crypto');

function getEnv(key) {
  return String(process.env[key] || '').trim();
}

function supabaseConfigured() {
  return getEnv('SUPABASE_URL').startsWith('https://') &&
    Boolean(getEnv('SUPABASE_SERVICE_ROLE_KEY') || getEnv('SUPABASE_PUBLISHABLE_KEY') || getEnv('SUPABASE_ANON_KEY'));
}

function supabaseAdminConfigured() {
  return getEnv('SUPABASE_URL').startsWith('https://') &&
    Boolean(getEnv('SUPABASE_SERVICE_ROLE_KEY'));
}

async function supabaseFetch(method, path, payload, admin = false) {
  const base = getEnv('SUPABASE_URL').replace(/\/+$/, '');
  const serviceKey = getEnv('SUPABASE_SERVICE_ROLE_KEY');
  const anonKey = getEnv('SUPABASE_ANON_KEY');
  const publishableKey = getEnv('SUPABASE_PUBLISHABLE_KEY');
  const key = admin ? serviceKey : (anonKey || publishableKey || serviceKey);
  const bearer = admin ? serviceKey : (anonKey || serviceKey);
  if (!base || !key) throw new Error('Supabase is not configured for this operation');
  const headers = {
    apikey: key,
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  };
  // Publishable API keys are not JWTs; omit Authorization for them so PostgREST
  // applies its default anon role. Legacy anon/service-role JWTs remain valid bearers.
  if (bearer) headers.Authorization = `Bearer ${bearer}`;
  const res = await fetch(`${base}/rest/v1/${path.replace(/^\/+/, '')}`, {
    method,
    headers,
    body: payload !== undefined ? JSON.stringify(payload) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Supabase request failed (${res.status})`);
  return text ? JSON.parse(text) : [];
}

function sessionReady() {
  return getEnv('SESSION_SECRET').length >= 32;
}

function signSession(username) {
  const secret = getEnv('SESSION_SECRET');
  const sig = crypto.createHmac('sha256', secret).update(username).digest('hex');
  return `${username}.${sig}`;
}

function verifySession(token) {
  if (!sessionReady() || !token || !token.includes('.')) return false;
  const username = token.split('.', 1)[0];
  const expected = signSession(username);
  try {
    return token.length === expected.length &&
      crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  } catch {
    return false;
  }
}

function isAdmin(req) {
  const cookie = req.headers.cookie || '';
  const entry = cookie.split(';').map(part => part.trim()).find(part => part.startsWith('cb_admin='));
  if (!entry) return false;
  try { return verifySession(decodeURIComponent(entry.slice('cb_admin='.length))); } catch { return false; }
}
module.exports = async (req, res) => {
  const url = new URL(req.url, `https://${req.headers.host || 'localhost'}`);
  const path = url.pathname;

  const send = (status, data, headers = {}) => {
    res.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...headers,
    });
    res.end(JSON.stringify(data));
  };

  if (req.method === 'GET' && path === '/api/admin/me') {
    return send(200, {
      authenticated: isAdmin(req),
      storageMode: supabaseConfigured() ? 'supabase' : 'not_configured',
      adminStorageReady: supabaseAdminConfigured(),
    });
  }

  if (req.method === 'POST' && path === '/api/admin/login') {
    const expected = getEnv('ADMIN_PASSWORD');
    if (!expected || !sessionReady()) {
      return send(503, { error: 'Set ADMIN_PASSWORD and a SESSION_SECRET of at least 32 characters in Vercel Environment Variables.' });
    }
    const password = String(req.body?.password || '');
    const passMatch = password.length === expected.length &&
      crypto.timingSafeEqual(Buffer.from(password), Buffer.from(expected));
    if (!passMatch) return send(401, { error: 'Invalid password' });
    const token = signSession('admin');
    const secure = process.env.NODE_ENV === 'production' || req.headers['x-forwarded-proto'] === 'https';
    return send(200, { authenticated: true }, {
      'Set-Cookie': `cb_admin=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400${secure ? '; Secure' : ''}`,
    });
  }

  if (req.method === 'POST' && path === '/api/admin/logout') {
    const secure = process.env.NODE_ENV === 'production' || req.headers['x-forwarded-proto'] === 'https';
    return send(200, { authenticated: false }, {
      'Set-Cookie': `cb_admin=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure ? '; Secure' : ''}`,
    });
  }

  if (req.method === 'GET' && path === '/api/leads') {
    if (!isAdmin(req)) return send(401, { error: 'Unauthorized' });
    if (!supabaseAdminConfigured()) return send(503, { error: 'CRM persistence is not configured. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Vercel.' });
    try {
      const rows = await supabaseFetch('GET', 'cb_leads?select=*&order=created_at.desc', undefined, true);
      return send(200, { leads: rows, storageMode: 'supabase' });
    } catch {
      return send(500, { error: 'Could not load CRM leads from Supabase.' });
    }
  }

  if (req.method === 'POST' && path === '/api/leads') {
    if (!supabaseConfigured()) return send(503, { error: 'Booking form is temporarily unavailable. Please contact Charly directly on WhatsApp.' });
    const body = req.body || {};
    const record = {
      name: String(body.name || '').trim().slice(0, 120) || 'Client',
      goal: String(body.goal || '').trim().slice(0, 160),
      package: String(body.package || '').trim().slice(0, 160),
      location: String(body.location || '').trim().slice(0, 160),
      note: String(body.note || '').trim().slice(0, 1000),
      language: String(body.language || 'fr').trim().slice(0, 8),
      status: 'new',
    };
    if (!record.goal || !record.package || !record.location) {
      return send(400, { error: 'Please provide goal, package, and training location.' });
    }
    try {
      const inserted = await supabaseFetch('POST', 'cb_leads', record);
      return send(201, { lead: inserted[0] || record });
    } catch {
      return send(500, { error: 'Could not save booking request. Please contact Charly directly on WhatsApp.' });
    }
  }

  if (req.method === 'PATCH' && path.startsWith('/api/leads/')) {
    if (!isAdmin(req)) return send(401, { error: 'Unauthorized' });
    if (!supabaseAdminConfigured()) return send(503, { error: 'CRM updates require SUPABASE_SERVICE_ROLE_KEY in Vercel.' });
    const id = decodeURIComponent(path.slice('/api/leads/'.length).split('/').filter(Boolean).join('/'));
    const status = String(req.body?.status || '').trim();
    if (!['new', 'contacted', 'booked', 'archived'].includes(status)) {
      return send(400, { error: 'Invalid status' });
    }
    try {
      const updated = await supabaseFetch('PATCH', `cb_leads?id=eq.${encodeURIComponent(id)}`, { status }, true);
      return send(200, { lead: updated[0] || null });
    } catch {
      return send(500, { error: 'Could not update lead status in Supabase.' });
    }
  }

  return send(404, { error: 'Not found' });
};
