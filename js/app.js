(function () {
  'use strict';

  const DATA = window.CV_DATA;

  /* ------------------------------------------------------------------------
     Crisp Inline SVG Icon Set
     ------------------------------------------------------------------------ */
  const ICONS = {
    home: '<svg class="ic" viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5"/></svg>',
    deals: '<svg class="ic" viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    career: '<svg class="ic" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M2 13h20"/></svg>',
    leadership: '<svg class="ic" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    about: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg>',
    send: '<svg class="ic" viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    sun: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg class="ic" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    close: '<svg class="ic" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    chevronDown: '<svg class="ic" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
    chevronLeft: '<svg class="ic" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>',
    chevronRight: '<svg class="ic" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>',
    arrowRight: '<svg class="ic" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    mail: '<svg class="ic" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    phone: '<svg class="ic" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    linkedin: '<svg class="ic" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    vcard: '<svg class="ic" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.5 17c.7-1.8 2-2.7 3.5-2.7s2.8.9 3.5 2.7"/><path d="M15 10h4"/><path d="M15 14h3"/></svg>',
    print: '<svg class="ic" viewBox="0 0 24 24"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3h12v6"/><rect x="6" y="14" width="12" height="7"/></svg>',
    share: '<svg class="ic" viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/></svg>',
    copy: '<svg class="ic" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    download: '<svg class="ic" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    pin: '<svg class="ic" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    users: '<svg class="ic" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    trophy: '<svg class="ic" viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    compass: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    target: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    handshake: '<svg class="ic" viewBox="0 0 24 24"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>',
    sparkles: '<svg class="ic" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    shield: '<svg class="ic" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
    external: '<svg class="ic" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  const TABS = [
    { id: 'overview', label: 'Overview', short: 'Home', icon: 'home', title: 'Overview', subtitle: 'Enterprise GTM Leader · Northern Europe' },
    { id: 'deals', label: 'Deal Playbooks', short: 'Deals', icon: 'deals', badge: '3', title: 'New-Logo Deal Playbooks', subtitle: 'Three enterprise wins across two roles ($12.1M combined TCV)' },
    { id: 'career', label: 'Career', short: 'Career', icon: 'career', badge: '7', title: 'Career & Education', subtitle: '20+ years from founder-CEO to regional enterprise GTM leadership' },
    { id: 'leadership', label: 'Leadership', short: 'Lead', icon: 'leadership', title: 'How I Lead & Hire', subtitle: 'Operating principles, hiring rubric, and deal coaching philosophy' },
    { id: 'about', label: 'About', short: 'About', icon: 'about', title: 'Beyond the CV', subtitle: 'Six countries, five languages, family life, and what comes next' }
  ];

  /* ------------------------------------------------------------------------
     App State
     ------------------------------------------------------------------------ */
  const state = {
    tab: 'overview',
    dealMode: 'explorer',        // 'explorer' | 'compare'
    dealId: 'barclays',
    dealStage: 0,                // 0..3
    dealShowAllStages: false,
    careerFilter: 'all',
    openRoles: new Set(['uipath-rvp', 'uipath-gam', 'genpact-vp']),
    openHiringIdx: 0,
    activeCountryIdx: 5,         // Sweden by default
    lightboxIdx: -1,
    deferredInstallPrompt: null
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const dom = {
    railNav: document.getElementById('rail-nav'),
    bottomTabs: document.getElementById('bottom-tabs'),
    viewRoot: document.getElementById('view-root'),
    headerTitle: document.getElementById('header-title'),
    headerSubtitle: document.getElementById('header-subtitle'),
    contactSheet: document.getElementById('contact-sheet'),
    contactSheetBody: document.getElementById('contact-sheet-body'),
    lightbox: document.getElementById('lightbox'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxCaption: document.getElementById('lightbox-caption'),
    lightboxCounter: document.getElementById('lightbox-counter'),
    printCv: document.getElementById('print-cv'),
    toast: document.getElementById('toast'),
    railThemeIcon: document.getElementById('rail-theme-icon'),
    railThemeLabel: document.getElementById('rail-theme-label'),
    headerThemeIcon: document.getElementById('header-theme-icon'),
    railInstallBtn: document.getElementById('rail-install-btn'),
    headerInstallBtn: document.getElementById('header-install-btn')
  };

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.hidden = true;
    }, 2600);
  }
  window.CV_SHOW_TOAST = showToast;

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (e) {
      showToast('Copy unavailable in this browser');
    }
    document.body.removeChild(ta);
  }

  function downloadVCard() {
    const p = DATA.profile;
    const vcf = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Brain;Alex;;;',
      'FN:Alex Brain',
      'ORG:UiPath',
      'TITLE:Regional Vice President, Sweden & Norway',
      `TEL;TYPE=CELL,VOICE:${p.phoneRaw}`,
      `EMAIL;TYPE=PREF,INTERNET:${p.email}`,
      'ADR;TYPE=WORK:;;Stockholm;;;Sweden',
      `URL:${p.website}`,
      `URL;TYPE=LINKEDIN:${p.linkedin}`,
      'NOTE:Enterprise GTM Leader · AI & Automation · Northern Europe',
      'END:VCARD'
    ].join('\r\n');

    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Alex_Brain.vcf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Saved Alex_Brain.vcf contact card');
  }

  async function shareProfile() {
    const shareData = {
      title: 'Alex Brain — Enterprise GTM Leader',
      text: 'Interactive executive CV & new-logo enterprise deal playbooks for Alex Brain.',
      url: window.location.href
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    copyText(window.location.href, 'Profile link copied to clipboard');
  }

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('ab_cv_theme', theme);
    } catch (e) {}
    syncThemeUI();
  }

  function toggleTheme() {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    setTheme(next);
    showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
  }

  function syncThemeUI() {
    const isDark = getTheme() === 'dark';
    const iconHtml = isDark ? ICONS.sun : ICONS.moon;
    dom.railThemeIcon.innerHTML = iconHtml;
    dom.headerThemeIcon.innerHTML = iconHtml;
    dom.railThemeLabel.textContent = isDark ? 'Light mode' : 'Dark mode';
  }

  function hydrateStaticIcons() {
    document.querySelectorAll('[data-icon]').forEach((el) => {
      const key = el.getAttribute('data-icon');
      if (ICONS[key]) el.innerHTML = ICONS[key];
    });
  }

  /* ------------------------------------------------------------------------
     Navigation & Hash Router
     ------------------------------------------------------------------------ */
  function renderNavigation() {
    dom.railNav.innerHTML = TABS.map((t) => `
      <button type="button" class="rail-item ${state.tab === t.id ? 'is-active' : ''}" data-tab="${t.id}">
        <span class="rail-item-icon">${ICONS[t.icon]}</span>
        <span>${t.label}</span>
        ${t.badge ? `<span class="rail-item-badge">${t.badge}</span>` : ''}
      </button>
    `).join('');

    dom.bottomTabs.innerHTML = TABS.map((t) => `
      <button type="button" class="tab-btn ${state.tab === t.id ? 'is-active' : ''}" data-tab="${t.id}" aria-label="${t.label}">
        <span class="tab-btn-icon">${ICONS[t.icon]}</span>
        <span>${t.short}</span>
      </button>
    `).join('');
  }

  function updateHeader() {
    const tabMeta = TABS.find((t) => t.id === state.tab) || TABS[0];
    dom.headerTitle.textContent = tabMeta.title;
    dom.headerSubtitle.textContent = tabMeta.subtitle;
    document.title = state.tab === 'overview'
      ? 'Alex Brain — Enterprise GTM Leader'
      : `${tabMeta.title} · Alex Brain`;
  }

  function syncHash() {
    let hash = `#${state.tab}`;
    if (state.tab === 'deals') {
      hash = state.dealMode === 'compare' ? '#deals/compare' : `#deals/${state.dealId}`;
    }
    if (window.location.hash !== hash) {
      history.replaceState(null, '', hash);
    }
  }

  function applyHash(rawHash) {
    const clean = (rawHash || '').replace(/^#\/?/, '').toLowerCase();
    if (!clean) return;
    const parts = clean.split('/');
    const validTabs = TABS.map((t) => t.id);
    if (validTabs.includes(parts[0])) {
      state.tab = parts[0];
      if (parts[0] === 'deals' && parts[1]) {
        if (parts[1] === 'compare') {
          state.dealMode = 'compare';
        } else if (DATA.deals.some((d) => d.id === parts[1])) {
          state.dealMode = 'explorer';
          state.dealId = parts[1];
          state.dealStage = 0;
        }
      }
    }
  }

  function trackCurrentDealState() {
    if (state.tab !== 'deals' || state.dealMode !== 'explorer') return;
    const deal = DATA.deals.find((d) => d.id === state.dealId) || DATA.deals[0];
    if (window.CV_NOTIFY && deal) {
      window.CV_NOTIFY.trackDeal(deal.company, state.dealStage + 1);
    }
  }

  function navigateTo(tabId, opts = {}) {
    state.tab = tabId;
    if (tabId === 'deals') {
      if (opts.dealMode) state.dealMode = opts.dealMode;
      if (opts.dealId) {
        state.dealId = opts.dealId;
        state.dealMode = 'explorer';
        state.dealStage = 0;
      }
    }
    renderNavigation();
    updateHeader();
    renderCurrentView();
    syncHash();
    dom.viewRoot.scrollTop = 0;
    if (window.CV_NOTIFY) window.CV_NOTIFY.trackView(tabId);
    trackCurrentDealState();
  }

  /* ------------------------------------------------------------------------
     VIEW 1: OVERVIEW
     ------------------------------------------------------------------------ */
  function renderOverview() {
    const p = DATA.profile;
    return `
      <div class="view-container">
        <section class="card hero-card">
          <div>
            <div class="hero-eyebrow">
              <span>${p.positioning}</span>
            </div>
            <h2 class="hero-name">${p.name}</h2>
            <p class="hero-bio">${p.bio}</p>

            <div class="hero-actions">
              <button type="button" class="btn btn-primary" data-action="go-deals">
                <span class="btn-icon">${ICONS.deals}</span>
                <span>Explore 3 Deal Playbooks</span>
              </button>
              <button type="button" class="btn btn-secondary" data-action="open-contact">
                <span class="btn-icon">${ICONS.send}</span>
                <span>Contact &amp; Export CV</span>
              </button>
              <a class="btn btn-ghost" href="${p.linkedin}" target="_blank" rel="noopener noreferrer" data-track-link="Clicked LinkedIn">
                <span class="btn-icon">${ICONS.linkedin}</span>
                <span>LinkedIn</span>
              </a>
            </div>

            <div class="hero-meta">
              <span class="hero-meta-item"><span class="ic-wrap">${ICONS.pin}</span>${p.location}</span>
              <span class="hero-meta-item"><span class="ic-wrap">${ICONS.mail}</span>${p.email}</span>
              <span class="hero-meta-item tnum"><span class="ic-wrap">${ICONS.phone}</span>${p.phoneDisplay}</span>
            </div>
          </div>

          <div class="hero-portrait-wrap">
            <img src="${p.headshot}" alt="${p.name}" class="hero-portrait" />
            <span class="hero-location-badge">Stockholm, SE</span>
          </div>
        </section>

        <section aria-label="Key metrics">
          <div class="kpi-grid">
            ${DATA.kpis.map((k) => `
              <div class="kpi-card" data-tone="${k.tone}">
                <div class="kpi-value tnum">${k.value}</div>
                <div class="kpi-label">${k.label}</div>
                <div class="kpi-detail">${k.detail}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <section>
          <div class="section-header">
            <div>
              <p class="section-eyebrow">New-Logo Case Studies</p>
              <h3 class="section-title">Three enterprise wins, two roles</h3>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-action="go-compare">
              <span>Compare all 3</span>
              <span class="btn-icon">${ICONS.arrowRight}</span>
            </button>
          </div>
          <div class="deal-launcher-grid">
            ${DATA.deals.map((d) => `
              <button type="button" class="deal-launcher" data-open-deal="${d.id}">
                <div class="deal-launcher-top">
                  <span class="logo-plate logo-plate-sm"><img class="logo-img-${d.id}" src="${d.logo}" alt="${d.company}" /></span>
                  <span class="pill pill-${d.roleTone}">${d.roleType}</span>
                </div>
                <div>
                  <div class="deal-launcher-tcv tnum">${d.metrics.tcv} TCV</div>
                  <p class="deal-launcher-title">${d.headline}</p>
                </div>
                <div class="deal-launcher-meta">
                  <span class="tnum">${d.metrics.expansion}</span>
                  <span class="deal-launcher-cta">Open playbook</span>
                </div>
              </button>
            `).join('')}
          </div>
        </section>

        <section>
          <div class="section-header">
            <div>
              <p class="section-eyebrow">Track Record</p>
              <h3 class="section-title">Winning deals and building teams</h3>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-action="go-career">
              <span>Full career</span>
              <span class="btn-icon">${ICONS.arrowRight}</span>
            </button>
          </div>
          <div class="pillars-grid">
            ${DATA.pillars.map((pl) => `
              <article class="pillar-card">
                <div class="pillar-icon">${ICONS[pl.icon]}</div>
                <h4 class="pillar-title">${pl.title}</h4>
                <p class="pillar-text">${pl.summary}</p>
              </article>
            `).join('')}
          </div>
        </section>

        <section class="feature-card">
          <p class="feature-eyebrow">${DATA.nextChapter.eyebrow}</p>
          <h3 class="feature-title">${DATA.nextChapter.headline}</h3>
          ${DATA.nextChapter.paragraphs.map((para) => `<p class="feature-body">${para}</p>`).join('')}
          <div class="feature-tags">
            ${DATA.nextChapter.focusTags.map((t) => `<span class="feature-tag">${t}</span>`).join('')}
          </div>
          <div class="feature-footer">
            <button type="button" class="btn btn-inverse" data-action="open-contact">
              <span class="btn-icon">${ICONS.send}</span>
              <span>Start a Conversation</span>
            </button>
            <button type="button" class="btn btn-inverse" data-action="go-about">
              <span>Read More About Me</span>
            </button>
          </div>
        </section>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW 2: INTERACTIVE DEAL EXPLORER + COMPARE ALL 3
     ------------------------------------------------------------------------ */
  function renderPlaybookInner(deal) {
    const stage = deal.stages[state.dealStage] || deal.stages[0];
    return `
      <div class="playbook-bar">
        <div>
          <p class="section-eyebrow" style="margin:0">Interactive 4-Stage Playbook</p>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-all-stages">
          <span>${state.dealShowAllStages ? 'Switch to Step-by-Step' : 'View All 4 Stages'}</span>
        </button>
      </div>

      ${state.dealShowAllStages ? `
        <div class="stages-stack">
          ${deal.stages.map((st) => `
            <div class="stage-mini">
              <div class="stage-head">
                <span class="pill pill-cobalt tnum">Stage ${st.number} of 4</span>
                <span class="pill">${st.tag}</span>
              </div>
              <h3 class="stage-title">${st.title}</h3>
              <div class="stage-body">
                ${st.paragraphs.map((para) => `<p>${para}</p>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="stepper-rail" role="tablist" aria-label="Deal stages">
          ${deal.stages.map((st, idx) => `
            <button type="button" role="tab" aria-selected="${idx === state.dealStage}" class="step-btn ${idx === state.dealStage ? 'is-active' : idx < state.dealStage ? 'is-done' : ''}" data-select-stage="${idx}">
              <span class="step-num tnum">${st.number}</span>
              <span class="step-title">${st.title}</span>
            </button>
          `).join('')}
        </div>

        <div class="stage-card" id="deal-stage-card">
          <div class="stage-head">
            <span class="pill pill-cobalt tnum">Stage ${stage.number} of 4 · ${deal.company}</span>
            <span class="pill">${stage.tag}</span>
          </div>
          <h3 class="stage-title">${stage.title}</h3>
          <div class="stage-body">
            ${stage.paragraphs.map((para) => `<p>${para}</p>`).join('')}
          </div>
          <div class="stage-takeaway">
            <span class="stage-takeaway-label">Key takeaway:</span>
            <span>${stage.takeaway}</span>
          </div>
          <div class="stage-footer">
            <button type="button" class="btn btn-secondary btn-sm" data-action="prev-stage" ${state.dealStage === 0 ? 'disabled' : ''}>
              <span class="btn-icon">${ICONS.chevronLeft}</span>
              <span>Previous</span>
            </button>

            <div class="stage-progress-dots" aria-hidden="true">
              ${deal.stages.map((_, i) => `<span class="stage-dot ${i === state.dealStage ? 'is-active' : ''}"></span>`).join('')}
            </div>

            ${state.dealStage < deal.stages.length - 1 ? `
              <button type="button" class="btn btn-primary btn-sm" data-action="next-stage">
                <span>Next Stage</span>
                <span class="btn-icon">${ICONS.chevronRight}</span>
              </button>
            ` : `
              <button type="button" class="btn btn-primary btn-sm" data-action="next-deal">
                <span>Next Deal</span>
                <span class="btn-icon">${ICONS.arrowRight}</span>
              </button>
            `}
          </div>
        </div>
      `}
    `;
  }

  function renderDealExplorerContent(deal) {
    return `
      <div class="deal-selector-grid" role="tablist" aria-label="Select deal case study">
        ${DATA.deals.map((d) => `
          <button type="button" role="tab" aria-selected="${d.id === deal.id}" class="deal-tab-card ${d.id === deal.id ? 'is-active' : ''}" data-select-deal="${d.id}">
            <div class="deal-tab-head">
              <span class="logo-plate logo-plate-sm"><img class="logo-img-${d.id}" src="${d.logo}" alt="${d.company}" /></span>
              <span class="pill pill-${d.roleTone}">${d.roleType}</span>
            </div>
            <div class="deal-tab-meta">
              <span class="deal-tab-tcv tnum">${d.metrics.tcv} TCV</span>
              <span class="deal-tab-year tnum">${d.metrics.expansion}</span>
            </div>
          </button>
        `).join('')}
      </div>

      <article class="card deal-hero">
        <div class="deal-hero-top">
          <div>
            <span class="pill pill-${deal.roleTone}">${deal.roleType}</span>
            <h2 class="deal-headline">${deal.headline}</h2>
            <p class="deal-role-note">${deal.roleDetail}</p>
          </div>
          <span class="logo-plate"><img class="logo-img-${deal.id}" src="${deal.logo}" alt="${deal.company}" /></span>
        </div>

        <div class="deal-metrics-bar">
          <div class="deal-metric-cell">
            <div class="deal-metric-label">Deal Size (TCV)</div>
            <div class="deal-metric-value tnum">${deal.metrics.tcv}</div>
          </div>
          <div class="deal-metric-cell">
            <div class="deal-metric-label">Commitment</div>
            <div class="deal-metric-value tnum">${deal.metrics.term}</div>
          </div>
          <div class="deal-metric-cell">
            <div class="deal-metric-label">First Meeting → PO</div>
            <div class="deal-metric-value tnum">${deal.metrics.cycle}</div>
          </div>
          <div class="deal-metric-cell is-highlight">
            <div class="deal-metric-label">Expansion Since</div>
            <div class="deal-metric-value tnum">${deal.metrics.expansion}</div>
          </div>
        </div>

        <div class="playbook-shell" id="playbook-shell">
          ${renderPlaybookInner(deal)}
        </div>
      </article>
    `;
  }

  function updatePlaybookInPlace() {
    const shell = document.getElementById('playbook-shell');
    if (!shell) {
      renderCurrentView();
      return;
    }
    const deal = DATA.deals.find((d) => d.id === state.dealId) || DATA.deals[0];
    shell.innerHTML = renderPlaybookInner(deal);
    bindSwipeOnDealStage();
    trackCurrentDealState();
  }

  function updateDealExplorerInPlace() {
    const host = document.getElementById('deals-explorer-host');
    if (!host) {
      renderCurrentView();
      return;
    }
    const deal = DATA.deals.find((d) => d.id === state.dealId) || DATA.deals[0];
    host.innerHTML = renderDealExplorerContent(deal);
    bindSwipeOnDealStage();
    trackCurrentDealState();
  }

  function renderDeals() {
    const deal = DATA.deals.find((d) => d.id === state.dealId) || DATA.deals[0];

    const compareHtml = `
      <div class="compare-grid">
        ${DATA.deals.map((d) => `
          <article class="compare-card">
            <div class="compare-head">
              <span class="logo-plate logo-plate-sm"><img class="logo-img-${d.id}" src="${d.logo}" alt="${d.company}" /></span>
              <span class="pill pill-${d.roleTone}">${d.roleType}</span>
            </div>
            <div>
              <div class="compare-tcv tnum">${d.metrics.tcv} <span style="font-size:13px;font-weight:600;color:var(--ink-muted)">TCV</span></div>
              <div style="font-size:13px;color:var(--emerald);font-weight:600;margin-top:3px">${d.metrics.term} · ${d.metrics.cycle} · ${d.metrics.expansion}</div>
            </div>
            <div class="compare-rows">
              <div>
                <div class="compare-row-label">Opening Play</div>
                <div class="compare-row-val">${d.compare.openingPlay}</div>
              </div>
              <div>
                <div class="compare-row-label">Core Business Wedge</div>
                <div class="compare-row-val">${d.compare.coreWedge}</div>
              </div>
              <div>
                <div class="compare-row-label">Multithreading Path</div>
                <div class="compare-row-val">${d.compare.multithreading}</div>
              </div>
              <div>
                <div class="compare-row-label">Closing Motion</div>
                <div class="compare-row-val">${d.compare.closingMotion}</div>
              </div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm btn-block" style="margin-top:auto" data-open-deal="${d.id}">
              <span>Inspect ${d.company} Playbook</span>
              <span class="btn-icon">${ICONS.arrowRight}</span>
            </button>
          </article>
        `).join('')}
      </div>
    `;

    return `
      <div class="view-container">
        <div class="deals-toolbar">
          <div>
            <p class="section-eyebrow" style="margin:0 0 2px">Proof of Execution</p>
            <p class="section-desc" style="margin:0">One strategic deal originated &amp; closed personally. Two won by AEs I coached as a first-line leader.</p>
          </div>
          <div class="segmented" role="tablist" aria-label="Deal view mode">
            <button type="button" role="tab" aria-selected="${state.dealMode === 'explorer'}" class="segmented-btn ${state.dealMode === 'explorer' ? 'is-active' : ''}" data-deal-mode="explorer">Playbook Explorer</button>
            <button type="button" role="tab" aria-selected="${state.dealMode === 'compare'}" class="segmented-btn ${state.dealMode === 'compare' ? 'is-active' : ''}" data-deal-mode="compare">Compare All 3</button>
          </div>
        </div>

        ${state.dealMode === 'compare' ? compareHtml : `<div id="deals-explorer-host" class="deals-explorer-host">${renderDealExplorerContent(deal)}</div>`}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW 3: CAREER TIMELINE
     ------------------------------------------------------------------------ */
  function renderCareer() {
    const filters = [
      { id: 'all', label: 'All', count: DATA.career.length },
      { id: 'leadership', label: 'Leadership', count: DATA.career.filter((c) => c.categories.includes('leadership')).length },
      { id: 'selling', label: 'Enterprise Selling', count: DATA.career.filter((c) => c.categories.includes('selling')).length },
      { id: 'founder', label: 'Founder & Early', count: DATA.career.filter((c) => c.categories.includes('founder')).length },
      { id: 'education', label: 'Education', count: DATA.career.filter((c) => c.categories.includes('education')).length }
    ];

    const filtered = state.careerFilter === 'all'
      ? DATA.career
      : DATA.career.filter((c) => c.categories.includes(state.careerFilter));

    const allOpen = filtered.every((r) => state.openRoles.has(r.id));

    return `
      <div class="view-container">
        <div class="filter-bar">
          <div class="filter-pills" role="tablist" aria-label="Filter career timeline">
            ${filters.map((f) => `
              <button type="button" role="tab" aria-selected="${state.careerFilter === f.id}" class="filter-pill ${state.careerFilter === f.id ? 'is-active' : ''}" data-career-filter="${f.id}">
                ${f.label} <span class="tnum" style="opacity:.75">(${f.count})</span>
              </button>
            `).join('')}
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-all-roles">
            <span>${allOpen ? 'Collapse All' : 'Expand All'}</span>
          </button>
        </div>

        <div class="timeline-list">
          ${filtered.map((item) => {
            const isOpen = state.openRoles.has(item.id);
            const logoHtml = item.logo
              ? `<span class="logo-plate logo-plate-sm"><img src="${item.logo}" alt="${item.org}" /></span>`
              : `<span class="logo-monogram">${item.monogram || 'AB'}</span>`;
            return `
              <article class="role-card ${isOpen ? 'is-open' : ''}">
                <button type="button" class="role-trigger" data-toggle-role="${item.id}" aria-expanded="${isOpen}">
                  <div class="role-trigger-left">
                    ${logoHtml}
                    <div class="role-info">
                      <div class="role-meta-line">
                        <span class="role-period tnum">${item.period}</span>
                        <span>·</span>
                        <span>${item.location}</span>
                      </div>
                      <h3 class="role-title">${item.role}</h3>
                      <p class="role-org">${item.org}</p>
                    </div>
                  </div>
                  <div class="role-trigger-right">
                    <span class="pill pill-cobalt tnum">${item.highlight}</span>
                    <span class="role-chevron">${ICONS.chevronDown}</span>
                  </div>
                </button>
                <div class="role-body">
                  <ul class="role-bullets">
                    ${item.bullets.map((b) => `<li>${b}</li>`).join('')}
                  </ul>
                  <div class="role-tags">
                    ${item.tags.map((t) => `<span class="role-tag">${t}</span>`).join('')}
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW 4: LEADERSHIP & HIRING
     ------------------------------------------------------------------------ */
  function renderLeadership() {
    const l = DATA.leadership;
    return `
      <div class="view-container">
        <section>
          <div class="section-header">
            <div>
              <p class="section-eyebrow">Operating System</p>
              <h2 class="section-title">${l.subtitle}</h2>
            </div>
          </div>
          <div class="principles-grid">
            ${l.principles.map((pr) => `
              <article class="principle-card">
                <div class="principle-icon">${ICONS[pr.icon]}</div>
                <div>
                  <h3 class="principle-title">${pr.title}</h3>
                  <p class="principle-body">${pr.body}</p>
                </div>
              </article>
            `).join('')}
          </div>
        </section>

        <section class="card">
          <p class="section-eyebrow">Talent Bar</p>
          <h3 class="section-title">Who I hire</h3>
          <p class="section-desc">${l.hiringIntro}</p>

          <div class="hiring-list">
            ${l.hiringCriteria.map((c, idx) => {
              const isOpen = state.openHiringIdx === idx;
              return `
                <div class="hiring-item ${isOpen ? 'is-open' : ''}">
                  <button type="button" class="hiring-btn" data-hiring-idx="${idx}" aria-expanded="${isOpen}">
                    <span class="hiring-btn-left">
                      <span class="hiring-index tnum">${idx + 1}</span>
                      <span>${c.title}</span>
                    </span>
                    <span class="role-chevron" style="${isOpen ? 'transform:rotate(180deg);color:var(--accent)' : ''}">${ICONS.chevronDown}</span>
                  </button>
                  <div class="hiring-signal">${c.signal}</div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="question-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
            <p class="feature-eyebrow" style="margin:0">My First Screening Question</p>
            <button type="button" class="btn btn-inverse btn-sm" data-action="copy-question">
              <span class="btn-icon">${ICONS.copy}</span>
              <span>Copy Question</span>
            </button>
          </div>
          <blockquote class="question-quote">“${l.screeningQuestion}”</blockquote>
        </section>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW 5: ABOUT (BEYOND THE CV)
     ------------------------------------------------------------------------ */
  function renderAbout() {
    const a = DATA.about;
    const activeCountry = a.countries[state.activeCountryIdx] || a.countries[5];

    return `
      <div class="view-container">
        <div class="about-grid">
          <section class="card">
            <p class="section-eyebrow">Global Perspective</p>
            <h2 class="section-title">Six countries, four kids, built on hands-on selling</h2>
            <div class="story-paragraphs" style="margin-top:12px">
              ${a.story.map((p) => `<p>${p}</p>`).join('')}
            </div>

            <div class="countries-strip" role="tablist" aria-label="Countries lived in">
              ${a.countries.map((c, idx) => `
                <button type="button" role="tab" aria-selected="${idx === state.activeCountryIdx}" class="country-chip ${idx === state.activeCountryIdx ? 'is-active' : ''}" data-country-idx="${idx}">
                  ${c.name}${c.current ? ' · Home' : ''}
                </button>
              `).join('')}
            </div>
            <div class="country-note">
              <strong>${activeCountry.name}:</strong> ${activeCountry.note}
            </div>
          </section>

          <section class="card lang-card">
            <p class="section-eyebrow">Languages</p>
            <h3 class="section-title">Five working languages</h3>
            <div class="lang-list">
              ${a.languages.map((lang) => `
                <div class="lang-row">
                  <span class="lang-name">${lang.name}</span>
                  <div class="lang-meter">
                    <span class="lang-level-tag">${lang.level}</span>
                    <div class="lang-dots" role="img" aria-label="${lang.name}: ${lang.level}, ${lang.dots} of 5">
                      ${[1, 2, 3, 4, 5].map((step) => `<span class="lang-dot ${step <= lang.dots ? 'is-filled' : ''}"></span>`).join('')}
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
            <p class="lang-legend">Scale: 1 Beginner · 2 Intermediate · 3 Advanced · 4 Fluent · 5 Native</p>
          </section>
        </div>

        <section>
          <div class="section-header">
            <div>
              <p class="section-eyebrow">Snapshots</p>
              <h3 class="section-title">Work, family, and the team</h3>
            </div>
            <span class="section-desc" style="margin:0">Tap any photo to expand</span>
          </div>
          <div class="photo-grid">
            ${a.photos.map((ph, idx) => `
              <button type="button" class="photo-card" data-open-photo="${idx}">
                <div class="photo-frame">
                  <img src="${ph.src}" alt="${ph.alt}" style="object-position:${ph.focus || 'center'}" loading="lazy" />
                  <span class="photo-tag">${ph.tag}</span>
                </div>
                <div class="photo-caption">${ph.caption}</div>
              </button>
            `).join('')}
          </div>
        </section>

        <section class="feature-card">
          <p class="feature-eyebrow">${DATA.nextChapter.eyebrow}</p>
          <h3 class="feature-title">${DATA.nextChapter.headline}</h3>
          ${DATA.nextChapter.paragraphs.map((para) => `<p class="feature-body">${para}</p>`).join('')}
          <div class="feature-footer">
            <button type="button" class="btn btn-inverse" data-action="open-contact">
              <span class="btn-icon">${ICONS.send}</span>
              <span>Get in Touch or Export CV</span>
            </button>
          </div>
        </section>
      </div>
    `;
  }

  function renderCurrentView() {
    let html = '';
    switch (state.tab) {
      case 'deals': html = renderDeals(); break;
      case 'career': html = renderCareer(); break;
      case 'leadership': html = renderLeadership(); break;
      case 'about': html = renderAbout(); break;
      case 'overview':
      default: html = renderOverview(); break;
    }
    dom.viewRoot.innerHTML = html;
    bindSwipeOnDealStage();
  }

  /* ------------------------------------------------------------------------
     Contact & Export Sheet
     ------------------------------------------------------------------------ */
  function renderContactSheet() {
    const p = DATA.profile;
    dom.contactSheetBody.innerHTML = `
      <div>
        <p class="sheet-section-label">Direct Contact</p>
        <div class="contact-rows">
          <div class="contact-row">
            <div class="contact-row-main">
              <span class="contact-row-icon">${ICONS.mail}</span>
              <div style="min-width:0">
                <div class="contact-row-label">Email</div>
                <div class="contact-row-value">${p.email}</div>
              </div>
            </div>
            <div class="contact-row-actions">
              <button type="button" class="mini-btn" data-action="copy-email">Copy</button>
              <a class="mini-btn mini-btn-primary" href="mailto:${p.email}" data-track-link="Clicked Email">Email</a>
            </div>
          </div>

          <div class="contact-row">
            <div class="contact-row-main">
              <span class="contact-row-icon">${ICONS.phone}</span>
              <div style="min-width:0">
                <div class="contact-row-label">Mobile</div>
                <div class="contact-row-value tnum">${p.phoneDisplay}</div>
              </div>
            </div>
            <div class="contact-row-actions">
              <button type="button" class="mini-btn" data-action="copy-phone">Copy</button>
              <a class="mini-btn mini-btn-primary" href="tel:${p.phoneRaw}" data-track-link="Clicked Call">Call</a>
            </div>
          </div>

          <div class="contact-row">
            <div class="contact-row-main">
              <span class="contact-row-icon">${ICONS.linkedin}</span>
              <div style="min-width:0">
                <div class="contact-row-label">LinkedIn</div>
                <div class="contact-row-value">linkedin.com/in/alexbrain</div>
              </div>
            </div>
            <div class="contact-row-actions">
              <a class="mini-btn mini-btn-primary" href="${p.linkedin}" target="_blank" rel="noopener noreferrer" data-track-link="Clicked LinkedIn">Open</a>
            </div>
          </div>
        </div>
      </div>

      <div>
        <p class="sheet-section-label">Export &amp; Share</p>
        <div class="export-grid">
          <button type="button" class="export-tile" data-action="download-vcard">
            <span class="export-tile-icon">${ICONS.vcard}</span>
            <span class="export-tile-title">Save Contact</span>
            <span class="export-tile-sub">.vcf vCard</span>
          </button>

          <button type="button" class="export-tile" data-action="print-cv">
            <span class="export-tile-icon">${ICONS.print}</span>
            <span class="export-tile-title">1-Page CV</span>
            <span class="export-tile-sub">Print / PDF</span>
          </button>

          <button type="button" class="export-tile" data-action="share-profile">
            <span class="export-tile-icon">${ICONS.share}</span>
            <span class="export-tile-title">Share App</span>
            <span class="export-tile-sub">Send link</span>
          </button>
        </div>
      </div>
    `;
  }

  function openContactSheet() {
    dom.contactSheet.hidden = false;
    dom.contactSheet.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeContactSheet() {
    dom.contactSheet.hidden = true;
    dom.contactSheet.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     Photo Lightbox
     ------------------------------------------------------------------------ */
  function openLightbox(index) {
    const photos = DATA.about.photos;
    state.lightboxIdx = (index + photos.length) % photos.length;
    const ph = photos[state.lightboxIdx];
    dom.lightboxImg.src = ph.src;
    dom.lightboxImg.alt = ph.alt;
    dom.lightboxCaption.textContent = ph.caption;
    dom.lightboxCounter.textContent = `${state.lightboxIdx + 1} / ${photos.length}`;
    dom.lightbox.hidden = false;
    dom.lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    state.lightboxIdx = -1;
    dom.lightbox.hidden = true;
    dom.lightbox.setAttribute('aria-hidden', 'true');
  }

  /* ------------------------------------------------------------------------
     Print-Only 1-Page Executive CV Builder
     ------------------------------------------------------------------------ */
  function renderPrintCV() {
    const p = DATA.profile;
    dom.printCv.innerHTML = `
      <header class="pcv-head">
        <div>
          <h1 class="pcv-name">${p.name}</h1>
          <p class="pcv-sub">${p.positioning}</p>
        </div>
        <div class="pcv-contact">
          <div>${p.location}</div>
          <div>${p.email} · ${p.phoneDisplay}</div>
          <div>linkedin.com/in/alexbrain · alexbrain.se</div>
        </div>
      </header>

      <p class="pcv-summary">${p.bio}</p>

      <div class="pcv-kpis">
        ${DATA.kpis.map((k) => `
          <div class="pcv-kpi">
            <strong>${k.value}</strong>
            <span>${k.label} — ${k.detail}</span>
          </div>
        `).join('')}
      </div>

      <h2 class="pcv-h2">Selected New-Logo Enterprise Deals</h2>
      <div class="pcv-deals">
        ${DATA.deals.map((d) => `
          <div class="pcv-deal">
            <div class="pcv-deal-top">${d.company} — ${d.metrics.tcv} TCV</div>
            <div class="pcv-deal-meta">${d.roleType} · ${d.metrics.term} · ${d.metrics.cycle} · ${d.metrics.expansion}</div>
            <p>${d.summary}</p>
          </div>
        `).join('')}
      </div>

      <h2 class="pcv-h2">Career Experience</h2>
      ${DATA.career.filter((c) => !c.categories.includes('education')).map((r) => `
        <div class="pcv-role">
          <div class="pcv-role-head">
            <span>${r.role} — ${r.org} (${r.location})</span>
            <span class="pcv-role-period">${r.period}</span>
          </div>
          <ul>
            ${r.bullets.slice(0, r.id === 'uipath-rvp' ? 4 : 3).map((b) => `<li>${b}</li>`).join('')}
          </ul>
        </div>
      `).join('')}

      <div class="pcv-foot">
        <div>
          <h2 class="pcv-h2">Education</h2>
          ${DATA.career.filter((c) => c.categories.includes('education')).map((ed) => `
            <div style="margin-bottom:4px"><strong>${ed.role}</strong> · ${ed.org} (${ed.period}) — ${ed.highlight}</div>
          `).join('')}
        </div>
        <div>
          <h2 class="pcv-h2">Languages &amp; International</h2>
          <div><strong>Languages:</strong> ${DATA.about.languages.map((l) => `${l.name} (${l.level})`).join(', ')}</div>
          <div style="margin-top:3px"><strong>Lived in 6 countries:</strong> US, Peru, Germany, Italy, UK, Sweden.</div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Touch Swipe Support on Deal Stage Card
     ------------------------------------------------------------------------ */
  function bindSwipeOnDealStage() {
    const stageCard = document.getElementById('deal-stage-card');
    if (!stageCard) return;
    let startX = 0;
    let startY = 0;

    stageCard.addEventListener('touchstart', (e) => {
      if (!e.touches.length) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });

    stageCard.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0 && state.dealStage < 3) {
          state.dealStage += 1;
          updatePlaybookInPlace();
        } else if (dx > 0 && state.dealStage > 0) {
          state.dealStage -= 1;
          updatePlaybookInPlace();
        }
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Event Delegation
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    const target = e.target;

    // Close backdrops on outer click
    if (target === dom.contactSheet) {
      closeContactSheet();
      return;
    }
    if (target === dom.lightbox) {
      closeLightbox();
      return;
    }

    const trackedLink = target.closest('[data-track-link]');
    if (trackedLink && window.CV_NOTIFY) {
      window.CV_NOTIFY.trackAction(trackedLink.getAttribute('data-track-link'), true);
    }

    const btn = target.closest('[data-tab], [data-action], [data-open-deal], [data-select-deal], [data-select-stage], [data-deal-mode], [data-career-filter], [data-toggle-role], [data-hiring-idx], [data-country-idx], [data-open-photo]');
    if (!btn) return;

    // Primary Tab Switch
    if (btn.hasAttribute('data-tab')) {
      navigateTo(btn.getAttribute('data-tab'));
      return;
    }

    // Direct Deal Open from Overview or Compare
    if (btn.hasAttribute('data-open-deal')) {
      navigateTo('deals', { dealId: btn.getAttribute('data-open-deal'), dealMode: 'explorer' });
      return;
    }

    // Select Deal within Deal Explorer
    if (btn.hasAttribute('data-select-deal')) {
      state.dealId = btn.getAttribute('data-select-deal');
      state.dealStage = 0;
      updateDealExplorerInPlace();
      syncHash();
      return;
    }

    // Select Deal Stage
    if (btn.hasAttribute('data-select-stage')) {
      state.dealStage = Number(btn.getAttribute('data-select-stage'));
      updatePlaybookInPlace();
      return;
    }

    // Deal Mode Toggle (Explorer vs Compare)
    if (btn.hasAttribute('data-deal-mode')) {
      state.dealMode = btn.getAttribute('data-deal-mode');
      renderCurrentView();
      syncHash();
      return;
    }

    // Career Filter
    if (btn.hasAttribute('data-career-filter')) {
      state.careerFilter = btn.getAttribute('data-career-filter');
      renderCurrentView();
      return;
    }

    // Career Role Accordion
    if (btn.hasAttribute('data-toggle-role')) {
      const id = btn.getAttribute('data-toggle-role');
      if (state.openRoles.has(id)) state.openRoles.delete(id);
      else state.openRoles.add(id);
      renderCurrentView();
      return;
    }

    // Hiring Rubric Accordion
    if (btn.hasAttribute('data-hiring-idx')) {
      const idx = Number(btn.getAttribute('data-hiring-idx'));
      state.openHiringIdx = state.openHiringIdx === idx ? -1 : idx;
      renderCurrentView();
      return;
    }

    // Country Selector
    if (btn.hasAttribute('data-country-idx')) {
      state.activeCountryIdx = Number(btn.getAttribute('data-country-idx'));
      renderCurrentView();
      return;
    }

    // Photo Lightbox
    if (btn.hasAttribute('data-open-photo')) {
      openLightbox(Number(btn.getAttribute('data-open-photo')));
      return;
    }

    // Named Actions
    const action = btn.getAttribute('data-action');
    switch (action) {
      case 'go-overview': navigateTo('overview'); break;
      case 'go-deals': navigateTo('deals', { dealMode: 'explorer' }); break;
      case 'go-compare': navigateTo('deals', { dealMode: 'compare' }); break;
      case 'go-career': navigateTo('career'); break;
      case 'go-about': navigateTo('about'); break;
      case 'toggle-theme': toggleTheme(); break;
      case 'open-contact':
        openContactSheet();
        if (window.CV_NOTIFY) window.CV_NOTIFY.trackAction('Opened Contact & Export Sheet', true);
        break;
      case 'close-contact': closeContactSheet(); break;
      case 'copy-email':
        copyText(DATA.profile.email, 'Email copied to clipboard');
        if (window.CV_NOTIFY) window.CV_NOTIFY.trackAction('Copied Email', true);
        break;
      case 'copy-phone':
        copyText(DATA.profile.phoneDisplay, 'Phone number copied');
        if (window.CV_NOTIFY) window.CV_NOTIFY.trackAction('Copied Phone', true);
        break;
      case 'copy-question':
        copyText(DATA.leadership.screeningQuestion, 'Screening question copied');
        if (window.CV_NOTIFY) window.CV_NOTIFY.trackAction('Copied Screening Question', true);
        break;
      case 'download-vcard':
        downloadVCard();
        if (window.CV_NOTIFY) window.CV_NOTIFY.trackAction('Saved Contact Card (.vcf)', true);
        break;
      case 'share-profile':
        shareProfile();
        if (window.CV_NOTIFY) window.CV_NOTIFY.trackAction('Shared Profile Link', true);
        break;
      case 'print-cv':
        if (window.CV_NOTIFY) window.CV_NOTIFY.trackAction('Opened 1-Page Print / PDF CV', true);
        closeContactSheet();
        setTimeout(() => window.print(), 120);
        break;
      case 'toggle-all-stages':
        state.dealShowAllStages = !state.dealShowAllStages;
        updatePlaybookInPlace();
        break;
      case 'prev-stage':
        if (state.dealStage > 0) {
          state.dealStage -= 1;
          updatePlaybookInPlace();
        }
        break;
      case 'next-stage':
        if (state.dealStage < 3) {
          state.dealStage += 1;
          updatePlaybookInPlace();
        }
        break;
      case 'next-deal': {
        const idx = DATA.deals.findIndex((d) => d.id === state.dealId);
        const nextDeal = DATA.deals[(idx + 1) % DATA.deals.length];
        state.dealId = nextDeal.id;
        state.dealStage = 0;
        updateDealExplorerInPlace();
        syncHash();
        break;
      }
      case 'toggle-all-roles': {
        const filtered = state.careerFilter === 'all'
          ? DATA.career
          : DATA.career.filter((c) => c.categories.includes(state.careerFilter));
        const allOpen = filtered.every((r) => state.openRoles.has(r.id));
        if (allOpen) filtered.forEach((r) => state.openRoles.delete(r.id));
        else filtered.forEach((r) => state.openRoles.add(r.id));
        renderCurrentView();
        break;
      }
      case 'close-lightbox': closeLightbox(); break;
      case 'lightbox-prev': openLightbox(state.lightboxIdx - 1); break;
      case 'lightbox-next': openLightbox(state.lightboxIdx + 1); break;
      case 'install-pwa': triggerInstallPWA(); break;
    }
  });

  // Keyboard Accessibility & Navigation
  document.addEventListener('keydown', (e) => {
    if (!dom.lightbox.hidden) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') openLightbox(state.lightboxIdx - 1);
      else if (e.key === 'ArrowRight') openLightbox(state.lightboxIdx + 1);
      return;
    }

    if (!dom.contactSheet.hidden) {
      if (e.key === 'Escape') closeContactSheet();
      return;
    }

    if (state.tab === 'deals' && state.dealMode === 'explorer' && !state.dealShowAllStages) {
      if (e.key === 'ArrowRight' && state.dealStage < 3) {
        state.dealStage += 1;
        updatePlaybookInPlace();
      } else if (e.key === 'ArrowLeft' && state.dealStage > 0) {
        state.dealStage -= 1;
        updatePlaybookInPlace();
      }
    }
  });

  window.addEventListener('hashchange', () => {
    applyHash(window.location.hash);
    renderNavigation();
    updateHeader();
    renderCurrentView();
  });

  /* ------------------------------------------------------------------------
     PWA Service Worker & Install Prompt
     ------------------------------------------------------------------------ */
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    dom.railInstallBtn.classList.remove('hidden');
    dom.headerInstallBtn.classList.remove('hidden');
  });

  window.addEventListener('appinstalled', () => {
    state.deferredInstallPrompt = null;
    dom.railInstallBtn.classList.add('hidden');
    dom.headerInstallBtn.classList.add('hidden');
    showToast('App installed to your device');
  });

  async function triggerInstallPWA() {
    if (!state.deferredInstallPrompt) {
      showToast('Use your browser menu → Add to Home Screen / Install');
      return;
    }
    state.deferredInstallPrompt.prompt();
    const { outcome } = await state.deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') {
      state.deferredInstallPrompt = null;
    }
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    hydrateStaticIcons();
    syncThemeUI();
    applyHash(window.location.hash);
    renderNavigation();
    updateHeader();
    renderContactSheet();
    renderPrintCV();
    renderCurrentView();
    if (window.CV_NOTIFY) window.CV_NOTIFY.trackView(state.tab);
    trackCurrentDealState();
    registerServiceWorker();
  }

  init();
})();
