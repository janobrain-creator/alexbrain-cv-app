(function () {
  'use strict';

  /* ========================================================================
     Notification Relay Configuration (Cloudflare Worker -> ntfy.sh)
     ======================================================================== */
  const NTFY_CONFIG = {
    enabled: true,
    endpoint: 'https://alexbrain-notify.janobrain.workers.dev',
    visitDelayMs: 4000,
    minSummarySeconds: 12
  };

  const IGNORE_KEY = 'ab_cv_ignore_me';
  const SESSION_VISIT_KEY = 'ab_cv_visit_sent';
  const SESSION_REF_KEY = 'ab_cv_ref';

  const BOT_RE = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|facebookexternalhit|linkedinbot|twitterbot|slackbot|whatsapp|telegrambot|discordbot/i;

  const session = {
    startedAt: Date.now(),
    visitSent: false,
    summarySent: false,
    ref: null,
    source: 'Direct',
    device: 'Unknown',
    timezone: 'Unknown',
    tabs: [],
    deals: {},        // { Barclays: Set([1,2]) }
    actions: new Set(),
    highIntentSent: new Set(),
    visitTimer: null
  };

  function isLocalOrFile() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('notifytest') === '1') return false;
    return (
      window.location.protocol === 'file:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1'
    );
  }

  function isConfigured() {
    return NTFY_CONFIG.enabled && Boolean(NTFY_CONFIG.endpoint);
  }

  function isIgnoredDevice() {
    try {
      return localStorage.getItem(IGNORE_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function isBot() {
    const ua = navigator.userAgent || '';
    const params = new URLSearchParams(window.location.search);
    if (params.get('notifytest') === '1') return false;
    return Boolean(navigator.webdriver) || BOT_RE.test(ua);
  }

  function canNotify() {
    return isConfigured() && !isLocalOrFile() && !isIgnoredDevice() && !isBot();
  }

  function detectDevice() {
    const ua = navigator.userAgent || '';
    const isStandalone =
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;

    let os = 'Web';
    if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
    else if (/Android/i.test(ua)) os = 'Android';
    else if (/Mac OS X/i.test(ua)) os = 'macOS';
    else if (/Windows/i.test(ua)) os = 'Windows';
    else if (/Linux/i.test(ua)) os = 'Linux';

    const form = /Mobi|Android|iPhone|iPod/i.test(ua)
      ? 'Mobile'
      : /iPad|Tablet/i.test(ua)
        ? 'Tablet'
        : 'Desktop';

    return `${form} (${os})${isStandalone ? ' · Installed PWA' : ''}`;
  }

  function detectTimezone() {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown';
    } catch (e) {
      return 'Unknown';
    }
  }

  function detectSource() {
    const refParam = session.ref;
    if (refParam) return `Ref: ${refParam}`;
    const docRef = document.referrer || '';
    if (!docRef) return 'Direct';
    try {
      const host = new URL(docRef).hostname.replace(/^www\./, '');
      if (host.includes('linkedin.')) return 'LinkedIn';
      if (host.includes('google.')) return 'Google';
      if (host.includes('mail.google.')) return 'Gmail';
      if (host.includes('outlook.') || host.includes('office.')) return 'Outlook';
      if (host.includes('github.')) return 'GitHub';
      if (host.includes('t.co') || host.includes('x.com') || host.includes('twitter.')) return 'X / Twitter';
      return host;
    } catch (e) {
      return 'Referral';
    }
  }

  function formatDuration(ms) {
    const totalSec = Math.max(1, Math.round(ms / 1000));
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return min > 0 ? `${min}m ${sec}s` : `${sec}s`;
  }

  function buildUrl(title, priority, tags) {
    const base = NTFY_CONFIG.endpoint.replace(/\/+$/, '');
    const qs = new URLSearchParams();
    if (title) qs.set('title', title);
    if (priority) qs.set('priority', priority);
    if (tags) qs.set('tags', tags);
    return `${base}/?${qs.toString()}`;
  }

  const sendQueue = [];
  let drainingQueue = false;
  let lastSentAt = 0;
  const MIN_SPACING_MS = 2500;

  function drainQueue() {
    if (drainingQueue || !sendQueue.length) return;
    drainingQueue = true;
    const waitMs = Math.max(0, MIN_SPACING_MS - (Date.now() - lastSentAt));
    setTimeout(() => {
      const next = sendQueue.shift();
      if (next) {
        lastSentAt = Date.now();
        fetch(next.url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
          body: next.body,
          keepalive: true
        }).catch(() => {});
      }
      drainingQueue = false;
      if (sendQueue.length) drainQueue();
    }, waitMs);
  }

  function sendNotification({ title, body, priority = 'default', tags = '', useBeacon = false }) {
    if (!canNotify()) return false;
    const url = buildUrl(title, priority, tags);
    try {
      if (useBeacon && navigator.sendBeacon) {
        const blob = new Blob([body], { type: 'text/plain;charset=UTF-8' });
        if (navigator.sendBeacon(url, blob)) return true;
      }
      sendQueue.push({ url, body });
      drainQueue();
      return true;
    } catch (e) {
      return false;
    }
  }

  function handleQueryFlags() {
    const params = new URLSearchParams(window.location.search);
    let shouldCleanUrl = false;
    let flagToast = null;

    if (params.get('me') === '1') {
      try { localStorage.setItem(IGNORE_KEY, '1'); } catch (e) {}
      params.delete('me');
      shouldCleanUrl = true;
      flagToast = 'Notifications muted for this device';
    } else if (params.get('me') === '0') {
      try { localStorage.removeItem(IGNORE_KEY); } catch (e) {}
      params.delete('me');
      shouldCleanUrl = true;
      flagToast = 'Notifications enabled for this device';
    }

    const ref = params.get('ref') || params.get('utm_source');
    if (ref) {
      const cleanRef = ref.trim().slice(0, 48);
      if (cleanRef) {
        session.ref = cleanRef;
        try { sessionStorage.setItem(SESSION_REF_KEY, cleanRef); } catch (e) {}
      }
      if (params.has('ref')) {
        params.delete('ref');
        shouldCleanUrl = true;
      }
    } else {
      try {
        session.ref = sessionStorage.getItem(SESSION_REF_KEY) || null;
      } catch (e) {}
    }

    if (shouldCleanUrl && window.history && window.history.replaceState) {
      const remaining = params.toString();
      const nextUrl = window.location.pathname + (remaining ? `?${remaining}` : '') + window.location.hash;
      window.history.replaceState(null, '', nextUrl);
    }

    if (flagToast) {
      window.addEventListener('DOMContentLoaded', () => {
        if (typeof window.CV_SHOW_TOAST === 'function') {
          window.CV_SHOW_TOAST(flagToast);
        }
      });
    }
  }

  function sendVisitIfNeeded() {
    if (session.visitSent) return;
    try {
      if (sessionStorage.getItem(SESSION_VISIT_KEY) === '1') {
        session.visitSent = true;
        return;
      }
    } catch (e) {}

    session.visitSent = true;
    clearTimeout(session.visitTimer);
    try { sessionStorage.setItem(SESSION_VISIT_KEY, '1'); } catch (e) {}

    const firstTab = session.tabs[0] || 'Overview';
    sendNotification({
      title: `CV Visit · ${session.source}`,
      priority: 'default',
      tags: 'eyes',
      body: [
        `Source: ${session.source}`,
        `Device: ${session.device}`,
        `Timezone: ${session.timezone}`,
        `Entry view: ${firstTab}`
      ].join('\n')
    });
  }

  function formatDealsSummary() {
    const entries = Object.keys(session.deals).map((company) => {
      const count = session.deals[company].size;
      return `${company} (${count}/4 stages)`;
    });
    return entries.length ? entries.join(', ') : 'None';
  }

  function sendExitSummary() {
    if (session.summarySent || !session.visitSent) return;
    const elapsedMs = Date.now() - session.startedAt;
    const meaningful =
      elapsedMs >= NTFY_CONFIG.minSummarySeconds * 1000 ||
      session.tabs.length > 1 ||
      Object.keys(session.deals).length > 0 ||
      session.actions.size > 0;

    if (!meaningful) return;
    session.summarySent = true;

    const lines = [
      `Duration: ${formatDuration(elapsedMs)} · ${session.source}`,
      `Tabs: ${session.tabs.length ? session.tabs.join(' -> ') : 'Overview'}`,
      `Deals: ${formatDealsSummary()}`
    ];
    if (session.actions.size > 0) {
      lines.push(`Actions: ${Array.from(session.actions).join(', ')}`);
    }
    lines.push(`Device: ${session.device} · ${session.timezone}`);

    sendNotification({
      title: `CV Summary · ${formatDuration(elapsedMs)} (${session.source})`,
      priority: 'default',
      tags: 'bar_chart',
      body: lines.join('\n'),
      useBeacon: true
    });
  }

  /* ------------------------------------------------------------------------
     Public Tracker API
     ------------------------------------------------------------------------ */
  const TAB_NAMES = {
    overview: 'Overview',
    deals: 'Deals',
    career: 'Career',
    leadership: 'Leadership',
    about: 'About'
  };

  function trackView(tabId) {
    const label = TAB_NAMES[tabId] || tabId;
    if (session.tabs[session.tabs.length - 1] !== label) {
      session.tabs.push(label);
    }
    if (session.tabs.length > 1 && !session.visitSent) {
      sendVisitIfNeeded();
    }
  }

  function trackDeal(company, stageNumber) {
    if (!company) return;
    if (!session.deals[company]) session.deals[company] = new Set();
    if (stageNumber) session.deals[company].add(stageNumber);
    if (!session.visitSent) sendVisitIfNeeded();
  }

  function trackAction(actionLabel, highIntent = true) {
    if (!actionLabel) return;
    session.actions.add(actionLabel);
    if (!session.visitSent) sendVisitIfNeeded();

    if (highIntent && !session.highIntentSent.has(actionLabel)) {
      session.highIntentSent.add(actionLabel);
      const elapsed = formatDuration(Date.now() - session.startedAt);
      const viewed = session.tabs.length ? session.tabs.join(', ') : 'Overview';
      sendNotification({
        title: `High Intent: ${actionLabel}`,
        priority: 'default',
        tags: 'fire',
        body: [
          `Source: ${session.source} · ${session.timezone}`,
          `Device: ${session.device} · Time on app: ${elapsed}`,
          `Viewed: ${viewed}${Object.keys(session.deals).length ? ' | Deals: ' + formatDealsSummary() : ''}`
        ].join('\n')
      });
    }
  }

  function init() {
    handleQueryFlags();
    session.device = detectDevice();
    session.timezone = detectTimezone();
    session.source = detectSource();

    if (canNotify()) {
      session.visitTimer = setTimeout(sendVisitIfNeeded, NTFY_CONFIG.visitDelayMs);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        sendExitSummary();
      }
    });
    window.addEventListener('pagehide', sendExitSummary);
  }

  window.CV_NOTIFY = {
    config: NTFY_CONFIG,
    trackView,
    trackDeal,
    trackAction,
    sendExitSummary,
    _session: session
  };

  init();
})();
