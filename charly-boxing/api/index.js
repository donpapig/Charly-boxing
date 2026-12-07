const crypto = require('crypto');

const memoryLeads = [];

function getEnv(key, fallback = '') {
  return (process.env[key] || fallback).trim();
}

function supabaseConfigured() {
  const url = getEnv('SUPABASE_URL');
  const key = getEnv('SUPABASE_SERVICE_ROLE_KEY') || getEnv('SUPABASE_PUBLISHABLE_KEY');
  return url.startsWith('https://') && Boolean(key);
}

async function supabaseFetch(method, path, payload) {
  const base = getEnv('SUPABASE_URL').replace(/\/+$/, '');
  const key = getEnv('SUPABASE_SERVICE_ROLE_KEY') || getEnv('SUPABASE_PUBLISHABLE_KEY');
  const res = await fetch(`${base}/rest/v1/${path.replace(/^\/+/, '')}`, {
    method,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
    },
    body: payload !== undefined ? JSON.stringify(payload) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${text}`);
  return text ? JSON.parse(text) : [];
}

function signSession(username) {
  const secret = getEnv('SESSION_SECRET', 'charly-dev-secret');
  const sig = crypto.createHmac('sha256', secret).update(username).digest('hex');
  return `${username}.${sig}`;
}

function verifySession(token) {
  if (!token || !token.includes('.')) return false;
  const [username] = token.split('.', 1);
  const expected = signSession(username);
  return token.length === expected.length && crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}

function isAdmin(req) {
  const cookie = req.headers.cookie || '';
  const match = cookie.match(/(?:^|;\s*)cb_admin=([^;]+)/);
  return Boolean(match && verifySession(decodeURIComponent(match[1])));
}

module.exports = async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const path = url.pathname;

  const send = (status, data, headers = {}) => {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers });
    res.end(JSON.stringify(data));
  };

  if (req.method === 'GET' && path === '/api/admin/me') {
    return send(200, {
      authenticated: isAdmin(req),
      storageMode: supabaseConfigured() ? 'supabase' : 'memory',
    });
  }

  if (req.method === 'POST' && path === '/api/admin/login') {
    const password = String(req.body?.password || '');
    const expected = getEnv('ADMIN_PASSWORD', 'charly-admin-2026');
    if (password !== expected) return send(401, { error: 'Invalid password' });
    const token = signSession('admin');
    return send(200, { authenticated: true }, {
      'Set-Cookie': `cb_admin=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`,
    });
  }

  if (req.method === 'POST' && path === '/api/admin/logout') {
    return send(200, { authenticated: false }, {
      'Set-Cookie': 'cb_admin=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0',
    });
  }

  if (req.method === 'GET' && path === '/api/leads') {
    if (!isAdmin(req)) return send(401, { error: 'Unauthorized' });
    try {
      const rows = supabaseConfigured()
        ? await supabaseFetch('GET', 'cb_leads?select=*&order=created_at.desc')
        : memoryLeads;
      return send(200, { leads: rows, storageMode: supabaseConfigured() ? 'supabase' : 'memory' });
    } catch (err) {
      return send(500, { error: err.message });
    }
  }

  if (req.method === 'POST' && path === '/api/leads') {
    try {
      const body = req.body || {};
      const record = {
        name: String(body.name || '').trim() || 'Client',
        goal: String(body.goal || '').trim(),
        package: String(body.package || '').trim(),
        location: String(body.location || '').trim(),
        note: String(body.note || '').trim(),
        language: String(body.language || 'fr').trim(),
        status: 'new',
      };
      if (supabaseConfigured()) {
        const inserted = await supabaseFetch('POST', 'cb_leads', record);
        return send(201, { lead: inserted[0] || record });
      }
      record.id = crypto.randomBytes(12).toString('hex');
      record.created_at = new Date().toISOString();
      memoryLeads.unshift(record);
      return send(201, { lead: record });
    } catch (err) {
      return send(500, { error: err.message });
    }
  }

  if (req.method === 'PATCH' && path.startsWith('/api/leads/')) {
    if (!isAdmin(req)) return send(401, { error: 'Unauthorized' });
    const id = decodeURIComponent(path.slice('/api/leads/'.length).replace(/\/+$/, ''));
    const status = String(req.body?.status || '').trim();
    if (!['new', 'contacted', 'booked', 'archived'].includes(status)) {
      return send(400, { error: 'Invalid status' });
    }
    try {
      if (supabaseConfigured()) {
        const updated = await supabaseFetch('PATCH', `cb_leads?id=eq.${encodeURIComponent(id)}`, { status });
        return send(200, { lead: updated[0] || null });
      }
      const row = memoryLeads.find((r) => r.id === id);
      if (!row) return send(404, { error: 'Not found' });
      row.status = status;
      return send(200, { lead: row });
    } catch (err) {
      return send(500, { error: err.message });
    }
  }

  return send(404, { error: 'Not found' });
};
