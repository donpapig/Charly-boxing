(() => {
  const byId = (id) => document.getElementById(id);
  const loginBox = byId('crm-login');
  const desk = byId('crm-desk');
  const tbody = byId('crm-tbody');

  async function checkAuth() {
    try {
      const res = await fetch('/api/admin/me');
      if (!res.ok) throw new Error();
      const data = await res.json();
      if (data.authenticated) {
        loginBox.hidden = true;
        desk.hidden = false;
        await loadLeads();
        return;
      }
    } catch {}
    desk.hidden = true;
    loginBox.hidden = false;
  }

  async function loadLeads() {
    const res = await fetch('/api/leads');
    if (res.status === 401) {
      desk.hidden = true;
      loginBox.hidden = false;
      return;
    }
    const data = await res.json();
    if (!res.ok) {
      byId('crm-storage').textContent = data.error || 'CRM unavailable';
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:2rem;color:#f87171;">${esc(data.error || 'Unable to load CRM')}</td></tr>`;
      return;
    }
    const leads = data.leads || [];
    byId('crm-storage').textContent =
      data.storageMode === 'supabase'
        ? 'Base de données : Supabase connecté'
        : 'Mode mémoire temporaire (ajoutez vos clés Supabase dans Vercel pour persister)';

    if (!leads.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--muted-light);">Aucune demande enregistrée pour le moment.</td></tr>';
      return;
    }

    tbody.innerHTML = leads.map((l) => `
      <tr>
        <td><strong>${esc(l.name)}</strong></td>
        <td>${esc(l.goal)}</td>
        <td>${esc(l.package)}</td>
        <td>${esc(l.location)}</td>
        <td>${esc(l.note || '—')}</td>
        <td>
          <select class="crm-select" data-id="${esc(l.id)}">
            <option value="new" ${l.status === 'new' ? 'selected' : ''}>Nouveau</option>
            <option value="contacted" ${l.status === 'contacted' ? 'selected' : ''}>Contacté</option>
            <option value="booked" ${l.status === 'booked' ? 'selected' : ''}>Réservé</option>
            <option value="archived" ${l.status === 'archived' ? 'selected' : ''}>Archivé</option>
          </select>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('.crm-select').forEach((sel) => {
      sel.addEventListener('change', async () => {
        await fetch(`/api/leads/${encodeURIComponent(sel.dataset.id)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: sel.value }),
        });
      });
    });
  }

  byId('crm-login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    byId('crm-error').hidden = true;
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: byId('crm-password').value }),
    });
    if (res.ok) {
      byId('crm-password').value = '';
      await checkAuth();
    } else {
      const data = await res.json().catch(() => ({}));
      byId('crm-error').textContent = data.error || 'Mot de passe incorrect.';
      byId('crm-error').hidden = false;
    }
  });

  byId('crm-logout').addEventListener('click', async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    await checkAuth();
  });

  byId('crm-refresh').addEventListener('click', loadLeads);

  function esc(v) {
    return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  checkAuth();
})();
