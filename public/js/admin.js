(function () {
  const loginView = document.getElementById('loginView');
  const dashboardView = document.getElementById('dashboardView');
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');
  const defaultPassBanner = document.getElementById('defaultPassBanner');
  const notifyBadge = document.getElementById('notifyBadge');

  const quotesList = document.getElementById('quotesList');
  const quoteDetail = document.getElementById('quoteDetail');
  const searchInput = document.getElementById('searchInput');
  const budgetFilter = document.getElementById('budgetFilter');

  const state = {
    quotes: [],
    stats: {},
    statusFilter: 'all',
    budgetFilter: 'all',
    search: '',
    selectedRef: null
  };

  function refreshIcons() {
    if (window.lucide) window.lucide.createIcons();
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove('opacity-0', 'translate-y-2');
    toast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(window.__adminToastTimer);
    window.__adminToastTimer = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 2200);
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDate(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      return d.toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return iso;
    }
  }

  function statusBadge(status) {
    const map = {
      new: { label: 'New', cls: 'bg-crimson/15 border-crimson/40 text-crimson' },
      contacted: { label: 'Contacted', cls: 'bg-sky-500/15 border-sky-500/40 text-sky-300' },
      proposal_sent: { label: 'Proposal Sent', cls: 'bg-amber-500/15 border-amber-500/40 text-amber-300' },
      won: { label: 'Won', cls: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300' },
      archived: { label: 'Archived', cls: 'bg-white/5 border-white/15 text-zinc-400' }
    };
    const info = map[status] || map.new;
    return `<span class="px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${info.cls}">${info.label}</span>`;
  }

  function cleanPhoneForWa(phone) {
    let digits = String(phone || '').replace(/\D/g, '');
    if (digits.length === 10) digits = '91' + digits;
    return digits;
  }

  async function checkSession() {
    try {
      const res = await fetch('/api/admin/session');
      const data = await res.json();
      if (data.authenticated) {
        showDashboard(data);
      } else {
        showLogin();
      }
    } catch {
      showLogin();
    }
  }

  function showLogin() {
    loginView.classList.remove('hidden');
    dashboardView.classList.add('hidden');
    refreshIcons();
  }

  function showDashboard(meta) {
    loginView.classList.add('hidden');
    dashboardView.classList.remove('hidden');
    if (meta && meta.using_default_password) {
      defaultPassBanner.classList.remove('hidden');
    } else {
      defaultPassBanner.classList.add('hidden');
    }
    if (meta && notifyBadge) {
      const channels = meta.notify_channels || [];
      if (channels.length > 0) {
        notifyBadge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span><span>Alerts: ${esc(channels.join(' + '))}</span>`;
        notifyBadge.classList.remove('hidden');
      } else {
        notifyBadge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-zinc-500"></span><span>DB Storage Active</span>`;
        notifyBadge.classList.remove('hidden');
      }
    }
    loadQuotes();
  }

  async function loadQuotes() {
    try {
      const res = await fetch('/api/quotes');
      if (res.status === 401) {
        showLogin();
        return;
      }
      const data = await res.json();
      state.quotes = data.quotes || [];
      state.stats = data.stats || {};
      renderStats();
      renderList();
      if (state.selectedRef) {
        const match = state.quotes.find(q => q.ref_id === state.selectedRef);
        if (match) renderDetail(match);
        else {
          state.selectedRef = null;
          renderEmptyDetail();
        }
      } else if (state.quotes.length > 0) {
        state.selectedRef = state.quotes[0].ref_id;
        renderList();
        renderDetail(state.quotes[0]);
      } else {
        renderEmptyDetail();
      }
    } catch {
      showToast('Failed to load queries');
    }
  }

  function renderStats() {
    const s = state.stats;
    document.getElementById('kpiTotal').textContent = s.total ?? 0;
    document.getElementById('kpiNew').textContent = s.new ?? 0;
    document.getElementById('kpiContacted').textContent = s.contacted ?? 0;
    document.getElementById('kpiProposal').textContent = s.proposal_sent ?? 0;
    document.getElementById('kpiWon').textContent = s.won ?? 0;
  }

  function filteredQuotes() {
    const q = state.search.toLowerCase();
    return state.quotes.filter(item => {
      if (state.statusFilter !== 'all' && item.status !== state.statusFilter) return false;
      if (state.budgetFilter !== 'all' && item.budget !== state.budgetFilter) return false;
      if (q) {
        const hay = [
          item.ref_id,
          item.name,
          item.brand,
          item.email,
          item.phone,
          item.social_url,
          item.brief,
          (item.services || []).join(' ')
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderList() {
    const items = filteredQuotes();
    if (items.length === 0) {
      quotesList.innerHTML = `
        <div class="rounded-3xl bg-carbon border border-white/10 p-10 text-center text-zinc-500 space-y-2">
          <i data-lucide="sparkles" class="w-7 h-7 mx-auto text-zinc-600"></i>
          <p class="text-sm font-medium text-zinc-300">No matching quote queries</p>
          <p class="text-xs">Try clearing filters or submit a test brief on the main site.</p>
        </div>
      `;
      refreshIcons();
      return;
    }

    quotesList.innerHTML = items.map(item => {
      const selected = item.ref_id === state.selectedRef;
      const services = (item.services || []).slice(0, 3);
      return `
        <button type="button" data-ref="${esc(item.ref_id)}" class="quote-row w-full text-left rounded-2xl p-4 sm:p-5 border transition-all ${selected ? 'bg-crimson/10 border-crimson' : 'bg-carbon border-white/10 hover:border-white/25'}">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-mono text-xs font-bold text-crimson">${esc(item.ref_id)}</span>
                <span class="text-sm font-display font-bold text-white truncate">${esc(item.brand)}</span>
                <span class="text-xs text-zinc-400">· ${esc(item.name)}</span>
              </div>
              <p class="text-xs text-zinc-400 mt-1 line-clamp-2">${esc(item.brief || 'No project brief provided.')}</p>
            </div>
            <div class="shrink-0 flex flex-col items-end gap-1.5">
              ${statusBadge(item.status)}
              <span class="text-[11px] text-zinc-500">${esc(formatDate(item.created_at))}</span>
            </div>
          </div>
          <div class="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div class="flex flex-wrap gap-1.5">
              ${services.map(s => `<span class="px-2 py-0.5 rounded-md bg-obsidian border border-white/10 text-zinc-300">${esc(s)}</span>`).join('')}
            </div>
            <span class="font-semibold text-white">${esc(item.budget)}</span>
          </div>
        </button>
      `;
    }).join('');

    quotesList.querySelectorAll('.quote-row').forEach(row => {
      row.addEventListener('click', () => {
        const ref = row.getAttribute('data-ref');
        state.selectedRef = ref;
        const found = state.quotes.find(x => x.ref_id === ref);
        renderList();
        if (found) renderDetail(found);
      });
    });
    refreshIcons();
  }

  function renderEmptyDetail() {
    quoteDetail.innerHTML = `
      <div class="text-center py-12 text-zinc-500 space-y-2">
        <i data-lucide="inbox" class="w-8 h-8 mx-auto text-zinc-600"></i>
        <p class="text-sm font-medium text-zinc-300">Select a quote query to inspect</p>
        <p class="text-xs">View full client brief, reply via WhatsApp or email, and track status.</p>
      </div>
    `;
    refreshIcons();
  }

  function renderDetail(item) {
    const waDigits = cleanPhoneForWa(item.phone);
    const waMsg = encodeURIComponent(
      `Hi ${item.name}, Akhand here from Kengo Media! Received your quote brief (${item.ref_id}) for ${item.brand} regarding ${(item.services || []).join(', ')}. Let's discuss your roadmap!`
    );
    const mailSubject = encodeURIComponent(`Kengo Media Proposal · ${item.brand} (${item.ref_id})`);
    const mailBody = encodeURIComponent(
      `Hi ${item.name},\n\nThanks for reaching out to Kengo Media by Akhand regarding ${item.brand}.\nWe've reviewed your brief (${item.ref_id}) for ${(item.services || []).join(', ')} (${item.budget}).\n\nWhen works best for a quick 15-minute discovery call?\n\nBest,\nAkhand\nKengo Media`
    );

    const summaryText = `Ref: ${item.ref_id} | ${item.name} (${item.brand}) | Email: ${item.email} | Phone: ${item.phone} | Services: ${(item.services || []).join(', ')} | Budget: ${item.budget} | Timeline: ${item.timeline}${item.social_url ? ' | Link: ' + item.social_url : ''}${item.brief ? ' | Goal: ' + item.brief : ''}`;

    quoteDetail.innerHTML = `
      <div class="space-y-5">
        <div class="flex items-start justify-between gap-3 pb-4 border-b border-white/10">
          <div>
            <div class="flex items-center gap-2">
              <span class="font-mono text-xs font-bold text-crimson">${esc(item.ref_id)}</span>
              <span class="text-xs text-zinc-500">· ${esc(item.source || 'web')}</span>
            </div>
            <h2 class="font-display text-2xl font-bold text-white mt-1">${esc(item.brand)}</h2>
            <p class="text-xs text-zinc-400 mt-0.5">Submitted by <strong class="text-zinc-200">${esc(item.name)}</strong> · ${esc(formatDate(item.created_at))}</p>
          </div>
          ${statusBadge(item.status)}
        </div>

        <div class="grid grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-obsidian border border-white/10">
            <p class="text-zinc-500">Budget Tier</p>
            <p class="font-semibold text-white mt-0.5">${esc(item.budget)}</p>
          </div>
          <div class="p-3 rounded-xl bg-obsidian border border-white/10">
            <p class="text-zinc-500">Timeline</p>
            <p class="font-semibold text-white mt-0.5">${esc(item.timeline || 'Not specified')}</p>
          </div>
          <div class="p-3 rounded-xl bg-obsidian border border-white/10 col-span-2 space-y-1">
            <p class="text-zinc-500">Contact Details</p>
            <p class="text-white font-medium break-all">${esc(item.email)}</p>
            <p class="text-zinc-300">${esc(item.phone)}</p>
            ${item.social_url ? `<p class="text-crimson break-all">${esc(item.social_url)}</p>` : ''}
          </div>
        </div>

        <div>
          <p class="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-2">Requested Services</p>
          <div class="flex flex-wrap gap-1.5">
            ${(item.services || []).map(s => `<span class="px-2.5 py-1 rounded-full bg-crimson/15 border border-crimson/35 text-xs text-white font-medium">${esc(s)}</span>`).join('')}
          </div>
        </div>

        <div>
          <p class="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">Client Brief / Ask</p>
          <div class="p-3.5 rounded-xl bg-obsidian border border-white/10 text-xs sm:text-sm text-zinc-200 leading-relaxed whitespace-pre-wrap">${esc(item.brief || 'No extra notes provided.')}</div>
        </div>

        <!-- Quick Reply Actions -->
        <div class="flex flex-wrap gap-2">
          ${waDigits ? `
            <a href="https://wa.me/${waDigits}?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="flex-1 min-w-[130px] px-3.5 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors">
              <i data-lucide="message-circle" class="w-4 h-4"></i>
              <span>WhatsApp</span>
            </a>
          ` : ''}
          <a href="mailto:${esc(item.email)}?subject=${mailSubject}&body=${mailBody}" class="flex-1 min-w-[130px] px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors">
            <i data-lucide="mail" class="w-4 h-4 text-crimson"></i>
            <span>Email</span>
          </a>
          <button type="button" id="detailCopyBtn" class="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors">
            <i data-lucide="copy" class="w-4 h-4"></i>
            <span>Copy</span>
          </button>
        </div>

        <!-- Update Status & Notes -->
        <form id="updateQuoteForm" class="pt-4 border-t border-white/10 space-y-3">
          <div>
            <label for="detailStatus" class="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">Pipeline Status</label>
            <select id="detailStatus" class="w-full px-3.5 py-2 rounded-xl bg-obsidian border border-white/15 text-xs sm:text-sm text-white focus:outline-none focus:border-crimson">
              <option value="new" ${item.status === 'new' ? 'selected' : ''}>New / Unread</option>
              <option value="contacted" ${item.status === 'contacted' ? 'selected' : ''}>Contacted / In Discussion</option>
              <option value="proposal_sent" ${item.status === 'proposal_sent' ? 'selected' : ''}>Proposal Sent</option>
              <option value="won" ${item.status === 'won' ? 'selected' : ''}>Won / Active</option>
              <option value="archived" ${item.status === 'archived' ? 'selected' : ''}>Archived</option>
            </select>
          </div>
          <div>
            <label for="detailNotes" class="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">Internal Notes (Akhand's Desk)</label>
            <textarea id="detailNotes" rows="3" placeholder="Quoted pricing, call notes, follow-up date..." class="w-full px-3.5 py-2 rounded-xl bg-obsidian border border-white/15 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-crimson resize-none">${esc(item.notes || '')}</textarea>
          </div>
          <div class="flex items-center justify-between gap-2 pt-1">
            <button type="button" id="deleteQuoteBtn" class="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-crimson/20 border border-white/10 hover:border-crimson/40 text-xs font-medium text-zinc-400 hover:text-crimson transition-colors">
              Delete
            </button>
            <button type="submit" class="px-5 py-2 rounded-xl bg-crimson hover:bg-ember text-xs font-semibold text-white transition-colors">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    `;

    document.getElementById('detailCopyBtn')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(summaryText).then(() => showToast('Brief copied!'));
    });

    document.getElementById('updateQuoteForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = document.getElementById('detailStatus').value;
      const notes = document.getElementById('detailNotes').value;
      const res = await fetch('/api/quotes/' + encodeURIComponent(item.ref_id), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, notes })
      });
      if (res.ok) {
        showToast('Saved updates for ' + item.ref_id);
        loadQuotes();
      } else {
        showToast('Could not save changes');
      }
    });

    document.getElementById('deleteQuoteBtn')?.addEventListener('click', async () => {
      if (!confirm(`Delete quote query ${item.ref_id} (${item.brand})?`)) return;
      const res = await fetch('/api/quotes/' + encodeURIComponent(item.ref_id), {
        method: 'DELETE'
      });
      if (res.ok) {
        showToast('Deleted ' + item.ref_id);
        state.selectedRef = null;
        loadQuotes();
      } else {
        showToast('Failed to delete');
      }
    });

    refreshIcons();
  }

  // --- Events ---
  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.classList.add('hidden');
    const password = document.getElementById('adminPassword').value;
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password })
    });
    const data = await res.json();
    if (!res.ok) {
      loginError.textContent = data.error || 'Invalid passcode';
      loginError.classList.remove('hidden');
      return;
    }
    document.getElementById('adminPassword').value = '';
    showDashboard(data);
  });

  document.getElementById('logoutBtn')?.addEventListener('click', async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    showLogin();
  });

  document.getElementById('refreshBtn')?.addEventListener('click', () => {
    loadQuotes();
    showToast('Refreshed');
  });

  document.querySelectorAll('.status-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.statusFilter = btn.getAttribute('data-status');
      document.querySelectorAll('.status-filter-btn').forEach(b => {
        const active = b === btn;
        b.classList.toggle('bg-crimson', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('bg-carbon', !active);
        b.classList.toggle('text-zinc-300', !active);
      });
      renderList();
    });
  });

  searchInput?.addEventListener('input', () => {
    state.search = searchInput.value.trim();
    renderList();
  });

  budgetFilter?.addEventListener('change', () => {
    state.budgetFilter = budgetFilter.value;
    renderList();
  });

  checkSession();
})();
