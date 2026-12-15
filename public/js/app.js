(function () {
  // --- Data ---
  const servicesData = [
    {
      num: '01',
      title: 'Social Media & Content Engines',
      category: 'youth',
      tag: 'Youth & Culture',
      serviceKey: 'Social Media Management',
      desc: 'End-to-end Instagram, YouTube Shorts, and LinkedIn calendars designed to build loyal communities and undeniable daily recall.'
    },
    {
      num: '02',
      title: 'Reels, Cinema & Motion AV',
      category: 'youth',
      tag: 'Production',
      serviceKey: 'Reels & Short-Form Video',
      desc: 'High-retention edits, kinetic typography, broadcast intros, and studio commercial shoots crafted with zero generic templates.'
    },
    {
      num: '03',
      title: 'Brand Identity & Visual Systems',
      category: 'business',
      tag: 'Brand & Design',
      serviceKey: 'Brand Identity',
      desc: 'Bold visual identities, launch posters, pitch decks, and design languages that look equally sharp on a billboard and a phone screen.'
    },
    {
      num: '04',
      title: 'Performance & Paid Media',
      category: 'business',
      tag: 'Business & ROI',
      serviceKey: 'Performance Ads',
      desc: 'Conversion-focused Meta & Google ad funnels, creative A/B testing, and retargeting built to turn attention into qualified leads.'
    },
    {
      num: '05',
      title: 'Creator & Influencer Drops',
      category: 'youth',
      tag: 'Culture',
      serviceKey: 'Influencer Campaigns',
      desc: 'Culture-native creator partnerships, campus/youth activations, and UGC playbooks that make your launch feel like a movement.'
    },
    {
      num: '06',
      title: 'Web Experience & Landing Pages',
      category: 'business',
      tag: 'Digital',
      serviceKey: 'Web Design',
      desc: 'Fast, mobile-first agency sites, D2C storefronts, and high-converting launch pages engineered to close the click.'
    }
  ];

  const workData = [
    {
      id: 'athletic',
      title: 'Forge Athletics — Launch Campaign',
      category: 'fitness',
      categoryLabel: 'Athletic & Brand',
      tag: 'Reels + Paid Funnel',
      img: '/assets/work-athletic.jpg',
      desc: 'High-contrast studio shoot, 18-reel transformation series, and hyper-local Meta lead funnel built to pack membership signups for a flagship training club.',
      deliverables: ['Cinema Reels', 'Campaign Posters', 'Local Meta Ads', 'Brand Refresh'],
      serviceKey: 'Reels & Short-Form Video'
    },
    {
      id: 'streetwear',
      title: 'Kuro Drop 04 — Youth D2C Launch',
      category: 'youth',
      categoryLabel: 'D2C & Youth',
      tag: 'Social + Creators',
      img: '/assets/work-streetwear.jpg',
      desc: 'Sculptural product direction, teaser countdown stories, and creator seeding playbook that turned a limited sneaker and streetwear drop into an instant sell-through.',
      deliverables: ['Art Direction', 'Creator Seeding', 'Drop Teasers', 'Conversion Landing Page'],
      serviceKey: 'Social Media Management'
    },
    {
      id: 'broadcast',
      title: 'Pulse League — Broadcast & Motion System',
      category: 'motion',
      categoryLabel: 'Broadcast & Motion',
      tag: 'Motion & Identity',
      img: '/assets/work-broadcast.jpg',
      desc: 'Minimal, broadcast-grade intro sequence, kinetic lower-thirds, and sponsor bumper pack built for live sports streaming and social highlight reels.',
      deliverables: ['Broadcast Intro', 'Kinetic Typography', 'Sponsor Bumpers', 'Social Highlight Kit'],
      serviceKey: 'Brand Identity'
    }
  ];

  const phasesData = [
    {
      badge: 'Phase 01 · Week 1',
      title: 'Strategy — Mapping the Unbreakable Angle',
      intro: 'Before a single reel is edited or rupee is spent on ads, we audit your market, competitors, and audience hooks to lock in a positioning angle nobody else can copy.',
      pillars: [
        { heading: 'Audience & Culture Audit', text: 'Decode what makes your youth or B2B buyer stop scrolling, save, and inquire.' },
        { heading: 'Content Pillar Architecture', text: 'Define repeatable formats balancing brand authority, trend velocity, and direct conversion.' },
        { heading: '90-Day Growth Roadmap', text: 'Clear weekly deliverables, KPIs, and launch milestones with zero guesswork.' }
      ]
    },
    {
      badge: 'Phase 02 · Weeks 2–4',
      title: 'Production — Scroll-Stopping Craft at Speed',
      intro: 'Our creative desk turns strategy into cinema-grade Reels, clean motion graphics, bold static carousels, and high-converting ad sets—all shipped under one roof.',
      pillars: [
        { heading: 'Batch Shoot & Post-Production', text: 'Sharp pacing, sound design, and minimal kinetic typography that feels human and premium.' },
        { heading: 'Ad Creative & Funnel Launch', text: 'Multiple hook variations tested simultaneously to isolate winning creatives fast.' },
        { heading: 'Always-On Community Pulse', text: 'Timely stories, trend remixes, and active comment engagement that keep the feed alive.' }
      ]
    },
    {
      badge: 'Phase 03 · Ongoing',
      title: 'Scale — Compounding Reach & Revenue',
      intro: 'Great social isn’t a one-week spike. We track retention curves, cost-per-lead, and share velocity every week—doubling down on winners and cutting dead weight.',
      pillars: [
        { heading: 'Weekly Signal Reviews', text: 'Plain-English breakdowns of what drove reach, profile visits, and real inquiries.' },
        { heading: 'Creative Iteration Loops', text: 'Fresh hooks and angles rolled out before ad fatigue ever sets in.' },
        { heading: 'Long-Term Brand Moat', text: 'Turning short-term campaign spikes into an unbreakable brand people search by name.' }
      ]
    }
  ];

  const chatScenarios = {
    business: {
      tag: 'Performance Desk',
      messages: [
        { from: 'kengo', time: 'Fri 15:30', text: 'Heads up — two competitors in your area just dropped aggressive weekend offers.' },
        { from: 'kengo', time: 'Fri 15:31', text: 'We cut a fresh 15s hook Reel + shifted 25% budget into high-intent retargeting.' },
        { from: 'client', time: 'Fri 15:38', text: 'Didn’t even spot that yet. Push it live!' },
        { from: 'kengo', time: 'Mon 10:05', text: 'Live since Saturday morning. CPL is already down 28% with 34 new qualified leads.' }
      ]
    },
    youth: {
      tag: 'Drop War Room',
      messages: [
        { from: 'kengo', time: 'Thu 19:10', text: 'That audio trend just crossed 40k Reels in 12 hours—fits Drop 04 perfectly.' },
        { from: 'kengo', time: 'Thu 19:12', text: 'Sent over a 9-second kinetic cut with your sneaker shots. Ready to post at 8 PM.' },
        { from: 'client', time: 'Thu 19:16', text: 'This edit is insane 🔥 Lock it in for tonight.' },
        { from: 'kengo', time: 'Fri 11:20', text: '142k organic views overnight and 1.9k saves. Waitlist DMs are blowing up.' }
      ]
    }
  };

  // --- State ---
  const state = {
    serviceFilter: 'all',
    workFilter: 'all',
    activePhase: 0,
    chatMode: 'business',
    selectedServices: new Set(['Social Media Management', 'Reels & Short-Form Video']),
    selectedBudget: '₹50k – ₹1.5L/mo',
    lastSubmittedBrief: ''
  };

  // --- Helpers ---
  function refreshIcons() {
    if (window.lucide) window.lucide.createIcons();
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove('opacity-0', 'translate-y-2');
    toast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 2400);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (e) {
      showToast('Ready to copy: ' + text);
    }
    document.body.removeChild(ta);
  }

  // --- Render Services ---
  function renderServices() {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;
    const filtered = state.serviceFilter === 'all'
      ? servicesData
      : servicesData.filter(s => s.category === state.serviceFilter);

    grid.innerHTML = filtered.map(s => `
      <div class="group rounded-3xl bg-carbon border border-white/10 hover:border-crimson/50 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
        <div>
          <div class="flex items-center justify-between mb-6">
            <span class="font-display text-2xl font-bold text-zinc-600 group-hover:text-crimson transition-colors">${s.num}</span>
            <span class="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-zinc-300">${s.tag}</span>
          </div>
          <h3 class="font-display text-xl font-bold text-white mb-2.5">${s.title}</h3>
          <p class="text-sm text-zinc-400 leading-relaxed">${s.desc}</p>
        </div>
        <div class="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
          <button type="button" data-prefill-service="${s.serviceKey}" class="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-crimson transition-colors">
            <span>Quote this service</span>
            <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('[data-prefill-service]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-prefill-service');
        state.selectedServices = new Set([key]);
        syncQuoteChips();
        openQuoteModal();
      });
    });
    refreshIcons();
  }

  // --- Render Work ---
  function renderWork() {
    const grid = document.getElementById('workGrid');
    if (!grid) return;
    const filtered = state.workFilter === 'all'
      ? workData
      : workData.filter(w => w.category === state.workFilter);

    grid.innerHTML = filtered.map(w => `
      <article data-work-id="${w.id}" tabindex="0" role="button" class="work-card cursor-pointer rounded-3xl overflow-hidden bg-carbon border border-white/10 hover:border-crimson/50 transition-all duration-300 flex flex-col focus:outline-none focus:border-crimson">
        <div class="aspect-[4/3] w-full overflow-hidden bg-graphite relative">
          <img src="${w.img}" width="1280" height="960" loading="lazy" alt="${w.title}" class="w-full h-full object-cover max-w-full" />
          <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-obsidian/75 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white">${w.tag}</span>
        </div>
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <p class="text-[11px] uppercase tracking-[0.18em] text-crimson font-semibold">${w.categoryLabel}</p>
            <h3 class="font-display text-xl font-bold text-white mt-1.5">${w.title}</h3>
            <p class="text-sm text-zinc-400 mt-2 leading-relaxed">${w.desc}</p>
          </div>
          <div class="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-zinc-200">
            <span>View Campaign Breakdown</span>
            <i data-lucide="arrow-up-right" class="w-4 h-4 text-crimson"></i>
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('[data-work-id]').forEach(card => {
      const openHandler = () => {
        const item = workData.find(x => x.id === card.getAttribute('data-work-id'));
        if (item) openWorkModal(item);
      };
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });
    refreshIcons();
  }

  // --- Render Process Phase ---
  function renderPhase() {
    const p = phasesData[state.activePhase];
    const container = document.getElementById('phaseContent');
    if (!container || !p) return;
    container.innerHTML = `
      <span class="inline-block px-3 py-1 rounded-full bg-crimson/15 border border-crimson/35 text-crimson text-xs font-semibold tracking-wide">${p.badge}</span>
      <h3 class="font-display text-2xl sm:text-3xl font-bold text-white mt-4">${p.title}</h3>
      <p class="text-sm sm:text-base text-zinc-300 mt-3 leading-relaxed">${p.intro}</p>
      <div class="grid sm:grid-cols-3 gap-4 mt-7">
        ${p.pillars.map((item, idx) => `
          <div class="p-4 rounded-2xl bg-carbon border border-white/10">
            <p class="text-[11px] font-mono text-crimson font-bold">0${idx + 1}</p>
            <p class="font-display font-semibold text-white text-sm mt-1.5">${item.heading}</p>
            <p class="text-xs text-zinc-400 mt-1.5 leading-relaxed">${item.text}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  // --- Render Chat Preview ---
  function renderChat() {
    const scenario = chatScenarios[state.chatMode];
    const tagEl = document.getElementById('chatTag');
    const wrap = document.getElementById('chatMessages');
    if (!scenario || !wrap) return;
    if (tagEl) tagEl.textContent = scenario.tag;
    wrap.innerHTML = scenario.messages.map(m => {
      const isClient = m.from === 'client';
      return `
        <div class="flex flex-col ${isClient ? 'items-end' : 'items-start'}">
          <div class="max-w-[85%] rounded-2xl px-4 py-2.5 ${isClient ? 'bg-crimson text-white rounded-br-sm' : 'bg-obsidian border border-white/10 text-zinc-200 rounded-bl-sm'}">
            <p class="leading-relaxed">${m.text}</p>
          </div>
          <span class="text-[10px] text-zinc-500 mt-1 px-1">${m.time}</span>
        </div>
      `;
    }).join('');
  }

  // --- Shared Quote Chips & Budget Sync ---
  function syncQuoteChips() {
    document.querySelectorAll('.quote-chip').forEach(btn => {
      const val = btn.getAttribute('data-quote-service');
      const active = state.selectedServices.has(val);
      btn.classList.toggle('border-crimson', active);
      btn.classList.toggle('bg-crimson/15', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('border-white/15', !active);
      btn.classList.toggle('bg-obsidian', !active);
      btn.classList.toggle('text-zinc-300', !active);
    });
  }

  function syncBudgetButtons() {
    document.querySelectorAll('.budget-btn').forEach(btn => {
      const val = btn.getAttribute('data-budget');
      const active = val === state.selectedBudget;
      btn.classList.toggle('border-crimson', active);
      btn.classList.toggle('bg-crimson/15', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('border-white/15', !active);
      btn.classList.toggle('bg-obsidian', !active);
      btn.classList.toggle('text-zinc-300', !active);
    });
  }

  // --- Native Dialog Controls ---
  const quoteModal = document.getElementById('quoteModal');
  const workModal = document.getElementById('workModal');
  let currentWorkServiceKey = 'Social Media Management';

  function openQuoteModal() {
    if (!quoteModal) return;
    if (typeof quoteModal.showModal === 'function') {
      if (!quoteModal.open) quoteModal.showModal();
    } else {
      quoteModal.setAttribute('open', '');
    }
  }

  function closeQuoteModal() {
    if (!quoteModal) return;
    if (typeof quoteModal.close === 'function') quoteModal.close();
    else quoteModal.removeAttribute('open');
  }

  function openWorkModal(item) {
    if (!workModal) return;
    currentWorkServiceKey = item.serviceKey;
    document.getElementById('workModalImg').src = item.img;
    document.getElementById('workModalImg').alt = item.title;
    document.getElementById('workModalCategory').textContent = item.categoryLabel;
    document.getElementById('workModalTag').textContent = item.tag;
    document.getElementById('workModalTitle').textContent = item.title;
    document.getElementById('workModalDesc').textContent = item.desc;
    document.getElementById('workModalDeliverables').innerHTML = item.deliverables
      .map(d => `<span class="px-3 py-1 rounded-full bg-obsidian border border-white/10 text-xs text-zinc-200">${d}</span>`)
      .join('');
    if (typeof workModal.showModal === 'function') {
      if (!workModal.open) workModal.showModal();
    } else {
      workModal.setAttribute('open', '');
    }
  }

  function closeWorkModal() {
    if (!workModal) return;
    if (typeof workModal.close === 'function') workModal.close();
    else workModal.removeAttribute('open');
  }

  // --- Shared Quote Form Handler ---
  function bindQuoteForm(formId, successId, sourceLabel) {
    const form = document.getElementById(formId);
    const successBox = document.getElementById(successId);
    if (!form || !successBox) return;

    const errEl = form.querySelector('.form-error');
    const submitBtn = form.querySelector('.submit-btn');
    const summaryEl = successBox.querySelector('.success-summary');
    const refEl = successBox.querySelector('.success-ref');
    const copyBtn = successBox.querySelector('.copy-brief-btn');
    const resetBtn = successBox.querySelector('.reset-quote-btn');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const brand = String(fd.get('brand') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const phone = String(fd.get('phone') || '').trim();
      const social_url = String(fd.get('social_url') || '').trim();
      const timeline = String(fd.get('timeline') || 'Immediately').trim();
      const brief = String(fd.get('brief') || '').trim();
      const company_website = String(fd.get('company_website') || '').trim();

      if (!name || !brand || !email || !phone) {
        errEl.textContent = 'Please fill in your name, brand, work email, and WhatsApp/phone.';
        errEl.classList.remove('hidden');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errEl.textContent = 'Please enter a valid email address.';
        errEl.classList.remove('hidden');
        return;
      }
      errEl.classList.add('hidden');

      const services = Array.from(state.selectedServices);
      const payload = {
        name,
        brand,
        email,
        phone,
        social_url,
        timeline,
        brief,
        services,
        budget: state.selectedBudget,
        source: sourceLabel,
        company_website
      };

      const origHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending Brief...</span>';

      try {
        const res = await fetch('/api/quotes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Could not submit quote request.');
        }

        const refId = data.ref_id;
        const servicesList = services.join(', ');

        // Best-effort mirror to Netlify Forms (no-op locally, captured in Netlify Forms UI when hosted)
        try {
          const nfBody = new URLSearchParams({
            'form-name': 'quote-inquiry',
            company_website,
            ref_id: refId,
            name,
            brand,
            email,
            phone,
            social_url,
            services: servicesList,
            budget: state.selectedBudget,
            timeline,
            brief,
            source: sourceLabel
          }).toString();
          fetch('/__forms.html', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: nfBody
          }).catch(() => {});
        } catch {}

        state.lastSubmittedBrief = `Ref: ${refId} | ${name} (${brand}) | Email: ${email} | Phone: ${phone}${social_url ? ' | Link: ' + social_url : ''} | Services: ${servicesList} | Budget: ${state.selectedBudget} | Timeline: ${timeline}${brief ? ' | Goal: ' + brief : ''}`;

        refEl.textContent = refId;
        summaryEl.textContent = `Thanks ${name}! Your ${brand} inquiry for ${servicesList} (${state.selectedBudget}) has been logged on Akhand's desk.`;

        form.classList.add('hidden');
        successBox.classList.remove('hidden');
        refreshIcons();
        showToast('Quote brief sent · ' + refId);
      } catch (err) {
        errEl.textContent = err.message || 'Network error. Please try again or email hello@kengomedia.in.';
        errEl.classList.remove('hidden');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origHtml;
        refreshIcons();
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        copyText(state.lastSubmittedBrief, 'Quote brief copied to clipboard!');
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        successBox.classList.add('hidden');
        form.classList.remove('hidden');
      });
    }
  }

  // --- Quote Status Tracker ---
  const trackForm = document.getElementById('trackForm');
  const trackInput = document.getElementById('trackRefInput');
  const trackResult = document.getElementById('trackResult');
  if (trackForm && trackInput && trackResult) {
    trackForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const ref = trackInput.value.trim().toUpperCase();
      if (!ref) return;
      trackResult.classList.remove('hidden');
      trackResult.textContent = 'Checking status...';
      try {
        const res = await fetch('/api/quotes/track?ref=' + encodeURIComponent(ref));
        const data = await res.json();
        if (!res.ok) {
          trackResult.innerHTML = `<span class="text-crimson">${data.error || 'Reference ID not found.'}</span>`;
          return;
        }
        const statusLabels = {
          new: 'Received · In Akhand’s Queue',
          contacted: 'In Discussion · We reached out',
          proposal_sent: 'Proposal Sent · Check your inbox/WhatsApp',
          won: 'Active Project · Let’s build',
          archived: 'Closed / Archived'
        };
        trackResult.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono font-semibold text-white">${data.ref_id} · ${data.brand}</span>
            <span class="text-emerald-400 font-semibold">${statusLabels[data.status] || data.status}</span>
          </div>
        `;
      } catch {
        trackResult.innerHTML = '<span class="text-crimson">Unable to reach server right now.</span>';
      }
    });
  }

  // --- Event Bindings ---
  document.querySelectorAll('[data-open-quote]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mobileMenu = document.getElementById('mobileMenu');
      if (mobileMenu) mobileMenu.classList.add('hidden');
      openQuoteModal();
    });
  });

  document.getElementById('closeQuoteModal')?.addEventListener('click', closeQuoteModal);
  quoteModal?.addEventListener('click', (e) => {
    if (e.target === quoteModal) closeQuoteModal();
  });

  document.getElementById('closeWorkModal')?.addEventListener('click', closeWorkModal);
  workModal?.addEventListener('click', (e) => {
    if (e.target === workModal) closeWorkModal();
  });

  document.getElementById('workModalQuoteBtn')?.addEventListener('click', () => {
    closeWorkModal();
    state.selectedServices = new Set([currentWorkServiceKey]);
    syncQuoteChips();
    openQuoteModal();
  });

  document.getElementById('openManifestoBtn')?.addEventListener('click', () => {
    document.getElementById('standard')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Mobile menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  mobileMenuBtn?.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.toggle('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
  });
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu?.classList.add('hidden');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Service filters
  document.querySelectorAll('.service-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.serviceFilter = btn.getAttribute('data-service-filter');
      document.querySelectorAll('.service-filter-btn').forEach(b => {
        const active = b === btn;
        b.classList.toggle('bg-crimson', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('text-zinc-400', !active);
      });
      renderServices();
    });
  });

  // Work filters
  document.querySelectorAll('.work-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.workFilter = btn.getAttribute('data-work-filter');
      document.querySelectorAll('.work-filter-btn').forEach(b => {
        const active = b === btn;
        b.classList.toggle('bg-white', active);
        b.classList.toggle('text-obsidian', active);
        b.classList.toggle('bg-carbon', !active);
        b.classList.toggle('text-zinc-300', !active);
      });
      renderWork();
    });
  });

  // Phase tabs
  document.querySelectorAll('.phase-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activePhase = Number(btn.getAttribute('data-phase'));
      document.querySelectorAll('.phase-btn').forEach((b, idx) => {
        const active = idx === state.activePhase;
        b.classList.toggle('border-crimson', active);
        b.classList.toggle('bg-crimson/10', active);
        b.classList.toggle('border-white/10', !active);
        b.classList.toggle('bg-obsidian/60', !active);
      });
      renderPhase();
    });
  });

  // Chat mode toggle
  document.querySelectorAll('.chat-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.chatMode = btn.getAttribute('data-chat-mode');
      document.querySelectorAll('.chat-mode-btn').forEach(b => {
        const active = b === btn;
        b.classList.toggle('bg-crimson', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('bg-carbon', !active);
        b.classList.toggle('text-zinc-300', !active);
      });
      renderChat();
    });
  });

  // Quote chips & budget (synced across modal & inline form)
  document.querySelectorAll('.quote-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-quote-service');
      if (state.selectedServices.has(val)) {
        if (state.selectedServices.size > 1) state.selectedServices.delete(val);
      } else {
        state.selectedServices.add(val);
      }
      syncQuoteChips();
    });
  });

  document.querySelectorAll('.budget-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedBudget = btn.getAttribute('data-budget');
      syncBudgetButtons();
    });
  });

  bindQuoteForm('quoteForm', 'quoteSuccess', 'modal');
  bindQuoteForm('inlineQuoteForm', 'inlineQuoteSuccess', 'inline');

  document.getElementById('copyEmailBtn')?.addEventListener('click', () => {
    copyText('hello@kengomedia.in', 'Email copied: hello@kengomedia.in');
  });

  document.querySelectorAll('[data-insta-link]').forEach(link => {
    link.addEventListener('click', () => {
      showToast('Opening @kengomedia on Instagram');
    });
  });

  // --- Kinetic Word Cycler ---
  const kineticWords = [
    'Scroll-Stopping Reels',
    'Youth-First Identity',
    'High-ROI Ad Funnels',
    'Unbreakable Presence'
  ];
  let wordIdx = 0;
  const kineticEl = document.getElementById('kineticWord');
  setInterval(() => {
    if (!kineticEl) return;
    kineticEl.style.opacity = '0';
    setTimeout(() => {
      wordIdx = (wordIdx + 1) % kineticWords.length;
      kineticEl.textContent = kineticWords[wordIdx];
      kineticEl.style.opacity = '1';
    }, 250);
  }, 2800);

  // --- Scroll-Reactive Mini Island Label ---
  const islandLabel = document.getElementById('islandSectionLabel');
  const sections = Array.from(document.querySelectorAll('section[data-section-label]'));
  if ('IntersectionObserver' in window && sections.length && islandLabel) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const label = entry.target.getAttribute('data-section-label');
          islandLabel.textContent = label === 'Kengo Studio'
            ? 'Unbreakable · Now Booking'
            : `Viewing: ${label}`;
        }
      });
    }, { rootMargin: '-35% 0px -50% 0px' });
    sections.forEach(sec => observer.observe(sec));
  }

  // --- Opening Kinetic Intro Controller (once per session + replayable) ---
  const introEl = document.getElementById('kengoIntro');
  const introWordmark = document.getElementById('introWordmark');
  const introTimecode = document.getElementById('introTimecode');
  let introTimer = null;
  let introHideTimer = null;
  let tcInterval = null;

  function buildIntroLetters() {
    if (!introWordmark) return;
    const text = 'KENGO MEDIA';
    introWordmark.innerHTML = text.split('').map((ch, idx) => {
      if (ch === ' ') return '<span class="inline-block w-3 sm:w-5"></span>';
      const isAccent = idx >= 6;
      const delay = (0.28 + idx * 0.055).toFixed(3);
      return `<span class="intro-char ${isAccent ? 'text-transparent bg-clip-text bg-gradient-to-r from-crimson to-ember' : 'text-white'}" style="animation-delay:${delay}s;">${ch}</span>`;
    }).join('');
  }

  function dismissIntro() {
    if (!introEl) return;
    clearTimeout(introTimer);
    clearTimeout(introHideTimer);
    clearInterval(tcInterval);
    introEl.classList.add('intro-exit');
    document.body.style.overflow = '';
    introHideTimer = setTimeout(() => {
      introEl.classList.add('intro-hidden');
    }, 850);
  }

  function playIntro() {
    if (!introEl) return;
    clearTimeout(introTimer);
    clearTimeout(introHideTimer);
    clearInterval(tcInterval);

    introEl.classList.remove('intro-hidden', 'intro-exit');
    const animatedNodes = introEl.querySelectorAll('.intro-scanline, .intro-brackets, .intro-rule, .intro-sub, .intro-creative, .intro-progress-fill, .intro-logo-pop');
    animatedNodes.forEach(node => {
      node.style.animation = 'none';
      void node.offsetWidth;
      node.style.animation = '';
    });

    buildIntroLetters();
    document.body.style.overflow = 'hidden';

    let frame = 0;
    tcInterval = setInterval(() => {
      frame += 2;
      const secs = Math.floor(frame / 60);
      const rem = frame % 60;
      if (introTimecode) {
        introTimecode.textContent = `00:00:${String(secs).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
      }
    }, 33);

    introTimer = setTimeout(dismissIntro, 2550);
  }

  document.getElementById('skipIntroBtn')?.addEventListener('click', dismissIntro);
  document.getElementById('replayIntroBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    playIntro();
  });

  // --- Hero Right-Side After Effects Studio Monitor Controller ---
  const heroMonitor = document.getElementById('heroStudioMonitor');
  const heroTimecode = document.getElementById('heroTimecode');
  const togglePlayBtn = document.getElementById('togglePlayBtn');
  const monitorFujiLayer = document.getElementById('monitorFujiLayer');
  const monitorRigLayer = document.getElementById('monitorRigLayer');
  const aeCompLabel = document.getElementById('aeCompLabel');
  const aeCanvas = document.getElementById('aeCanvas');

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let monitorPlaying = !prefersReducedMotion;
  let monitorMode = 'fuji';
  let monitorFrame = 4328;
  let aeTime = 0;
  let aeRafId = null;

  if (!monitorPlaying && heroMonitor) {
    heroMonitor.classList.add('nle-paused');
  }

  const aeParticles = Array.from({ length: 28 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 41) % 100) / 100,
    r: 1.2 + (i % 4) * 0.75,
    speed: 0.0008 + (i % 5) * 0.00035,
    warm: i % 3 !== 0
  }));

  function resizeAeCanvas() {
    if (!aeCanvas) return;
    const rect = aeCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(rect.width));
    const h = Math.max(220, Math.floor(rect.height));
    if (aeCanvas.width !== w * dpr || aeCanvas.height !== h * dpr) {
      aeCanvas.width = w * dpr;
      aeCanvas.height = h * dpr;
    }
  }

  function drawAeFuji(ctx, w, h, t) {
    const sky = ctx.createRadialGradient(w * 0.5, h * 0.44, 10, w * 0.5, h * 0.48, w * 0.68);
    sky.addColorStop(0, 'rgba(255, 42, 60, 0.28)');
    sky.addColorStop(0.45, 'rgba(26, 10, 15, 0.55)');
    sky.addColorStop(1, '#07070A');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.lineWidth = 1;
    const horizonY = h * 0.68;
    for (let i = -6; i <= 6; i++) {
      ctx.beginPath();
      ctx.moveTo(w * 0.5 + i * 28, horizonY);
      ctx.lineTo(w * 0.5 + i * 115, h);
      ctx.stroke();
    }
    const gridScroll = (t * 0.4) % 1;
    for (let r = 0; r < 6; r++) {
      const p = Math.pow((r + gridScroll) / 6, 1.8);
      const y = horizonY + p * (h - horizonY);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();

    const sunX = w * 0.5;
    const sunY = h * 0.44 + Math.sin(t * 1.1) * 4;
    const sunR = Math.min(w, h) * 0.21;

    const halo = ctx.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 1.9);
    halo.addColorStop(0, 'rgba(255, 42, 60, 0.55)');
    halo.addColorStop(0.55, 'rgba(255, 90, 54, 0.14)');
    halo.addColorStop(1, 'rgba(7, 7, 10, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR * 1.9, 0, Math.PI * 2);
    ctx.fill();

    const sunCore = ctx.createLinearGradient(sunX, sunY - sunR, sunX, sunY + sunR);
    sunCore.addColorStop(0, '#FF3B47');
    sunCore.addColorStop(1, 'rgba(255, 90, 54, 0.65)');
    ctx.fillStyle = sunCore;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fill();

    const bars = 48;
    ctx.save();
    ctx.translate(sunX, sunY);
    for (let i = 0; i < bars; i++) {
      const ang = (i / bars) * Math.PI * 2 + t * 0.18;
      const wave = Math.abs(Math.sin(t * 3.2 + i * 0.55) * Math.cos(t * 1.7 - i * 0.3));
      const len = 6 + wave * 18;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 59, 71, 0.72)' : 'rgba(255, 138, 101, 0.45)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * (sunR + 5), Math.sin(ang) * (sunR + 5));
      ctx.lineTo(Math.cos(ang) * (sunR + 5 + len), Math.sin(ang) * (sunR + 5 + len));
      ctx.stroke();
    }
    ctx.restore();

    const peakX = w * 0.5;
    const peakY = h * 0.35;
    const baseY = h * 0.96;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(w * 0.02, baseY);
    ctx.bezierCurveTo(w * 0.24, h * 0.80, w * 0.38, h * 0.58, peakX - 24, peakY + 6);
    ctx.lineTo(peakX, peakY);
    ctx.lineTo(peakX + 24, peakY + 6);
    ctx.bezierCurveTo(w * 0.62, h * 0.58, w * 0.76, h * 0.80, w * 0.98, baseY);
    ctx.closePath();

    const fujiGrad = ctx.createLinearGradient(peakX, peakY, peakX, baseY);
    fujiGrad.addColorStop(0, '#323447');
    fujiGrad.addColorStop(0.55, '#151620');
    fujiGrad.addColorStop(1, '#08080C');
    ctx.fillStyle = fujiGrad;
    ctx.fill();
    ctx.clip();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    const contourOffset = (t * 14) % 18;
    for (let y = peakY + contourOffset; y < baseY; y += 18) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const sweepX = ((t * 0.28) % 1.6 - 0.3) * w;
    const sweep = ctx.createLinearGradient(sweepX - 55, 0, sweepX + 55, h * 0.5);
    sweep.addColorStop(0, 'rgba(255, 42, 60, 0)');
    sweep.addColorStop(0.5, 'rgba(255, 90, 54, 0.28)');
    sweep.addColorStop(1, 'rgba(255, 42, 60, 0)');
    ctx.fillStyle = sweep;
    ctx.fillRect(0, 0, w, h);

    const snowGrad = ctx.createLinearGradient(peakX, peakY, peakX, peakY + 72);
    snowGrad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
    snowGrad.addColorStop(1, 'rgba(220, 224, 240, 0.22)');
    ctx.fillStyle = snowGrad;
    ctx.beginPath();
    ctx.moveTo(peakX - 24, peakY + 6);
    ctx.lineTo(peakX, peakY);
    ctx.lineTo(peakX + 24, peakY + 6);
    ctx.lineTo(peakX + 54, peakY + 58);
    ctx.lineTo(peakX + 28, peakY + 44);
    ctx.lineTo(peakX + 12, peakY + 68);
    ctx.lineTo(peakX, peakY + 48);
    ctx.lineTo(peakX - 16, peakY + 66);
    ctx.lineTo(peakX - 30, peakY + 46);
    ctx.lineTo(peakX - 56, peakY + 60);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 42, 60, 0.72)';
    ctx.lineWidth = 1.8;
    ctx.shadowColor = '#FF2A3C';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(w * 0.04, baseY - 4);
    ctx.bezierCurveTo(w * 0.24, h * 0.80, w * 0.38, h * 0.58, peakX - 24, peakY + 6);
    ctx.lineTo(peakX, peakY);
    ctx.lineTo(peakX + 24, peakY + 6);
    ctx.bezierCurveTo(w * 0.62, h * 0.58, w * 0.76, h * 0.80, w * 0.96, baseY - 4);
    ctx.stroke();
    ctx.restore();

    const drawMist = (cx, y, width, height, alpha, warm) => {
      const g = ctx.createLinearGradient(cx - width / 2, y, cx + width / 2, y);
      const col = warm ? `rgba(255, 120, 88, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, col);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(cx - width / 2, y, width, height, height / 2);
      else ctx.rect(cx - width / 2, y, width, height);
      ctx.fill();
    };
    drawMist(w * 0.32 + Math.sin(t * 0.7) * 24, h * 0.52, 130, 6, 0.45, false);
    drawMist(w * 0.68 + Math.cos(t * 0.6) * 26, h * 0.48, 145, 7, 0.42, true);
    drawMist(w * 0.42 + Math.cos(t * 0.5) * 18, h * 0.56, 95, 4.5, 0.35, true);

    aeParticles.forEach(p => {
      const py = ((p.y - t * p.speed * 18) % 1 + 1) % 1;
      const px = ((p.x + Math.sin(t + p.y * 10) * 0.02) % 1 + 1) % 1;
      ctx.fillStyle = p.warm ? 'rgba(255, 68, 72, 0.65)' : 'rgba(255, 255, 255, 0.5)';
      ctx.beginPath();
      ctx.arc(px * w, py * h, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    const gx = w - 88, gy = h - 54, gw = 70, gh = 26;
    ctx.save();
    ctx.fillStyle = 'rgba(7, 7, 10, 0.65)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(gx, gy, gw, gh, 5);
    else ctx.rect(gx, gy, gw, gh);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#FF2A3C';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gx + 6, gy + gh - 5);
    ctx.bezierCurveTo(gx + 26, gy + gh - 5, gx + 36, gy + 5, gx + gw - 6, gy + 6);
    ctx.stroke();

    const kt = (t * 0.65) % 1;
    const ease = kt < 0.5 ? 2 * kt * kt : 1 - Math.pow(-2 * kt + 2, 2) / 2;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(gx + 6 + kt * (gw - 12), gy + gh - 5 - ease * (gh - 11), 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawAeKinetic(ctx, w, h, t) {
    ctx.fillStyle = '#07070A';
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5, cy = h * 0.48;
    const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, w * 0.55);
    glow.addColorStop(0, 'rgba(255, 42, 60, 0.25)');
    glow.addColorStop(1, 'rgba(7, 7, 10, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    for (let r = 0; r < 3; r++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * (0.45 + r * 0.25) * (r % 2 === 0 ? 1 : -1));
      ctx.strokeStyle = r === 0 ? 'rgba(255, 42, 60, 0.85)' : 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = r === 0 ? 2.2 : 1.2;
      ctx.setLineDash(r === 1 ? [14, 10] : [50, 18]);
      ctx.beginPath();
      ctx.arc(0, 0, 56 + r * 30 + Math.sin(t * 2.5 + r) * 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.strokeStyle = '#FF3B47';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 6) {
      const norm = x / w;
      const env = Math.sin(norm * Math.PI);
      const y = cy + Math.sin(x * 0.045 + t * 5.2) * 26 * env * Math.cos(t * 2.1 + norm * 3);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    const words = ['UNBREAKABLE', 'KENGO MEDIA', '60FPS CRAFT', 'BREAK THROUGH'];
    const idx = Math.floor(t * 0.65) % words.length;
    const frac = (t * 0.65) % 1;
    const scale = 0.92 + Math.min(frac * 4, 1) * 0.08;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.font = '700 28px "Space Grotesk", Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(words[idx], 0, -4);
    ctx.font = '600 10px monospace';
    ctx.fillStyle = '#FF2A3C';
    ctx.fillText('AFTER EFFECTS · KINETIC ENGINE', 0, 20);
    ctx.restore();
  }

  function renderAeLoop() {
    if (aeCanvas && monitorMode !== 'rig') {
      resizeAeCanvas();
      const ctx = aeCanvas.getContext('2d');
      if (ctx) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = aeCanvas.width / dpr;
        const h = aeCanvas.height / dpr;
        ctx.save();
        ctx.scale(dpr, dpr);
        if (monitorMode === 'fuji') drawAeFuji(ctx, w, h, aeTime);
        else drawAeKinetic(ctx, w, h, aeTime);
        ctx.restore();
      }
      if (monitorPlaying) aeTime += 0.018;
    }
    aeRafId = requestAnimationFrame(renderAeLoop);
  }

  window.addEventListener('resize', resizeAeCanvas);
  if (aeRafId) cancelAnimationFrame(aeRafId);
  aeRafId = requestAnimationFrame(renderAeLoop);

  setInterval(() => {
    if (!monitorPlaying || !heroTimecode) return;
    monitorFrame = (monitorFrame + 2) % 216000;
    const mins = Math.floor(monitorFrame / 3600);
    const secs = Math.floor((monitorFrame % 3600) / 60);
    const frms = monitorFrame % 60;
    heroTimecode.textContent = `00:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frms).padStart(2, '0')}`;
  }, 33);

  if (togglePlayBtn && heroMonitor) {
    togglePlayBtn.addEventListener('click', () => {
      monitorPlaying = !monitorPlaying;
      heroMonitor.classList.toggle('nle-paused', !monitorPlaying);
      togglePlayBtn.innerHTML = monitorPlaying
        ? '<i data-lucide="pause" class="w-3.5 h-3.5 fill-current"></i>'
        : '<i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i>';
      refreshIcons();
    });
  }

  document.querySelectorAll('.monitor-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      monitorMode = btn.getAttribute('data-monitor-mode');
      document.querySelectorAll('.monitor-mode-btn').forEach(b => {
        const active = b === btn;
        b.classList.toggle('bg-crimson', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('bg-white/5', !active);
        b.classList.toggle('text-zinc-400', !active);
      });
      if (aeCompLabel) {
        aeCompLabel.textContent = monitorMode === 'fuji'
          ? 'COMP_01 · FUJI_SABER_3D'
          : 'COMP_02 · KINETIC_REEL_FX';
      }
      if (monitorFujiLayer && monitorRigLayer) {
        const showCanvas = monitorMode !== 'rig';
        monitorFujiLayer.classList.toggle('opacity-0', !showCanvas);
        monitorFujiLayer.classList.toggle('pointer-events-none', !showCanvas);
        monitorRigLayer.classList.toggle('opacity-0', showCanvas);
        monitorRigLayer.classList.toggle('pointer-events-none', showCanvas);
      }
    });
  });

  // --- Initial Render ---
  renderServices();
  renderWork();
  renderPhase();
  renderChat();
  syncQuoteChips();
  syncBudgetButtons();
  refreshIcons();

  if (!prefersReducedMotion && !sessionStorage.getItem('kengoIntroSeen')) {
    sessionStorage.setItem('kengoIntroSeen', '1');
    playIntro();
  }
})();
