/**
 * ==============================================================================
 * RE:INVENT LIVING DOCUMENTATION PORTAL — CLIENT-SIDE RUNTIME ENGINE (app.js)
 * Single-Stage Vision 2500 Editorial Deck: Sticky HUD Workspace Switcher,
 * Frosted Keynote Spotlight Overlay, Unified Filters, Cmd+K Search & AI Rules.
 * ==============================================================================
 */

(function () {
  'use strict';

  function formatTriCounts(kc, bc, sc) {
    const parts = [];
    if (kc) parts.push(`${kc} ${kc === 1 ? 'Keynote' : 'Keynotes'}`);
    if (bc) parts.push(`${bc} ${bc === 1 ? 'Broadcast' : 'Broadcasts'}`);
    if (sc) parts.push(`${sc} ${sc === 1 ? 'Session' : 'Sessions'}`);
    return parts.length ? parts.join(' · ') : '0 Matches';
  }

  // Global UI State (Blog-First Defaults: Quiet Audio OFF, Multi-Open Posts)
  const STATE = {
    theme: localStorage.getItem('reinvent_theme') || 'liquid',
    stageView: 'all',
    activeYear: localStorage.getItem('reinvent_active_year') || 'all',
    activeLevel: localStorage.getItem('reinvent_active_level') || 'all',
    activeFamily: null,
    activeControlMode: null,
    activeKeynoteId: null,
    activeKeynotePillar: 'all',
    activeKeynoteQuery: '',
    activePostHash: null,
    isApplyingRoute: true,
    density: localStorage.getItem('reinvent_density') || 'architect',
    audioEnabled: localStorage.getItem('reinvent_audio_enabled') === 'true', // Opt-in for external blog visitors
    zoomLevel: parseFloat(localStorage.getItem('reinvent_content_zoom')) || 1.0,
    isFitMode: localStorage.getItem('reinvent_content_fit') === 'true',
    isFocusMode: false, // Multi-open posts by default for side-by-side Broadcast <-> Session comparison
    isBatchExpanding: false, // Prevents synchronous batch render freeze
    manifest: null,
    searchActiveIndex: -1,
    searchResults: [],
    isProgrammaticScroll: false,
    programmaticScrollTimer: null,
    focalAnchor: null // Persistent focal reading anchor across zoom/fit sessions
  };
  window.STATE = STATE;
  const SUPPORTS_UNTIL_FOUND = 'onbeforematch' in HTMLElement.prototype;

  function syncRouteToURL(mode = 'push') {
    if (STATE.isApplyingRoute || typeof history === 'undefined') return;
    const params = new URLSearchParams();
    if (STATE.stageView && STATE.stageView !== 'all') params.set('view', STATE.stageView);
    if (STATE.activeYear && STATE.activeYear !== 'all') params.set('year', STATE.activeYear);
    if (STATE.activeLevel && STATE.activeLevel !== 'all') params.set('level', STATE.activeLevel);
    if (STATE.activeFamily) params.set('family', STATE.activeFamily);
    if (STATE.activeControlMode) params.set('control', STATE.activeControlMode);

    let nextHash = '';
    if (STATE.activeKeynoteId) {
      nextHash = `#${STATE.activeKeynoteId}`;
      if (STATE.activeKeynotePillar && STATE.activeKeynotePillar !== 'all') {
        params.set('pillar', STATE.activeKeynotePillar);
      }
      if (STATE.activeKeynoteQuery && STATE.activeKeynoteQuery.trim()) {
        params.set('q', STATE.activeKeynoteQuery.trim());
      }
    } else if (STATE.activePostHash) {
      nextHash = STATE.activePostHash.startsWith('#') ? STATE.activePostHash : `#${STATE.activePostHash}`;
    }

    const qs = params.toString();
    const basePath = window.location.pathname || '/';
    const targetUrl = `${basePath}${qs ? `?${qs}` : ''}${nextHash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (targetUrl === currentUrl) return;

    try {
      if (mode === 'replace') {
        history.replaceState(null, '', targetUrl);
      } else {
        history.pushState(null, '', targetUrl);
      }
    } catch (e) {}
  }

  // ---------------------------------------------------------------------------
  // 1. HAPTIC AUDIO ENGINE (Curated Web Audio Synthesis, Zero Dependencies)
  // ---------------------------------------------------------------------------
  let audioCtx = null;
  let lastAudioTimestamp = 0;

  const HapticAudio = {
    canPlay() {
      return STATE.audioEnabled && !!(window.AudioContext || window.webkitAudioContext);
    },

    getContext() {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      return audioCtx;
    },

    throttle(intervalMs = 18) {
      const now = performance.now();
      if (now - lastAudioTimestamp < intervalMs) return true;
      lastAudioTimestamp = now;
      return false;
    },

    // 1. Snappy Ascending Micro-Chirp for EXPAND (Chapters, Problems, Theory)
    expand() {
      if (!this.canPlay() || this.throttle(18)) return;
      try {
        const ctx = this.getContext();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(540, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.038);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.038);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.04);
      } catch (e) {}
    },

    // 2. Snappy Descending Micro-Tuck for COLLAPSE (Chapters, Problems, Theory)
    collapse() {
      if (!this.canPlay() || this.throttle(18)) return;
      try {
        const ctx = this.getContext();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(780, now);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.038);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.038);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.04);
      } catch (e) {}
    },

    // 3. Sliding Panel Open Chime (Sidebar / Drawer)
    sidebarOpen() {
      if (!this.canPlay()) return;
      try {
        const ctx = this.getContext();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(760, now + 0.055);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.055);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.06);
      } catch (e) {}
    },

    // 4. Solid Mechanical Latch Click (Sidebar / Drawer Dismiss)
    sidebarClose() {
      if (!this.canPlay()) return;
      try {
        const ctx = this.getContext();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(680, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.045);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.045);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      } catch (e) {}
    },

    // 5. Tactile Mobile OS Segmented / Chip Tap
    tap() {
      if (!this.canPlay() || this.throttle(18)) return;
      try {
        const ctx = this.getContext();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(920, now);
        osc.frequency.exponentialRampToValueAtTime(560, now + 0.022);
        gain.gain.setValueAtTime(0.038, now);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.022);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.025);
      } catch (e) {}
    },

    // 6. Dual-Tone Celebration Chime (Code Copied)
    copySuccess() {
      if (!this.canPlay()) return;
      try {
        const ctx = this.getContext();
        const now = ctx.currentTime;
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(1046, now);
        gain1.gain.setValueAtTime(0.04, now);
        gain1.gain.exponentialRampToValueAtTime(0.0005, now + 0.05);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(now);
        osc1.stop(now + 0.05);

        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1318, now + 0.035);
        gain2.gain.setValueAtTime(0.045, now + 0.035);
        gain2.gain.exponentialRampToValueAtTime(0.0005, now + 0.09);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(now + 0.035);
        osc2.stop(now + 0.09);
      } catch (e) {}
    },

    // 7. Holographic Search Trigger
    searchOpen() {
      if (!this.canPlay()) return;
      try {
        const ctx = this.getContext();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1180, now);
        osc.frequency.exponentialRampToValueAtTime(1480, now + 0.04);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.045);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      } catch (e) {}
    },

    // 8. Cosmic Theme Cycle
    themeChange() {
      if (!this.canPlay()) return;
      try {
        const ctx = this.getContext();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.06);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.06);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.065);
      } catch (e) {}
    },

    // 9. Theater Workbench Launch
    theaterOpen() {
      if (!this.canPlay()) return;
      try {
        const ctx = this.getContext();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.07);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.07);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.075);
      } catch (e) {}
    }
  };

  // Backward-compatible wrapper
  function playCyberBeep(frequency = 880, type = 'sine', duration = 0.05) {
    if (frequency >= 800) {
      HapticAudio.expand();
    } else {
      HapticAudio.collapse();
    }
  }

  // ---------------------------------------------------------------------------
  // 2. THEME ENGINE (Liquid Glass, Fluent Mica, Holo 2050, Matrix Obsidian)
  // ---------------------------------------------------------------------------
  function initThemeEngine() {
    applyTheme(STATE.theme);

    document.querySelectorAll('.theme-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyTheme(btn.dataset.themeSet);
        HapticAudio.themeChange();
      });
    });

    // Keyboard shortcut 'T' to cycle themes
    document.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 't' || e.key === 'T') {
        const themes = ['liquid', 'mica', 'holo', 'matrix'];
        const nextIdx = (themes.indexOf(STATE.theme) + 1) % themes.length;
        applyTheme(themes[nextIdx]);
        HapticAudio.themeChange();
      }
    });

    const audioBtn = document.getElementById('audio-toggle-btn');
    if (audioBtn) {
      updateAudioBtn(audioBtn);
      audioBtn.addEventListener('click', () => {
        STATE.audioEnabled = !STATE.audioEnabled;
        localStorage.setItem('reinvent_audio_enabled', STATE.audioEnabled);
        updateAudioBtn(audioBtn);
        if (STATE.audioEnabled) HapticAudio.tap();
      });
    }
  }

  function updateAudioBtn(btn) {
    btn.innerText = STATE.audioEnabled ? '🔊' : '🔇';
    btn.title = STATE.audioEnabled ? 'Audio Feedback: ON (Click to Mute)' : 'Audio Feedback: MUTED (Click to Enable)';
    btn.classList.toggle('audio-muted', !STATE.audioEnabled);
    btn.setAttribute('aria-pressed', String(STATE.audioEnabled));
  }

  function applyTheme(themeName) {
    STATE.theme = themeName;
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('reinvent_theme', themeName);

    document.querySelectorAll('.theme-pill-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.themeSet === themeName);
    });
  }

  // ---------------------------------------------------------------------------
  // 3. AERO MICA DYNAMIC HALO ENGINE
  // ---------------------------------------------------------------------------
  function initHaloEngine() {
    const orb = document.getElementById('halo-orb');
    if (!orb) return;

    window.addEventListener('pointermove', e => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--my', `${e.clientY}px`);
    }, { passive: true });
  }

  // ---------------------------------------------------------------------------
  // 4. PRECISION NAVIGATION & COLLAPSIBLE EDITORIAL FEED (BROADCASTS + SESSIONS)
  // ---------------------------------------------------------------------------
  function setPostExpanded(postEl, open) {
    if (!postEl) return;
    if (postEl.classList.contains('keynote-card')) {
      if (open && window.reinventOpenKeynoteSpotlight) {
        window.reinventOpenKeynoteSpotlight(postEl);
      }
      return;
    }
    const isOpen = Boolean(open);
    postEl.classList.toggle('is-collapsed', !isOpen);

    const trigger = postEl.querySelector('.post-expand-trigger, .chapter-expand-trigger');
    if (trigger) {
      trigger.setAttribute('aria-expanded', String(isOpen));
    }
    const indicator = postEl.querySelector('.post-toggle-indicator, .chapter-toggle-btn');
    if (indicator) {
      indicator.textContent = isOpen ? 'Collapse' : 'Expand';
    }

    const panel = postEl.querySelector('.post-collapse-panel');
    if (panel && SUPPORTS_UNTIL_FOUND) {
      if (isOpen) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', 'until-found');
      }
    }

    if (isOpen) {
      triggerDiagramRenders(postEl);
    }
  }

  function navigateToTarget(targetEl) {
    if (!targetEl) return;

    // 0. Ensure active Workspace View & filters do not conceal the deep-linked target
    if (STATE.stageView !== 'all' && window.reinventSetStageView) {
      const inKeynotes = Boolean(targetEl.closest('#sec-keynotes'));
      const inBroadcasts = Boolean(targetEl.closest('#sec-announcements'));
      const inSessions = Boolean(targetEl.closest('#all-pattern-chapters'));
      if (
        (inKeynotes && STATE.stageView !== 'keynotes')
        || (inBroadcasts && STATE.stageView !== 'broadcasts')
        || (inSessions && STATE.stageView !== 'sessions')
      ) {
        window.reinventSetStageView('all', false, false);
      }
    }
    const yearScope = targetEl.closest('[data-year]');
    const targetYear = yearScope ? yearScope.dataset.year : null;
    if (targetYear && STATE.activeYear !== 'all' && STATE.activeYear !== targetYear && window.reinventSetYearFilter) {
      window.reinventSetYearFilter('all', false);
    }
    const levelScope = targetEl.closest('[data-level]');
    const targetLevel = levelScope ? levelScope.dataset.level : null;
    if (targetLevel && STATE.activeLevel !== 'all' && STATE.activeLevel !== targetLevel && window.reinventSetLevelFilter) {
      window.reinventSetLevelFilter('all', false);
    }
    const familyScope = targetEl.closest('[data-family]');
    const targetFam = familyScope ? familyScope.dataset.family : null;
    if (targetFam && STATE.activeFamily && STATE.activeFamily !== targetFam && window.reinventSetFamilyFilter) {
      window.reinventSetFamilyFilter('all', false, false);
    }
    const controlScope = targetEl.closest('[data-control-mode]');
    const targetCtrl = controlScope ? controlScope.dataset.controlMode : null;
    if (targetCtrl && STATE.activeControlMode && STATE.activeControlMode !== targetCtrl && window.reinventSetControlModeFilter) {
      window.reinventSetControlModeFilter('all', false);
    }

    STATE.isProgrammaticScroll = true;
    clearTimeout(STATE.programmaticScrollTimer);

    // 1. Open Keynote Overlay OR Expand target Broadcast/Session post (respecting Focus Mode)
    const targetPost = targetEl.closest('.broadcast-card, .pattern-chapter')
      || (targetEl.matches('.broadcast-card, .pattern-chapter') ? targetEl : null);
    if (targetPost && targetPost.classList.contains('keynote-card')) {
      if (window.reinventOpenKeynoteSpotlight) {
        window.reinventOpenKeynoteSpotlight(targetPost);
      }
      return;
    }

    const spotlightModal = document.getElementById('keynote-spotlight-modal');
    if (spotlightModal && spotlightModal.open && window.reinventCloseKeynoteSpotlight) {
      window.reinventCloseKeynoteSpotlight(true);
    }

    if (targetPost) {
      if (STATE.isFocusMode) {
        document.querySelectorAll('.broadcast-card:not(.keynote-card), .pattern-chapter').forEach(p => {
          if (p !== targetPost) setPostExpanded(p, false);
        });
      }
      setPostExpanded(targetPost, true);
    }

    if (targetEl.id) {
      STATE.activePostHash = `#${targetEl.id}`;
      syncRouteToURL('push');
    }

    // 2. If target is or lives inside a <details> (overview drawer or module card), open it!
    if (targetEl.tagName === 'DETAILS') {
      targetEl.open = true;
      triggerDiagramRenders(targetEl);
    } else {
      let ancestor = targetEl.parentElement;
      while (ancestor) {
        if (ancestor.tagName === 'DETAILS') {
          ancestor.open = true;
          triggerDiagramRenders(ancestor);
        }
        ancestor = ancestor.parentElement;
      }
    }

    // 3. Force synchronous layout reflow so coordinates are accurate before smooth scroll
    STATE.focalAnchor = null;
    void document.body.offsetHeight;

    // 4. Calculate exact absolute pixel position beneath the sticky HUD
    const headerEl = document.querySelector('.header-glass');
    const headerHeight = (headerEl ? headerEl.offsetHeight : 64) + 14;
    const rect = targetEl.getBoundingClientRect();
    const absoluteY = window.pageYOffset + rect.top - headerHeight;

    window.scrollTo({
      top: Math.max(0, absoluteY),
      behavior: 'smooth'
    });

    // 5. Visual flash glow on the target element
    targetEl.classList.remove('flash-focus');
    void targetEl.offsetWidth; // reflow
    targetEl.classList.add('flash-focus');
    setTimeout(() => targetEl.classList.remove('flash-focus'), 1800);

    STATE.programmaticScrollTimer = setTimeout(() => {
      STATE.isProgrammaticScroll = false;
    }, 950);
  }

  function ensureChapterExpanded(targetEl, shouldScroll = false) {
    if (!targetEl) return;
    if (shouldScroll) {
      navigateToTarget(targetEl);
      return;
    }
    const postEl = targetEl.closest('.broadcast-card, .pattern-chapter');
    if (postEl) {
      setPostExpanded(postEl, true);
    }
    if (targetEl.tagName === 'DETAILS') {
      targetEl.open = true;
      triggerDiagramRenders(targetEl);
    } else {
      const parentDetails = targetEl.closest('details');
      if (parentDetails) {
        parentDetails.open = true;
        triggerDiagramRenders(parentDetails);
      }
    }
  }

  function initCollapsibleChapters() {
    const expandAllBtn = document.getElementById('btn-expand-all');
    const collapseAllBtn = document.getElementById('btn-collapse-all');
    const focusModeBtn = document.getElementById('btn-focus-mode');
    const overviewDrawer = document.getElementById('sec-overview-drawer');
    const overviewToggleBtn = document.getElementById('overview-toggle-btn');
    const allPosts = Array.from(document.querySelectorAll('.broadcast-card:not(.keynote-card), .pattern-chapter'));

    function setActiveReadingBtn(btn) {
      [expandAllBtn, focusModeBtn, collapseAllBtn].forEach(b => {
        if (b) b.classList.remove('active');
      });
      if (btn) btn.classList.add('active');
    }

    // Initialize collapsed state consistently (enabling hidden="until-found" where supported)
    allPosts.forEach(p => setPostExpanded(p, !p.classList.contains('is-collapsed')));

    if (overviewDrawer) {
      overviewDrawer.addEventListener('toggle', () => {
        if (overviewToggleBtn) {
          overviewToggleBtn.setAttribute('aria-expanded', String(overviewDrawer.open));
        }
        if (overviewDrawer.open) {
          triggerDiagramRenders(overviewDrawer);
          if (HapticAudio && HapticAudio.expand) HapticAudio.expand();
        } else if (HapticAudio && HapticAudio.collapse) {
          HapticAudio.collapse();
        }
      });

      if (overviewToggleBtn) {
        overviewToggleBtn.addEventListener('click', () => {
          overviewDrawer.open = !overviewDrawer.open;
          if (overviewDrawer.open) {
            overviewDrawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        });
      }
    }

    // Sync state when browser Find-in-Page matches hidden="until-found" content
    if (SUPPORTS_UNTIL_FOUND) {
      document.addEventListener('beforematch', e => {
        const panel = e.target.closest('.post-collapse-panel');
        if (!panel) return;
        const postEl = panel.closest('.broadcast-card, .pattern-chapter');
        if (postEl) {
          setPostExpanded(postEl, true);
        }
      });
    }

    // Accessible click triggers for Broadcast & Session post headers (Keynotes open Top-Layer Overlay)
    document.querySelectorAll('.post-expand-trigger, .chapter-expand-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const postEl = trigger.closest('.broadcast-card, .pattern-chapter');
        if (!postEl) return;

        if (postEl.classList.contains('keynote-card')) {
          if (window.reinventOpenKeynoteSpotlight) {
            window.reinventOpenKeynoteSpotlight(postEl);
          }
          return;
        }

        const willOpen = postEl.classList.contains('is-collapsed');
        if (willOpen) {
          if (STATE.isFocusMode) {
            allPosts.forEach(p => {
              if (p !== postEl) setPostExpanded(p, false);
            });
          }
          setPostExpanded(postEl, true);
          if (postEl.id) {
            STATE.activePostHash = `#${postEl.id}`;
            syncRouteToURL('push');
          }
          HapticAudio.expand();
        } else {
          setPostExpanded(postEl, false);
          if (postEl.id && STATE.activePostHash === `#${postEl.id}`) {
            STATE.activePostHash = null;
            syncRouteToURL('push');
          }
          HapticAudio.collapse();
        }
      });
    });

    // Expand All Broadcasts, Sessions & Details
    if (expandAllBtn) {
      expandAllBtn.addEventListener('click', () => {
        STATE.isFocusMode = false;
        STATE.isBatchExpanding = true;
        setActiveReadingBtn(expandAllBtn);
        document.querySelectorAll('.pillar-stage-drawer').forEach(d => {
          d.open = true;
        });
        allPosts.forEach(p => setPostExpanded(p, true));
        document.querySelectorAll('.problem-card, .theory-details, .md-details').forEach(d => {
          d.open = true;
        });
        setTimeout(() => {
          STATE.isBatchExpanding = false;
          triggerDiagramRenders(document);
        }, 60);
        HapticAudio.expand();
      });
    }

    // Collapse All Broadcasts, Sessions & Details
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener('click', () => {
        STATE.isFocusMode = false;
        setActiveReadingBtn(collapseAllBtn);
        allPosts.forEach(p => setPostExpanded(p, false));
        document.querySelectorAll('.problem-card, .md-details').forEach(d => {
          d.open = false;
        });
        if (window.reinventCloseKeynoteSpotlight) {
          window.reinventCloseKeynoteSpotlight(true);
        }
        STATE.activePostHash = null;
        syncRouteToURL('replace');
        HapticAudio.collapse();
      });
    }

    // Focus Mode Toggle / Activate
    if (focusModeBtn) {
      focusModeBtn.addEventListener('click', () => {
        STATE.isFocusMode = true;
        setActiveReadingBtn(focusModeBtn);
        let foundOpen = false;
        allPosts.forEach(p => {
          if (!foundOpen && !p.classList.contains('is-collapsed')) {
            foundOpen = true;
          } else {
            setPostExpanded(p, false);
          }
        });
        if (!foundOpen && allPosts.length > 0) {
          setPostExpanded(allPosts[0], true);
        }
        HapticAudio.tap();
      });
    }

    // Main content: Problem & Theory card summary clicks for 100% audio consistency
    document.addEventListener('click', e => {
      const summary = e.target.closest('.problem-summary, .theory-summary, .md-summary');
      if (!summary) return;
      const details = summary.closest('details');
      if (!details || STATE.isBatchExpanding) return;

      // Note: At click time, details.open is the current state before native toggle.
      // If currently open, user is collapsing it. If closed, user is expanding it.
      if (details.open) {
        HapticAudio.collapse();
      } else {
        HapticAudio.expand();
      }
    });

    // Interactive step tabs, language tabs, reading mode buttons
    document.addEventListener('click', e => {
      const tab = e.target.closest('.tab-btn, .step-tab-btn, .code-tab-btn, .view-mode-btn');
      if (tab) {
        HapticAudio.tap();
      }
    });

    // Deep links & query routes resolve in initRouteSync() after Spotlight overlay & filters boot
  }

  // ---------------------------------------------------------------------------
  // 7. ACCESSIBLE COPY & VOICEOVER-SAFE LIVE STATUS ENGINE
  // ---------------------------------------------------------------------------
  function initCopySystem() {
    const payloadScript = document.getElementById('portal-copy-payloads');
    const liveStatus = document.getElementById('portal-live-status');
    let payloads = {};
    if (payloadScript) {
      try {
        payloads = JSON.parse(payloadScript.textContent || '{}');
      } catch (e) {
        payloads = {};
      }
    }

    const buttonTimers = new WeakMap();
    let toastTimer = null;
    let lastLiveMessage = '';

    function legacyCopy(text) {
      const previousFocus = document.activeElement;
      const field = Object.assign(document.createElement('textarea'), { value: text });
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
      document.body.append(field);
      field.select();
      try {
        return document.execCommand('copy');
      } finally {
        field.remove();
        if (previousFocus && typeof previousFocus.focus === 'function') {
          previousFocus.focus({ preventScroll: true });
        }
      }
    }

    function announceStatus(message) {
      if (!liveStatus) return;
      let uniqueMsg = message;
      if (uniqueMsg === lastLiveMessage) uniqueMsg += '\u00A0';
      lastLiveMessage = uniqueMsg;
      clearTimeout(toastTimer);
      liveStatus.textContent = uniqueMsg;
      liveStatus.classList.add('visible');
      toastTimer = setTimeout(() => {
        liveStatus.classList.remove('visible');
        liveStatus.textContent = '';
      }, 2400);
    }

    function reportCopyOutcome(button, ok, labelHint) {
      const tip = button.nextElementSibling && button.nextElementSibling.getAttribute('role') === 'status'
        ? button.nextElementSibling
        : null;
      clearTimeout(buttonTimers.get(button));
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      const shortMsg = ok ? 'Copied' : 'Copy failed';
      if (tip) tip.textContent = '';
      void button.offsetWidth;
      button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
      if (tip) {
        requestAnimationFrame(() => {
          tip.textContent = shortMsg;
        });
      }
      announceStatus(ok ? `${labelHint || 'Snippet'} copied to clipboard` : 'Copy failed — clipboard permission blocked');
      buttonTimers.set(button, setTimeout(() => {
        button.removeAttribute('data-copied');
        button.removeAttribute('data-failed');
        if (tip) tip.textContent = '';
      }, 2000));
    }

    async function performCopy(button, text, labelHint) {
      if (!text) return;
      let ok = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          ok = true;
        } else {
          ok = legacyCopy(text);
        }
      } catch (e) {
        ok = legacyCopy(text);
      }
      reportCopyOutcome(button, ok, labelHint);
      if (ok && HapticAudio && HapticAudio.copySuccess) {
        HapticAudio.copySuccess();
      }
    }

    document.addEventListener('click', e => {
      const payloadBtn = e.target.closest('[data-copy-payload]');
      if (payloadBtn) {
        const key = payloadBtn.getAttribute('data-copy-payload');
        const text = payloads[key];
        const hint = payloadBtn.textContent.replace(/^Copy\s+/i, '').trim() || 'Content';
        const popId = payloadBtn.getAttribute('data-share-close');
        const feedbackBtn = (popId && document.getElementById(`${popId}-trig`)) || payloadBtn;
        performCopy(feedbackBtn, text, hint);
        return;
      }
      const codeBtn = e.target.closest('.copy-btn:not(.preview-code-btn)');
      if (codeBtn) {
        const box = codeBtn.closest('.dna-skeleton-box');
        const codeEl = box ? box.querySelector('pre code') : null;
        if (codeEl) {
          performCopy(codeBtn, codeEl.innerText.trim(), 'Code snippet');
        }
      }
    });

    window.reinventCopyText = performCopy;
    window.reinventAnnounceStatus = announceStatus;
  }

  // ---------------------------------------------------------------------------
  // 8. TEMPORAL YEAR SWITCHER, DENSITY MODE & SIDEBAR/FAMILY FILTERS
  // ---------------------------------------------------------------------------
  function attachToolbarKeyboard(bar) {
    if (!bar || 'focusGroup' in HTMLElement.prototype) return;
    const items = Array.from(bar.querySelectorAll('button'));
    if (!items.length) return;
    items.forEach((b, i) => {
      b.tabIndex = i === 0 ? 0 : -1;
    });
    bar.addEventListener('focusin', ({ target }) => {
      if (items.includes(target)) {
        items.forEach(b => {
          b.tabIndex = b === target ? 0 : -1;
        });
      }
    });
    bar.addEventListener('keydown', e => {
      const idx = items.indexOf(document.activeElement);
      if (idx === -1) return;
      const rtl = getComputedStyle(bar).direction === 'rtl';
      const step = e.key === 'ArrowRight' ? (rtl ? -1 : 1)
        : e.key === 'ArrowLeft' ? (rtl ? 1 : -1)
        : null;
      let next = null;
      if (step !== null) {
        next = (idx + step + items.length) % items.length;
      } else if (e.key === 'Home') {
        next = 0;
      } else if (e.key === 'End') {
        next = items.length - 1;
      }
      if (next !== null) {
        e.preventDefault();
        items[next].focus();
      }
    });
  }

  function initYearAndDensityControls() {
    const yearBar = document.getElementById('year-filter-bar');
    const levelBar = document.getElementById('level-filter-bar');
    const densityBar = document.getElementById('density-mode-bar');
    const yearBtns = Array.from(document.querySelectorAll('.year-pill-btn'));
    const levelBtns = Array.from(document.querySelectorAll('.level-pill-btn'));
    const densityBtns = Array.from(document.querySelectorAll('.density-pill-btn'));

    attachToolbarKeyboard(yearBar);
    attachToolbarKeyboard(levelBar);
    attachToolbarKeyboard(densityBar);

    function applyDensity(mode, playSound = false) {
      const valid = mode === 'skim' ? 'skim' : 'architect';
      STATE.density = valid;
      document.body.setAttribute('data-density', valid);
      localStorage.setItem('reinvent_density', valid);
      densityBtns.forEach(btn => {
        btn.setAttribute('aria-pressed', btn.dataset.densityTarget === valid ? 'true' : 'false');
      });
      if (playSound && HapticAudio && HapticAudio.tap) HapticAudio.tap();
    }

    function applyYearSelection(yearVal, playSound = false) {
      const exists = yearVal === 'all' || yearBtns.some(b => b.dataset.yearTarget === yearVal);
      const cleanYear = exists ? yearVal : 'all';
      STATE.activeYear = cleanYear;
      localStorage.setItem('reinvent_active_year', cleanYear);
      yearBtns.forEach(btn => {
        btn.setAttribute('aria-pressed', btn.dataset.yearTarget === cleanYear ? 'true' : 'false');
      });
      if (window.reinventApplyFilters) window.reinventApplyFilters();
      syncRouteToURL('replace');
      if (playSound && HapticAudio && HapticAudio.tap) HapticAudio.tap();
    }

    function applyLevelSelection(levelVal, playSound = false) {
      const exists = levelVal === 'all' || levelBtns.some(b => b.dataset.levelTarget === levelVal);
      const cleanLevel = exists ? levelVal : 'all';
      STATE.activeLevel = cleanLevel;
      localStorage.setItem('reinvent_active_level', cleanLevel);
      levelBtns.forEach(btn => {
        btn.setAttribute('aria-pressed', btn.dataset.levelTarget === cleanLevel ? 'true' : 'false');
      });
      if (
        cleanLevel !== 'all'
        && ((cleanLevel !== 'L000' && STATE.stageView === 'keynotes')
          || (cleanLevel === 'L000' && (STATE.stageView === 'broadcasts' || STATE.stageView === 'sessions')))
        && window.reinventSetStageView
      ) {
        window.reinventSetStageView('all', false, false);
      }
      if (window.reinventApplyFilters) window.reinventApplyFilters();
      syncRouteToURL('replace');
      if (playSound && HapticAudio && HapticAudio.tap) HapticAudio.tap();
    }

    window.reinventSetYearFilter = applyYearSelection;
    window.reinventSetLevelFilter = applyLevelSelection;

    yearBtns.forEach(btn => {
      btn.addEventListener('click', () => applyYearSelection(btn.dataset.yearTarget, true));
    });
    levelBtns.forEach(btn => {
      btn.addEventListener('click', () => applyLevelSelection(btn.dataset.levelTarget, true));
    });
    densityBtns.forEach(btn => {
      btn.addEventListener('click', () => applyDensity(btn.dataset.densityTarget, true));
    });

    applyDensity(STATE.density, false);
    applyYearSelection(STATE.activeYear, false);
    applyLevelSelection(STATE.activeLevel, false);
  }

  function initFeedFilters() {
    const familySelect = document.getElementById('hero-family-select');
    const familyChips = Array.from(document.querySelectorAll('.family-chip'));
    const radarCards = Array.from(document.querySelectorAll('.family-radar-card'));
    const levelRows = Array.from(document.querySelectorAll('tr[data-level-row]'));
    const keynoteCards = Array.from(document.querySelectorAll('.keynote-card'));
    const dispatches = Array.from(document.querySelectorAll('.broadcast-card:not(.keynote-card)'));
    const chapters = Array.from(document.querySelectorAll('.pattern-chapter'));
    const heroResetBtn = document.getElementById('hero-reset-filters-btn');
    const overviewSlicePill = document.getElementById('overview-active-slice-pill');
    const familiesDomainStatus = document.getElementById('families-domain-status');

    function levelMatches(cardLevel, filterLevel) {
      if (!filterLevel || filterLevel === 'all') return true;
      return Boolean(cardLevel && cardLevel.toUpperCase().startsWith(filterLevel.toUpperCase()));
    }

    function applyFilters() {
      const activeYear = STATE.activeYear || 'all';
      const activeLevel = STATE.activeLevel || 'all';
      const activeFam = STATE.activeFamily;
      const activeCtrl = STATE.activeControlMode;

      let visibleKeynotes = 0;
      let visibleDispatches = 0;
      let visibleSessions = 0;
      let visibleDiagrams = document.getElementById('mermaid-diagram-master-flowchart') ? 1 : 0;
      const visibleYears = new Set();
      const famKeynoteCounts = {};
      const famBriefCounts = {};
      const famSessionCounts = {};
      const levelKeynoteCounts = {};
      const levelBriefCounts = {};
      const levelSessionCounts = {};

      keynoteCards.forEach(card => {
        const y = card.dataset.year || '';
        const lvl = card.dataset.level || '';
        const fam = card.dataset.family || '';
        const ctrl = card.dataset.controlMode || '';
        const matchYear = activeYear === 'all' || y === activeYear;
        const matchLevel = levelMatches(lvl, activeLevel);
        const matchFam = !activeFam || fam === activeFam;
        const matchCtrl = !activeCtrl || ctrl === activeCtrl;
        if (matchYear && matchLevel && matchCtrl && fam) {
          famKeynoteCounts[fam] = (famKeynoteCounts[fam] || 0) + 1;
        }
        if (matchYear && matchFam && matchCtrl && lvl) {
          levelKeynoteCounts[lvl] = (levelKeynoteCounts[lvl] || 0) + 1;
        }
        const show = matchYear && matchLevel && matchFam && matchCtrl;
        card.style.display = show ? '' : 'none';
        if (show) {
          visibleKeynotes += 1;
          if (y) visibleYears.add(y);
        }
      });

      dispatches.forEach(card => {
        const y = card.dataset.year || '';
        const lvl = card.dataset.level || '';
        const fam = card.dataset.family || '';
        const ctrl = card.dataset.controlMode || '';
        const matchYear = activeYear === 'all' || y === activeYear;
        const matchLevel = levelMatches(lvl, activeLevel);
        const matchFam = !activeFam || fam === activeFam;
        const matchCtrl = !activeCtrl || ctrl === activeCtrl;
        if (matchYear && matchLevel && matchCtrl && fam) {
          famBriefCounts[fam] = (famBriefCounts[fam] || 0) + 1;
        }
        if (matchYear && matchFam && matchCtrl && lvl) {
          levelBriefCounts[lvl] = (levelBriefCounts[lvl] || 0) + 1;
        }
        const show = matchYear && matchLevel && matchFam && matchCtrl;
        card.style.display = show ? '' : 'none';
        if (show) {
          visibleDispatches += 1;
          if (y) visibleYears.add(y);
        }
      });

      chapters.forEach(ch => {
        const y = ch.dataset.year || '';
        const lvl = ch.dataset.level || '';
        const fam = ch.dataset.family || '';
        const ctrl = ch.dataset.controlMode || '';
        const matchYear = activeYear === 'all' || y === activeYear;
        const matchLevel = levelMatches(lvl, activeLevel);
        const matchFam = !activeFam || fam === activeFam;
        const matchCtrl = !activeCtrl || ctrl === activeCtrl;
        if (matchYear && matchLevel && matchCtrl && fam) {
          famSessionCounts[fam] = (famSessionCounts[fam] || 0) + 1;
        }
        if (matchYear && matchFam && matchCtrl && lvl) {
          levelSessionCounts[lvl] = (levelSessionCounts[lvl] || 0) + 1;
        }
        const show = matchYear && matchLevel && matchFam && matchCtrl;
        ch.style.display = show ? '' : 'none';
        if (show) {
          visibleSessions += 1;
          if (y) visibleYears.add(y);
          visibleDiagrams += ch.querySelectorAll('.mermaid').length;
        }
      });

      const hasActiveFilter = activeYear !== 'all' || activeLevel !== 'all' || Boolean(activeFam) || Boolean(activeCtrl);
      const secKeynotes = document.getElementById('sec-keynotes');
      const secAnnouncements = document.getElementById('sec-announcements');
      const secSessions = document.getElementById('all-pattern-chapters');
      if (secKeynotes) secKeynotes.classList.toggle('is-filter-empty', hasActiveFilter && visibleKeynotes === 0 && STATE.stageView === 'all');
      if (secAnnouncements) secAnnouncements.classList.toggle('is-filter-empty', hasActiveFilter && visibleDispatches === 0 && STATE.stageView === 'all');
      if (secSessions) secSessions.classList.toggle('is-filter-empty', hasActiveFilter && visibleSessions === 0 && STATE.stageView === 'all');

      document.querySelectorAll('[data-family-count]').forEach(el => {
        const fam = el.getAttribute('data-family-count');
        el.innerText = String(famSessionCounts[fam] || 0);
      });
      document.querySelectorAll('[data-family-radar-count]').forEach(el => {
        const fam = el.getAttribute('data-family-radar-count');
        el.innerText = formatTriCounts(famKeynoteCounts[fam] || 0, famBriefCounts[fam] || 0, famSessionCounts[fam] || 0);
      });
      radarCards.forEach(card => {
        const fam = card.dataset.familyCard || '';
        const total = (famKeynoteCounts[fam] || 0) + (famBriefCounts[fam] || 0) + (famSessionCounts[fam] || 0);
        card.classList.toggle('is-empty-domain', total === 0);
        card.setAttribute('aria-pressed', activeFam === fam ? 'true' : 'false');
      });

      levelRows.forEach(row => {
        const lvl = row.dataset.levelRow || '';
        const kc = levelKeynoteCounts[lvl] || 0;
        const bc = levelBriefCounts[lvl] || 0;
        const sc = levelSessionCounts[lvl] || 0;
        const badge = row.querySelector(`[data-level-match-count="${lvl}"]`);
        if (badge) {
          badge.innerText = formatTriCounts(kc, bc, sc);
        }
        row.classList.toggle('is-empty-level', kc + bc + sc === 0);
        row.classList.toggle('is-active-level', activeLevel === lvl);
        row.setAttribute('aria-pressed', activeLevel === lvl ? 'true' : 'false');
      });

      const hudAll = document.getElementById('hud-all-count');
      const hudKeynotes = document.getElementById('hud-keynotes-count');
      const hudLaunches = document.getElementById('hud-broadcasts-count');
      const hudSessions = document.getElementById('hud-sessions-count');
      const knTag = document.getElementById('keynotes-count-tag');
      const brTag = document.getElementById('broadcasts-count-tag');
      const ssTag = document.getElementById('sessions-count-tag');
      const mastheadPill = document.getElementById('masthead-summary-pill');

      const totalVisible = visibleKeynotes + visibleDispatches + visibleSessions;
      if (hudAll) hudAll.innerText = String(totalVisible);
      if (hudKeynotes) hudKeynotes.innerText = String(visibleKeynotes);
      if (hudLaunches) hudLaunches.innerText = String(visibleDispatches);
      if (hudSessions) hudSessions.innerText = String(visibleSessions);
      if (knTag) knTag.innerText = `${visibleKeynotes} ${visibleKeynotes === 1 ? 'Keynote' : 'Keynotes'} · Interactive Launches`;
      if (brTag) brTag.innerText = `${visibleDispatches} ${visibleDispatches === 1 ? 'Broadcast' : 'Broadcasts'} · Click Title to Expand`;
      if (ssTag) ssTag.innerText = `${visibleSessions} ${visibleSessions === 1 ? 'Workbench' : 'Workbenches'} · Deep-Dive Proof`;
      if (mastheadPill) {
        const yrCount = visibleYears.size || (activeYear === 'all' ? 0 : 1);
        mastheadPill.innerText = `${yrCount} ${yrCount === 1 ? 'Year' : 'Years'} · ${formatTriCounts(visibleKeynotes, visibleDispatches, visibleSessions)} · ${visibleDiagrams} Diagrams`;
      }

      if (heroResetBtn) {
        heroResetBtn.hidden = !hasActiveFilter;
      }

      if (overviewSlicePill) {
        const yrLabel = activeYear === 'all' ? 'All Years' : activeYear;
        const lvlLabel = activeLevel === 'all' ? 'All Levels' : (activeLevel === 'L000' ? 'Keynotes' : activeLevel);
        const parts = [yrLabel, lvlLabel];
        if (activeFam) parts.push(activeFam);
        if (activeCtrl) parts.push(activeCtrl);
        parts.push(formatTriCounts(visibleKeynotes, visibleDispatches, visibleSessions));
        overviewSlicePill.innerText = parts.join(' · ');
      }

      if (familiesDomainStatus) {
        if (!hasActiveFilter) {
          familiesDomainStatus.innerText = 'Domain Matrix · Live Filtered Counts';
        } else if (activeFam) {
          familiesDomainStatus.innerText = `${activeFam} Active · ${formatTriCounts(visibleKeynotes, visibleDispatches, visibleSessions)}`;
        } else {
          const scope = [activeYear === 'all' ? 'All Years' : activeYear, activeLevel === 'all' ? 'All Levels' : activeLevel];
          if (activeCtrl) scope.push(activeCtrl);
          familiesDomainStatus.innerText = `Slice: ${scope.join(' · ')}`;
        }
      }

      if (typeof window.reinventSyncOverviewUI === 'function') {
        window.reinventSyncOverviewUI({
          activeYear,
          activeLevel,
          activeFam,
          activeCtrl,
          hasActiveFilter,
          visibleKeynotes,
          visibleSessions,
          visibleLaunches: visibleDispatches
        });
      }
    }

    function syncFamilyWidgets(nextFam) {
      if (familySelect) {
        familySelect.value = nextFam || 'all';
      }
      familyChips.forEach(c => {
        const target = c.dataset.familyTarget || 'all';
        const pressed = nextFam ? target === nextFam : target === 'all';
        c.classList.toggle('active', pressed);
        c.setAttribute('aria-pressed', pressed ? 'true' : 'false');
      });
    }

    function setFamilyFilter(fam, playSound = true, toggleIfSame = true) {
      const normalized = (!fam || fam === 'all') ? null : fam;
      const nextFam = (toggleIfSame && normalized && STATE.activeFamily === normalized) ? null : normalized;
      STATE.activeFamily = nextFam;
      syncFamilyWidgets(nextFam);
      applyFilters();
      syncRouteToURL('replace');
      if (playSound && HapticAudio && HapticAudio.tap) HapticAudio.tap();
    }

    function setControlModeFilter(ctrl, playSound = true) {
      STATE.activeControlMode = (!ctrl || ctrl === 'all') ? null : ctrl;
      applyFilters();
      syncRouteToURL('replace');
      if (playSound && HapticAudio && HapticAudio.tap) HapticAudio.tap();
    }

    function resetAllFilters(playSound = true) {
      STATE.activeYear = 'all';
      STATE.activeLevel = 'all';
      STATE.activeFamily = null;
      STATE.activeControlMode = null;
      localStorage.setItem('reinvent_active_year', 'all');
      localStorage.setItem('reinvent_active_level', 'all');
      document.querySelectorAll('.year-pill-btn').forEach(btn => {
        btn.setAttribute('aria-pressed', btn.dataset.yearTarget === 'all' ? 'true' : 'false');
      });
      document.querySelectorAll('.level-pill-btn').forEach(btn => {
        btn.setAttribute('aria-pressed', btn.dataset.levelTarget === 'all' ? 'true' : 'false');
      });
      syncFamilyWidgets(null);
      applyFilters();
      syncRouteToURL('replace');
      if (playSound && HapticAudio && HapticAudio.tap) HapticAudio.tap();
    }

    window.reinventApplyFilters = applyFilters;
    window.reinventSetFamilyFilter = setFamilyFilter;
    window.reinventSetControlModeFilter = setControlModeFilter;
    window.reinventResetFilters = resetAllFilters;

    if (heroResetBtn) {
      heroResetBtn.addEventListener('click', () => resetAllFilters(true));
    }

    if (familySelect) {
      familySelect.addEventListener('change', () => {
        setFamilyFilter(familySelect.value || 'all', true, false);
      });
    }

    familyChips.forEach(chip => {
      chip.addEventListener('click', () => setFamilyFilter(chip.dataset.familyTarget, true, true));
    });

    radarCards.forEach(card => {
      card.addEventListener('click', () => {
        setFamilyFilter(card.dataset.familyCard, true, true);
      });
    });

    levelRows.forEach(row => {
      const toggleLevelRow = () => {
        const targetLvl = row.dataset.levelRow || 'all';
        const nextLvl = STATE.activeLevel === targetLvl ? 'all' : targetLvl;
        if (window.reinventSetLevelFilter) {
          window.reinventSetLevelFilter(nextLvl, true);
        }
      };
      row.addEventListener('click', toggleLevelRow);
      row.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleLevelRow();
        }
      });
    });

    // Universal precision navigation for in-page anchors across the entire portal
    document.addEventListener('click', e => {
      const link = e.target.closest('a[href^="#"]');
      if (!link || link.hasAttribute('data-stage-target')) return;
      const href = link.getAttribute('href');
      if (href && href !== '#' && href.length > 1) {
        const targetEl = document.querySelector(href);
        if (targetEl) {
          e.preventDefault();
          navigateToTarget(targetEl);
          HapticAudio.tap();
        }
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 8. GLOBAL CMD+K FUZZY SEARCH MODAL
  // ---------------------------------------------------------------------------
  async function loadManifest() {
    if (STATE.manifest) return STATE.manifest;
    try {
      const res = await fetch('./catalog/manifest.json');
      if (res.ok) {
        STATE.manifest = await res.json();
      }
    } catch (e) {
      console.warn('Unable to load manifest.json:', e);
    }
    return STATE.manifest;
  }

  function initSearchModal() {
    const triggerBtn = document.getElementById('hud-search-trigger');
    const backdrop = document.getElementById('search-modal-backdrop');
    const input = document.getElementById('search-dialog-input');
    const resultsContainer = document.getElementById('search-dialog-results');
    if (!triggerBtn || !backdrop || !input || !resultsContainer) return;

    loadManifest();

    function openSearch() {
      backdrop.classList.add('show');
      input.value = '';
      resultsContainer.innerHTML = '<div style="padding:16px;color:var(--text-dim);font-size:0.85rem;text-align:center;">Type to search keynotes, broadcasts, sessions, services &amp; AI rules...</div>';
      input.focus();
      STATE.searchActiveIndex = -1;
      HapticAudio.searchOpen();
    }

    function closeSearch() {
      if (backdrop.classList.contains('show')) {
        backdrop.classList.remove('show');
        HapticAudio.collapse();
      }
    }

    triggerBtn.addEventListener('click', openSearch);
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) closeSearch();
    });

    document.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        if (backdrop.classList.contains('show')) closeSearch();
        else openSearch();
      } else if (e.key === 'Escape' && backdrop.classList.contains('show')) {
        closeSearch();
      }
    });

    input.addEventListener('input', async () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        resultsContainer.innerHTML = '<div style="padding:16px;color:var(--text-dim);font-size:0.85rem;text-align:center;">Type to search launch broadcasts, sessions, tracks &amp; services...</div>';
        STATE.searchResults = [];
        return;
      }

      const manifest = await loadManifest();
      if (!manifest) return;

      const keynotes = manifest.keynotes || [];
      const announcements = manifest.announcements || [];
      const chapters = manifest.sessions || manifest.patterns || [];
      const topics = manifest.topics || manifest.problems || [];

      const matchedKeynotes = keynotes.filter(k =>
        (k.title && k.title.toLowerCase().includes(q)) ||
        (k.impact && k.impact.toLowerCase().includes(q)) ||
        (k.family && k.family.toLowerCase().includes(q)) ||
        (k.services && k.services.toLowerCase().includes(q)) ||
        (k.launches_search && k.launches_search.toLowerCase().includes(q)) ||
        (k.speakers && k.speakers.some(sp => sp.toLowerCase().includes(q))) ||
        (k.year && String(k.year).toLowerCase().includes(q))
      ).slice(0, 3);

      const matchedAnnouncements = announcements.filter(a =>
        (a.title && a.title.toLowerCase().includes(q)) ||
        (a.impact && a.impact.toLowerCase().includes(q)) ||
        (a.family && a.family.toLowerCase().includes(q)) ||
        (a.control_mode && a.control_mode.toLowerCase().includes(q)) ||
        (a.year && String(a.year).toLowerCase().includes(q))
      ).slice(0, 4);

      const matchedChapters = chapters.filter(c =>
        (c.name && c.name.toLowerCase().includes(q)) ||
        (c.slug && c.slug.toLowerCase().includes(q)) ||
        (c.family && c.family.toLowerCase().includes(q)) ||
        (c.control_mode && c.control_mode.toLowerCase().includes(q)) ||
        (c.year && String(c.year).toLowerCase().includes(q)) ||
        (c.level && c.level.toLowerCase().includes(q))
      ).slice(0, 6);

      const matchedTopics = topics.filter(t =>
        (t.title && t.title.toLowerCase().includes(q)) ||
        (t.session && t.session.toLowerCase().includes(q)) ||
        (t.pattern && t.pattern.toLowerCase().includes(q)) ||
        (t.services && t.services.toLowerCase().includes(q)) ||
        (t.level && t.level.toLowerCase().includes(q))
      ).slice(0, 10);

      STATE.searchResults = [];
      let html = '';

      if (matchedKeynotes.length > 0) {
        html += '<div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent-cyan);padding:4px 8px;text-transform:uppercase;">Keynote Spotlights</div>';
        matchedKeynotes.forEach(k => {
          STATE.searchResults.push({ type: 'keynote', target: `#${k.id}` });
          const spLine = (k.speakers && k.speakers.length) ? ` · ${k.speakers[0]}` : '';
          html += `
            <a href="#${k.id}" class="search-result-item" data-index="${STATE.searchResults.length - 1}">
              <span class="item-title">🎙️ ${escapeHtml(k.title)}</span>
              <span class="item-meta">${escapeHtml(k.year || '2026')}${escapeHtml(spLine)} · ${escapeHtml(k.family || '')}</span>
            </a>
          `;
        });
      }

      if (matchedAnnouncements.length > 0) {
        html += '<div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent-amber);padding:4px 8px;text-transform:uppercase;">Launch Broadcasts</div>';
        matchedAnnouncements.forEach(a => {
          STATE.searchResults.push({ type: 'announcement', target: `#${a.id}` });
          html += `
            <a href="#${a.id}" class="search-result-item" data-index="${STATE.searchResults.length - 1}">
              <span class="item-title">📣 ${escapeHtml(a.title)}</span>
              <span class="item-meta">${escapeHtml(a.year || '2026')} · ${escapeHtml(a.family || '')}</span>
            </a>
          `;
        });
      }

      if (matchedChapters.length > 0) {
        html += '<div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent-cyan);padding:6px 8px 4px;text-transform:uppercase;">Session Workbenches</div>';
        matchedChapters.forEach(c => {
          STATE.searchResults.push({ type: 'chapter', target: `#${c.id}` });
          const count = typeof c.topic_count === 'number' ? c.topic_count : (c.problem_count || 0);
          html += `
            <a href="#${c.id}" class="search-result-item" data-index="${STATE.searchResults.length - 1}">
              <span class="item-title">📂 ${escapeHtml(c.name)}</span>
              <span class="item-meta">${escapeHtml(c.family || 'Architecture')} · ${count} Modules</span>
            </a>
          `;
        });
      }

      if (matchedTopics.length > 0) {
        html += '<div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent-violet);padding:8px 8px 4px;text-transform:uppercase;">Deep Dives &amp; Contracts</div>';
        matchedTopics.forEach(t => {
          STATE.searchResults.push({ type: 'topic', target: `#${t.id}` });
          const parentName = t.session || t.pattern || '';
          const rawBadge = t.level || t.difficulty || 'L300';
          const metaBadge = rawBadge === 'L000' ? 'Keynote (No Level)' : rawBadge;
          html += `
            <a href="#${t.id}" class="search-result-item" data-index="${STATE.searchResults.length - 1}">
              <span class="item-title">⚡ ${escapeHtml(t.title)}</span>
              <span class="item-meta">${escapeHtml(parentName.split(' - ')[1] || parentName)} · ${escapeHtml(metaBadge)}</span>
            </a>
          `;
        });
      }

      if (!html) {
        html = '<div style="padding:20px;color:var(--text-dim);font-size:0.88rem;text-align:center;">No matching launches, sessions, or modules found.</div>';
      }

      resultsContainer.innerHTML = html;
      STATE.searchActiveIndex = -1;
    });

    input.addEventListener('keydown', e => {
      const items = resultsContainer.querySelectorAll('.search-result-item');
      if (!items.length) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        STATE.searchActiveIndex = (STATE.searchActiveIndex + 1) % items.length;
        updateActiveSearchResult(items);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        STATE.searchActiveIndex = (STATE.searchActiveIndex - 1 + items.length) % items.length;
        updateActiveSearchResult(items);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (STATE.searchActiveIndex >= 0 && items[STATE.searchActiveIndex]) {
          items[STATE.searchActiveIndex].click();
        }
      }
    });

    resultsContainer.addEventListener('click', e => {
      const item = e.target.closest('.search-result-item');
      if (item) {
        e.preventDefault();
        closeSearch();
        const href = item.getAttribute('href');
        const targetEl = document.querySelector(href);
        if (targetEl) {
          navigateToTarget(targetEl);
          HapticAudio.tap();
        }
      }
    });
  }

  function updateActiveSearchResult(items) {
    items.forEach((item, idx) => {
      item.classList.toggle('selected', idx === STATE.searchActiveIndex);
      if (idx === STATE.searchActiveIndex) {
        item.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ---------------------------------------------------------------------------
  // 9. DATA-DRIVEN ARCHITECTURE & SESSION EXPLORER
  // ---------------------------------------------------------------------------
  function initSiftSimulator() {
    const inputYear = document.getElementById('sift-input-year');
    const inputFamily = document.getElementById('sift-input-type');
    const inputControl = document.getElementById('sift-target-goal');
    const inputLevel = document.getElementById('sift-constraint-n');
    const sliceBadge = document.getElementById('sift-slice-badge');
    const siftResetBtn = document.getElementById('sift-reset-btn');
    const patternName = document.getElementById('sift-matched-name');
    const familyPill = document.getElementById('sift-family-pill');
    const mantraText = document.getElementById('sift-mantra-text');
    const matchListEl = document.getElementById('sift-match-list');
    const metricsRow = document.getElementById('sift-metrics-row');
    const actionLink = document.getElementById('sift-action-link');
    const dataScript = document.getElementById('portal-explorer-data');
    const synthesisTitle = document.getElementById('overview-synthesis-title');
    const synthesisCaption = document.getElementById('overview-synthesis-caption');
    const heroMermaid = document.getElementById('mermaid-diagram-master-flowchart');
    const overviewDrawer = document.getElementById('sec-overview-drawer');

    if (!inputFamily || !inputControl || !inputLevel || !patternName) return;

    let records = [];
    if (dataScript) {
      try {
        records = JSON.parse(dataScript.textContent || '[]');
      } catch (e) {
        records = [];
      }
    }

    if (heroMermaid && !heroMermaid.dataset.lastMermaidCode) {
      heroMermaid.dataset.lastMermaidCode = (heroMermaid.textContent || '').trim();
    }

    function shortMermaidLabel(text, maxLen = 28) {
      const cleaned = String(text || '')
        .replace(/["<>{};]+/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (cleaned.length <= maxLen) return cleaned;
      return cleaned.slice(0, maxLen - 1).trimEnd() + '…';
    }

    function syncSelectValue(selectEl, targetVal) {
      if (!selectEl) return;
      const desired = targetVal || 'all';
      const hasOption = Array.from(selectEl.options).some(o => o.value === desired);
      selectEl.value = hasOption ? desired : 'all';
    }

    function buildDynamicSynthesisMermaid(matches, filterCtx) {
      const keynoteMatches = matches.filter(r => r.format === 'keynote' || r.kind === 'Keynote');
      const briefMatches = matches.filter(r => r.kind === 'Launch Broadcast');
      const sessionMatches = matches.filter(r => r.kind === 'Session Deep Dive');

      if (!filterCtx.hasActiveFilter && matches.length > 0 && heroMermaid && heroMermaid.dataset.ssrMermaidCode) {
        return heroMermaid.dataset.ssrMermaidCode;
      }

      if (matches.length === 0) {
        return [
          'flowchart LR',
          '    EMPTY["🔍 No Matching Talks in Active Slice<br/>(Adjust Year · Family · Level · Governance)"]',
          '    HINT(["↺ Click Reset All to Restore Full Portfolio"])',
          '    EMPTY --> HINT'
        ].join('\n');
      }

      const rootHead = filterCtx.hasActiveFilter ? '🔍 Filtered Slice' : '🎯 Curated Portfolio';
      const kc = keynoteMatches.length;
      const bc = briefMatches.length;
      const sc = sessionMatches.length;
      const summary = formatTriCounts(kc, bc, sc);

      const lines = [
        'flowchart LR',
        `    ROOT["${rootHead}<br/>(${summary})"]`
      ];

      keynoteMatches.slice(0, 3).forEach((kn, idx) => {
        const spk = (kn.speakers && kn.speakers[0]) ? kn.speakers[0].replace('Dr. ', '') : (kn.shortTitle || kn.title);
        const metricLine = shortMermaidLabel(kn.headlineMetric || kn.family, 28);
        lines.push(`    K${idx}["🎙️ ${shortMermaidLabel(spk, 24)}<br/>${metricLine}"]`);
        lines.push(`    ROOT --> K${idx}`);
      });

      const primary = (sc > 0 ? sessionMatches : briefMatches).slice(0, 5);
      primary.forEach((rec, idx) => {
        const titleLine = shortMermaidLabel(rec.shortTitle || rec.title, 28);
        const ctrlLine = shortMermaidLabel(rec.controlMode || 'Governance Pattern', 26);
        const lvl = rec.levelCompact || (rec.level === 'L000' ? 'Keynote' : rec.level || 'L300');
        const famLabel = shortMermaidLabel(rec.family || 'Cloud Architecture', 22);
        const metricLine = shortMermaidLabel(rec.headlineMetric || (rec.metrics && rec.metrics[0]) || rec.services || rec.year, 28);
        lines.push(`    S${idx}["${famLabel} (${lvl})<br/>${titleLine}"]`);
        lines.push(`    P${idx}(["${ctrlLine}<br/>${metricLine}"])`);
        lines.push(`    ROOT --> S${idx} --> P${idx}`);
      });

      return lines.join('\n');
    }

    if (heroMermaid && !heroMermaid.dataset.ssrMermaidCode) {
      heroMermaid.dataset.ssrMermaidCode = (heroMermaid.textContent || '').trim();
    }

    function renderOverviewFromState(meta) {
      const yearVal = (meta && meta.activeYear) || STATE.activeYear || 'all';
      const levelVal = (meta && meta.activeLevel) || STATE.activeLevel || 'all';
      const familyVal = (meta && 'activeFam' in meta ? meta.activeFam : STATE.activeFamily) || 'all';
      const controlVal = (meta && 'activeCtrl' in meta ? meta.activeCtrl : STATE.activeControlMode) || 'all';
      const hasActiveFilter = yearVal !== 'all' || levelVal !== 'all' || familyVal !== 'all' || controlVal !== 'all';

      syncSelectValue(inputYear, yearVal);
      syncSelectValue(inputFamily, familyVal);
      syncSelectValue(inputControl, controlVal);
      syncSelectValue(inputLevel, levelVal);

      if (siftResetBtn) {
        siftResetBtn.disabled = !hasActiveFilter;
      }

      const matches = records.filter(r => {
        const yrOk = yearVal === 'all' || r.year === yearVal;
        const famOk = familyVal === 'all' || r.family === familyVal;
        const ctrlOk = controlVal === 'all' || r.controlMode === controlVal;
        const lvlOk = levelVal === 'all' || (r.level && r.level.toUpperCase().startsWith(levelVal.toUpperCase()));
        return yrOk && famOk && ctrlOk && lvlOk;
      });

      const keynoteMatches = matches.filter(r => r.format === 'keynote' || r.kind === 'Keynote');
      const briefMatches = matches.filter(r => r.kind === 'Launch Broadcast');
      const sessionMatches = matches.filter(r => r.kind === 'Session Deep Dive');
      const kc = keynoteMatches.length;
      const bc = briefMatches.length;
      const sc = sessionMatches.length;
      const triSummary = formatTriCounts(kc, bc, sc);

      if (sliceBadge) {
        sliceBadge.innerText = hasActiveFilter
          ? `${matches.length} ${matches.length === 1 ? 'Match' : 'Matches'} · Live Synced Slice`
          : 'Synced w/ Feed Filters';
      }

      if (matches.length > 0) {
        const top = sessionMatches[0] || keynoteMatches[0] || matches[0];
        const lvlTxt = top.levelLabel || (top.level === 'L000' ? 'Keynote (No Level)' : top.level);
        patternName.innerText = `${top.title} (${triSummary} matched)`;
        familyPill.innerText = `${top.familyIcon || '🌌'} ${top.year} · ${top.family} · ${lvlTxt}`;
        mantraText.innerText = top.summary || '';

        if (matchListEl) {
          matchListEl.innerHTML = matches
            .map(m => {
              const kindBadge = m.kind === 'Session Deep Dive' ? '🔬 Workbench' : (m.format === 'keynote' ? '🎙️ Keynote' : '📣 Broadcast');
              const lvlTag = m.levelCompact || (m.level === 'L000' ? 'Keynote' : m.level);
              const subParts = [kindBadge, m.year, lvlTag, m.family];
              if (m.headlineMetric) subParts.push(m.headlineMetric);
              return `<a class="sift-match-item" href="#${escapeHtml(m.id)}">
                <span class="sift-match-item-title">${escapeHtml(m.title)}</span>
                <span class="sift-match-item-meta">${escapeHtml(subParts.join(' · '))}</span>
              </a>`;
            })
            .join('');
        }

        if (metricsRow) {
          metricsRow.innerHTML = (top.metrics || [])
            .map(m => `<span class="nav-pill">${escapeHtml(m)}</span>`)
            .join('');
        }
        if (actionLink) {
          actionLink.dataset.resetFilters = 'false';
          actionLink.setAttribute('href', `#${top.id}`);
          actionLink.innerText = `Open ${top.kind} →`;
        }
      } else {
        const activeDescriptor = [
          yearVal === 'all' ? 'All Years' : yearVal,
          familyVal === 'all' ? 'All Architecture Domains' : familyVal,
          controlVal === 'all' ? 'All Governance Modes' : controlVal,
          levelVal === 'all' ? 'All Levels' : (levelVal === 'L000' ? 'Keynotes' : levelVal)
        ].join(' · ');

        patternName.innerText = 'No published talk matches this exact filter slice yet';
        familyPill.innerText = activeDescriptor;
        mantraText.innerText = 'No curated keynote, broadcast, or session combines all selected constraints. Relax a selector above or reset all filters to inspect the live deck.';
        if (matchListEl) {
          matchListEl.innerHTML = '<div class="sift-match-empty"><span>Empty Intersection: Clear any dimension above or click <strong>↺ Reset All</strong> to restore all keynotes, broadcasts, and sessions.</span></div>';
        }
        if (metricsRow) metricsRow.innerHTML = '';
        if (actionLink) {
          actionLink.dataset.resetFilters = 'true';
          actionLink.setAttribute('href', '#sec-sift');
          actionLink.innerText = '↺ Reset Filters to Show All Talks';
        }
      }

      if (synthesisTitle) {
        const prefix = hasActiveFilter ? '🗺️ Filtered Slice Synthesis' : '🗺️ Curated Portfolio Synthesis';
        synthesisTitle.innerText = `${prefix} — ${triSummary}`;
      }
      if (synthesisCaption) {
        if (hasActiveFilter) {
          const activeParts = [];
          if (yearVal !== 'all') activeParts.push(yearVal);
          if (familyVal !== 'all') activeParts.push(familyVal);
          if (levelVal !== 'all') activeParts.push(levelVal === 'L000' ? 'Keynotes' : levelVal);
          if (controlVal !== 'all') activeParts.push(controlVal);
          synthesisCaption.innerText = `Live synthesis scoped to: ${activeParts.join(' · ')} (${triSummary})`;
        } else {
          synthesisCaption.innerText = 'Dynamically synthesized across all curated talks matching active Year, Level, Family & Governance Mode filters';
        }
      }

      if (heroMermaid) {
        const nextCode = buildDynamicSynthesisMermaid(matches, { hasActiveFilter }).trim();
        const prevCode = (heroMermaid.dataset.lastMermaidCode || '').trim();
        if (nextCode !== prevCode || heroMermaid.dataset.processed === 'error') {
          heroMermaid.dataset.lastMermaidCode = nextCode;
          heroMermaid.removeAttribute('data-processed');
          heroMermaid.innerHTML = '';
          heroMermaid.textContent = nextCode;
          if (overviewDrawer && overviewDrawer.open) {
            renderMermaidElement(heroMermaid);
          }
        }
      }
    }

    window.reinventSyncOverviewUI = renderOverviewFromState;
    window.reinventExplorerSync = fam => {
      if (window.reinventSetFamilyFilter) {
        window.reinventSetFamilyFilter(fam || 'all', false, false);
      }
    };

    if (inputYear) {
      inputYear.addEventListener('change', () => {
        if (window.reinventSetYearFilter) window.reinventSetYearFilter(inputYear.value || 'all', true);
      });
    }
    inputFamily.addEventListener('change', () => {
      if (window.reinventSetFamilyFilter) window.reinventSetFamilyFilter(inputFamily.value || 'all', true, false);
    });
    inputControl.addEventListener('change', () => {
      if (window.reinventSetControlModeFilter) window.reinventSetControlModeFilter(inputControl.value || 'all', true);
    });
    inputLevel.addEventListener('change', () => {
      if (window.reinventSetLevelFilter) window.reinventSetLevelFilter(inputLevel.value || 'all', true);
    });
    if (siftResetBtn) {
      siftResetBtn.addEventListener('click', () => {
        if (window.reinventResetFilters) window.reinventResetFilters(true);
      });
    }
    if (actionLink) {
      actionLink.addEventListener('click', e => {
        if (actionLink.dataset.resetFilters === 'true') {
          e.preventDefault();
          e.stopPropagation();
          if (window.reinventResetFilters) window.reinventResetFilters(true);
        }
      });
    }

    if (typeof window.reinventApplyFilters === 'function') {
      window.reinventApplyFilters();
    } else {
      renderOverviewFromState();
    }
  }

  // ---------------------------------------------------------------------------
  // 10. ZOOMABLE MERMAID CANVAS ENGINE & TOP-LAYER THEATER MODAL
  // ---------------------------------------------------------------------------
  function initZoomableCanvases() {
    const theaterModal = document.getElementById('theater-modal');
    const theaterTitle = document.getElementById('theater-title');
    const theaterSurface = document.getElementById('theater-surface');
    const theaterViewport = document.getElementById('theater-viewport');
    const closeTheaterBtn = document.getElementById('theater-close-btn');
    const theaterZoomIn = document.getElementById('theater-zoom-in');
    const theaterZoomOut = document.getElementById('theater-zoom-out');
    const theaterZoomReset = document.getElementById('theater-zoom-reset');
    const theaterZoomFit = document.getElementById('theater-zoom-fit');
    const theaterZoomBadge = document.getElementById('theater-zoom-badge');

    let activeTheaterZoom = 1.0;
    let activeTheaterPanX = 0;
    let activeTheaterPanY = 0;
    let isTheaterPanning = false;
    let theaterStartX = 0;
    let theaterStartY = 0;
    let savedScrollY = 0;
    let activeSourceContainer = null;
    let cachedVbW = 800;
    let cachedVbH = 500;

    function applyTheaterTransform() {
      if (!theaterSurface) return;
      theaterSurface.style.transform = `translate(${activeTheaterPanX}px, ${activeTheaterPanY}px) scale(${activeTheaterZoom})`;
      if (theaterZoomBadge) theaterZoomBadge.innerText = `${Math.round(activeTheaterZoom * 100)}%`;
    }

    function calculateFitScale(svgEl) {
      if (!theaterViewport) return 1.0;
      let vbW = cachedVbW;
      let vbH = cachedVbH;
      if (!vbW || !vbH) {
        if (svgEl) {
          const vb = svgEl.getAttribute('viewBox');
          if (vb) {
            const parts = vb.trim().split(/[\s,]+/).map(Number);
            if (parts.length >= 4 && parts[2] > 0 && parts[3] > 0) {
              vbW = parts[2];
              vbH = parts[3];
            }
          }
        }
      }
      vbW = vbW || 800;
      vbH = vbH || 500;
      const availW = Math.max(300, (theaterViewport.clientWidth || window.innerWidth) - 64);
      const availH = Math.max(200, (theaterViewport.clientHeight || window.innerHeight) - 64);
      const fitW = availW / vbW;
      const fitH = availH / vbH;
      const scale = Math.min(fitW, fitH);
      return Math.max(0.15, Math.min(scale, 3.5));
    }

    async function openTheater(title, sourceContainer) {
      if (!theaterModal || !theaterSurface || !sourceContainer) return;

      // 1. Save scroll position precisely BEFORE opening
      savedScrollY = window.scrollY || window.pageYOffset;
      activeSourceContainer = sourceContainer;

      // Clean emoji duplication in header
      const emojiMatch = title.match(/^(\p{Extended_Pictographic}+|\S+)\s*(.*)$/u);
      if (emojiMatch && emojiMatch[2]) {
        const iconEl = theaterModal.querySelector('.theater-icon');
        if (iconEl) iconEl.innerText = emojiMatch[1];
        theaterTitle.innerText = emojiMatch[2];
      } else {
        theaterTitle.innerText = title;
      }
      theaterSurface.innerHTML = '';

      // 2. Clone ONLY the SVG element directly (no <pre> or wrapper clutter!)
      let originalSvg = sourceContainer.querySelector('.mermaid svg');
      if (!originalSvg) {
        const pre = sourceContainer.querySelector('.mermaid');
        if (pre && window.mermaid) {
          try {
            await renderMermaidElement(pre);
            originalSvg = pre.querySelector('svg') || sourceContainer.querySelector('.mermaid svg');
          } catch (e) {
            console.warn('Theater mode on-demand render failed:', e);
          }
        }
      }

      if (originalSvg) {
        const cleanSvg = originalSvg.cloneNode(true);
        cleanSvg.removeAttribute('style');

        let vbW = 0, vbH = 0;
        const vb = cleanSvg.getAttribute('viewBox');
        if (vb) {
          const parts = vb.trim().split(/[\s,]+/).map(Number);
          if (parts.length >= 4 && parts[2] > 0 && parts[3] > 0) {
            vbW = parts[2];
            vbH = parts[3];
          }
        }
        if (vbW && vbH) {
          cachedVbW = vbW;
          cachedVbH = vbH;
          cleanSvg.style.width = vbW + 'px';
          cleanSvg.style.height = vbH + 'px';
        } else {
          cachedVbW = 800;
          cachedVbH = 500;
          cleanSvg.style.width = '100%';
          cleanSvg.style.height = 'auto';
        }
        cleanSvg.style.maxWidth = 'none';
        cleanSvg.style.maxHeight = 'none';
        theaterSurface.appendChild(cleanSvg);
      } else {
        const surf = sourceContainer.querySelector('.canvas-content-surface');
        if (surf) theaterSurface.innerHTML = surf.innerHTML;
      }

      // 3. Open modal and freeze background
      theaterModal.showModal();
      document.body.classList.add('theater-open');

      // 4. Fit to Viewport by default: make use of screen boundaries
      const renderedSvg = theaterSurface.querySelector('svg');
      activeTheaterZoom = calculateFitScale(renderedSvg);
      activeTheaterPanX = 0;
      activeTheaterPanY = 0;
      applyTheaterTransform();

      HapticAudio.theaterOpen();
    }

    function closeTheater() {
      if (!theaterModal || !theaterModal.open) return;
      theaterModal.close();
      document.body.classList.remove('theater-open');
      if (theaterSurface) theaterSurface.innerHTML = '';

      // 5. RESTORE USER'S EXACT SCROLL POSITION INSTANTLY (ZERO TREASURE HUNT!)
      window.scrollTo({ top: savedScrollY, behavior: 'instant' });

      // 6. Highlight original container so user is grounded - zero forced reflow
      if (activeSourceContainer) {
        const container = activeSourceContainer;
        requestAnimationFrame(() => {
          container.classList.add('flash-focus');
          setTimeout(() => container?.classList.remove('flash-focus'), 1800);
        });
      }

      HapticAudio.collapse();
    }

    // Explicit dismiss ONLY: clicking close button (✕) or pressing Esc key
    // Diagram area & viewport clicks remain interactive for panning, exploring, and copying text
    if (closeTheaterBtn) closeTheaterBtn.addEventListener('click', closeTheater);
    if (theaterModal) {
      theaterModal.addEventListener('cancel', e => {
        e.preventDefault();
        closeTheater();
      });
      theaterModal.addEventListener('close', closeTheater);
    }

    if (theaterZoomIn) {
      theaterZoomIn.addEventListener('click', () => {
        activeTheaterZoom = Math.min(5.0, Number((activeTheaterZoom + 0.25).toFixed(2)));
        applyTheaterTransform();
        HapticAudio.tap();
      });
    }

    if (theaterZoomOut) {
      theaterZoomOut.addEventListener('click', () => {
        activeTheaterZoom = Math.max(0.15, Number((activeTheaterZoom - 0.25).toFixed(2)));
        applyTheaterTransform();
        HapticAudio.tap();
      });
    }

    if (theaterZoomReset) {
      theaterZoomReset.addEventListener('click', () => {
        activeTheaterZoom = 1.0; // 100% 1:1 true native size
        activeTheaterPanX = 0;
        activeTheaterPanY = 0;
        applyTheaterTransform();
        HapticAudio.tap();
      });
    }

    if (theaterZoomFit) {
      theaterZoomFit.addEventListener('click', () => {
        const svg = theaterSurface.querySelector('svg');
        if (svg) {
          activeTheaterZoom = calculateFitScale(svg);
          activeTheaterPanX = 0;
          activeTheaterPanY = 0;
          applyTheaterTransform();
          HapticAudio.tap();
        }
      });
    }

    // Theater draggable panning
    if (theaterViewport) {
      theaterViewport.addEventListener('pointerdown', e => {
        if (e.target.closest('button') || e.target.closest('text') || e.target.closest('foreignObject') || e.target.closest('span')) return;
        isTheaterPanning = true;
        theaterStartX = e.clientX - activeTheaterPanX;
        theaterStartY = e.clientY - activeTheaterPanY;
        theaterViewport.setPointerCapture(e.pointerId);
      });

      theaterViewport.addEventListener('pointermove', e => {
        if (!isTheaterPanning) return;
        activeTheaterPanX = e.clientX - theaterStartX;
        activeTheaterPanY = e.clientY - theaterStartY;
        applyTheaterTransform();
      });

      function stopTheaterPan(e) {
        if (!isTheaterPanning) return;
        isTheaterPanning = false;
        try { theaterViewport.releasePointerCapture(e.pointerId); } catch (_) {}
      }

      theaterViewport.addEventListener('pointerup', stopTheaterPan);
      theaterViewport.addEventListener('pointercancel', stopTheaterPan);

      // Mouse wheel zoom in theater
      theaterViewport.addEventListener('wheel', e => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.12 : -0.12;
        activeTheaterZoom = Math.min(4.0, Math.max(0.4, activeTheaterZoom + delta));
        applyTheaterTransform();
      }, { passive: false });
    }

    // In-card zoomable canvases
    document.querySelectorAll('.canvas-container').forEach(container => {
      const viewport = container.querySelector('.canvas-viewport');
      const surface = container.querySelector('.canvas-content-surface');
      const badge = container.querySelector('.zoom-level-badge');
      const zoomInBtn = container.querySelector('.zoom-in-btn');
      const zoomOutBtn = container.querySelector('.zoom-out-btn');
      const resetBtn = container.querySelector('.zoom-reset-btn');
      const fullscreenBtn = container.querySelector('.fullscreen-btn');
      const typeTag = container.querySelector('.canvas-type-tag')?.innerText || 'Architecture View';

      if (!viewport || !surface) return;

      let zoom = 1.0;
      let panX = 0;
      let panY = 0;
      let isPanning = false;
      let startX = 0;
      let startY = 0;

      function updateCardTransform() {
        surface.style.transform = `scale(${zoom}) translate(${panX}px, ${panY}px)`;
        if (badge) badge.innerText = `${Math.round(zoom * 100)}%`;
      }

      if (zoomInBtn) {
        zoomInBtn.addEventListener('click', () => {
          zoom = Math.min(3.0, zoom + 0.15);
          updateCardTransform();
          HapticAudio.tap();
        });
      }

      if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', () => {
          zoom = Math.max(0.5, zoom - 0.15);
          updateCardTransform();
          HapticAudio.tap();
        });
      }

      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          zoom = 1.0;
          panX = 0;
          panY = 0;
          updateCardTransform();
          HapticAudio.tap();
        });
      }

      if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', async () => {
          let svgEl = container.querySelector('.mermaid svg');
          if (!svgEl) {
            const pre = container.querySelector('.mermaid:not([data-processed="true"])');
            if (pre && window.mermaid) {
              await renderMermaidElement(pre);
            }
          }
          openTheater(typeTag, container);
        });
      }

      viewport.addEventListener('pointerdown', e => {
        if (e.target.closest('button')) return;
        isPanning = true;
        startX = e.clientX - panX;
        startY = e.clientY - panY;
        viewport.setPointerCapture(e.pointerId);
      });

      viewport.addEventListener('pointermove', e => {
        if (!isPanning) return;
        panX = e.clientX - startX;
        panY = e.clientY - startY;
        updateCardTransform();
      });

      function stopPan(e) {
        if (!isPanning) return;
        isPanning = false;
        try { viewport.releasePointerCapture(e.pointerId); } catch (_) {}
      }

      viewport.addEventListener('pointerup', stopPan);
      viewport.addEventListener('pointercancel', stopPan);
    });
  }

  // ---------------------------------------------------------------------------
  // 11. LAZY MERMAID & KATEX ENGINE (Isolated Non-Blocking Renderers)
  // ---------------------------------------------------------------------------
  let mermaidCounter = 0;
  let mermaidObserver = null;

  function normalizeRenderedMermaidSvg(svgEl) {
    if (!svgEl) return;

    // 1. Auto-expand tight foreignObject text boxes & backdrop rects cleanly (skip empty edge labels)
    svgEl.querySelectorAll('foreignObject').forEach(fo => {
      if (!fo.textContent || !fo.textContent.trim()) return;
      const inner = fo.querySelector('div, span');
      if (!inner) return;
      const curW = parseFloat(fo.getAttribute('width') || '0');
      const curH = parseFloat(fo.getAttribute('height') || '0');
      const needW = Math.ceil(inner.scrollWidth + 14);
      const needH = Math.ceil(inner.scrollHeight + 8);
      const dw = needW > curW ? needW - curW : 0;
      const dh = needH > curH ? needH - curH : 0;
      if (dw > 0) {
        const curX = parseFloat(fo.getAttribute('x') || '0');
        fo.setAttribute('x', String(curX - dw / 2));
        fo.setAttribute('width', String(needW));
      }
      if (dh > 0) {
        const curY = parseFloat(fo.getAttribute('y') || '0');
        fo.setAttribute('y', String(curY - dh / 2));
        fo.setAttribute('height', String(needH));
      }
      if (dw > 0 || dh > 0) {
        const nodeGroup = fo.closest('.node, g.statediagram-state');
        const box = nodeGroup ? nodeGroup.querySelector('rect.basic, rect.outer, rect') : null;
        if (box) {
          const bw = parseFloat(box.getAttribute('width') || '0');
          const bh = parseFloat(box.getAttribute('height') || '0');
          const bx = parseFloat(box.getAttribute('x') || '0');
          const by = parseFloat(box.getAttribute('y') || '0');
          if (bw > 0 && dw > 0) {
            box.setAttribute('x', String(bx - dw / 2));
            box.setAttribute('width', String(bw + dw));
          }
          if (bh > 0 && dh > 0) {
            box.setAttribute('y', String(by - dh / 2));
            box.setAttribute('height', String(bh + dh));
          }
        }
      }
    });

    // 2. Wrap true rendered ink bounding box with uniform breathing space on all 4 sides
    const pad = 28;
    try {
      const bbox = svgEl.getBBox();
      if (bbox && bbox.width > 0 && bbox.height > 0) {
        const vbX = Math.floor(bbox.x - pad);
        const vbY = Math.floor(bbox.y - pad);
        const vbW = Math.ceil(bbox.width + pad * 2);
        const vbH = Math.ceil(bbox.height + pad * 2);
        svgEl.setAttribute('viewBox', `${vbX} ${vbY} ${vbW} ${vbH}`);
        svgEl.setAttribute('width', String(vbW));
        svgEl.setAttribute('height', String(vbH));
        svgEl.style.aspectRatio = `${vbW} / ${vbH}`;
        svgEl.style.maxWidth = '100%';
        svgEl.style.setProperty('--svg-natural-width', `${vbW}px`);
        return;
      }
    } catch (_) {
      // Fallback safely to Mermaid-supplied viewBox when SVG isn't laid out yet
    }

    const vb = svgEl.getAttribute('viewBox');
    if (vb) {
      const parts = vb.trim().split(/[\s,]+/).map(Number);
      if (parts.length >= 4 && parts[2] > 0 && parts[3] > 0) {
        svgEl.setAttribute('width', String(parts[2]));
        svgEl.setAttribute('height', String(parts[3]));
        svgEl.style.aspectRatio = `${parts[2]} / ${parts[3]}`;
        svgEl.style.setProperty('--svg-natural-width', `${parts[2]}px`);
      }
    }
  }

  async function renderMermaidElement(el) {
    if (!window.mermaid || !el) return;
    if (el.dataset.processed === "true" || el.dataset.processed === "rendering") return;
    if (el.offsetParent === null && !el.closest('dialog[open]')) return;

    if (!el.id) {
      el.id = 'mermaid-dyn-' + (++mermaidCounter);
    }

    const code = el.textContent.trim();
    if (!code) return;

    el.dataset.processed = "rendering";
    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      const renderId = 'svg-' + el.id.replace(/[^a-zA-Z0-9_-]/g, '_') + '-' + Math.random().toString(36).substr(2, 6);
      const { svg, bindFunctions } = await window.mermaid.render(renderId, code);
      el.innerHTML = svg;
      if (bindFunctions) bindFunctions(el);

      // Safari & Dynamic Bounding-Box Padding Normalization (zero clipping on all 4 edges)
      normalizeRenderedMermaidSvg(el.querySelector('svg'));

      el.dataset.processed = "true";
    } catch (e) {
      console.warn('Mermaid render failure on element:', el.id, e);
      el.dataset.processed = "error";
      document.querySelectorAll('[id^="dmermaid"]').forEach(n => n.remove());
    }
  }

  function renderVisibleDiagrams(container = document) {
    if (!window.mermaid || !container) return;
    const targets = container.querySelectorAll('.mermaid:not([data-processed="true"]):not([data-processed="rendering"])');
    if (!targets.length) return;
    const vh = window.innerHeight;
    targets.forEach(el => {
      if (el.closest('details:not([open])') || el.closest('.post-collapse-panel[hidden]')) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh + 600 && r.bottom > -600 && (r.width > 0 || r.height > 0 || el.offsetParent !== null)) {
        if (mermaidObserver) mermaidObserver.unobserve(el);
        renderMermaidElement(el);
      }
    });
  }

  function highlightCodeBlocks(container) {
    if (!window.hljs || !container) return;
    const scope = container === document ? document : container;
    scope.querySelectorAll('pre code[class*="language-"]:not([data-highlighted="yes"])').forEach(codeEl => {
      if (codeEl.classList.contains('language-mermaid')) return;
      try {
        window.hljs.highlightElement(codeEl);
        codeEl.dataset.highlighted = 'yes';
      } catch (e) {}
    });
  }

  // R-080 Line-Safe Syntax Token Balancing Engine (ported from PolyTuring Session Explorer)
  function splitHighlightedIntoSafeLines(highlightedHtml) {
    if (!highlightedHtml) return [''];
    const tokenRegex = /(<[a-z0-9_-]+(?:\s+[^>]*)?>|<\/[a-z0-9_-]+>|\n)/gi;
    const parts = highlightedHtml.split(tokenRegex);
    const lines = [];
    let currentLine = '';
    const openTags = [];

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!part) continue;
      if (part === '\n') {
        for (let j = openTags.length - 1; j >= 0; j--) {
          const m = openTags[j].match(/^<([a-z0-9_-]+)/i);
          if (m) currentLine += `</${m[1]}>`;
        }
        lines.push(currentLine);
        currentLine = openTags.join('');
      } else if (part.startsWith('</')) {
        openTags.pop();
        currentLine += part;
      } else if (part.startsWith('<')) {
        if (!part.endsWith('/>') && !/^(<(?:br|img|hr|input|meta|link))\b/i.test(part)) {
          openTags.push(part);
        }
        currentLine += part;
      } else {
        currentLine += part;
      }
    }

    for (let j = openTags.length - 1; j >= 0; j--) {
      const m = openTags[j].match(/^<([a-z0-9_-]+)/i);
      if (m) currentLine += `</${m[1]}>`;
    }
    lines.push(currentLine);
    return lines;
  }

  function triggerDiagramRenders(container) {
    renderVisibleDiagrams(container);
    highlightCodeBlocks(container || document);
    if (!window.mermaid || !container || STATE.isBatchExpanding) return;
    container.querySelectorAll('.mermaid:not([data-processed="true"]):not([data-processed="rendering"])').forEach(el => {
      if (!el.closest('details:not([open])') && !el.closest('.post-collapse-panel[hidden]')) {
        if (mermaidObserver) mermaidObserver.unobserve(el);
        renderMermaidElement(el);
      }
    });
  }

  function initLazyRenderers() {
    // Eagerly render the Master Decision Flowchart hero diagram on load
    const heroMermaid = document.getElementById('mermaid-diagram-master-flowchart');
    if (heroMermaid) {
      renderMermaidElement(heroMermaid);
    }

    // 1. Mermaid lazy rendering
    const mermaidElements = document.querySelectorAll('.mermaid:not([data-processed="true"])');
    if ('IntersectionObserver' in window && mermaidElements.length > 0) {
      mermaidObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const r = el.getBoundingClientRect();
            if (r.width > 0 || r.height > 0 || el.offsetParent !== null) {
              observer.unobserve(el);
              renderMermaidElement(el);
            }
          }
        });
      }, { rootMargin: '500px 0px' });

      mermaidElements.forEach(el => mermaidObserver.observe(el));
    }

    // Passive scroll watcher (Safari fallback & high-velocity scroll tracking)
    let scrollRenderTimer = null;
    window.addEventListener('scroll', () => {
      if (scrollRenderTimer) return;
      scrollRenderTimer = requestAnimationFrame(() => {
        scrollRenderTimer = null;
        renderVisibleDiagrams();
      });
    }, { passive: true });

    // Initial render pass for diagrams & code highlighting within viewport
    renderVisibleDiagrams();
    highlightCodeBlocks(document);
    window.addEventListener('load', () => highlightCodeBlocks(document));

    // Trigger render when details accordions open (guarded against batch expansion freeze)
    document.querySelectorAll('.problem-card, .theory-details, .md-details').forEach(details => {
      details.addEventListener('toggle', () => {
        if (details.open && !STATE.isBatchExpanding) {
          triggerDiagramRenders(details);
        }
      });
    });

    // 2. KaTeX Mathematical Typesetting (explicit $$ and \( delimiters prevent $1/$3 currency collisions)
    if (window.renderMathInElement) {
      renderMathInElement(document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 12. HUD WORKSPACE SWITCHER, SCROLLSPY & FLOATING BACK-TO-TOP
  // ---------------------------------------------------------------------------
  function initStageWorkspaceSwitcher() {
    const stageBtns = Array.from(document.querySelectorAll('#hud-jump-nav [data-stage-target]'));
    if (!stageBtns.length) return;

    const sectionByStage = {
      keynotes: document.getElementById('sec-keynotes'),
      broadcasts: document.getElementById('sec-announcements'),
      sessions: document.getElementById('all-pattern-chapters')
    };

    function setStageView(nextView, scrollFocus = false, playSound = true) {
      const valid = ['all', 'keynotes', 'broadcasts', 'sessions'];
      const view = valid.includes(nextView) ? nextView : 'all';
      STATE.stageView = view;
      document.body.dataset.stageView = view;

      stageBtns.forEach(btn => {
        const active = btn.dataset.stageTarget === view;
        btn.classList.toggle('is-active-stage', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        if (view !== 'all') btn.classList.remove('active');
      });

      const spotlightModal = document.getElementById('keynote-spotlight-modal');
      if (spotlightModal && spotlightModal.open && window.reinventCloseKeynoteSpotlight) {
        window.reinventCloseKeynoteSpotlight(true, { skipHistory: true });
      }
      STATE.activeKeynoteId = null;
      STATE.activeKeynotePillar = 'all';
      STATE.activeKeynoteQuery = '';
      if (view !== 'all') STATE.activePostHash = null;

      if (window.reinventApplyFilters) window.reinventApplyFilters();
      if (view !== 'all' && sectionByStage[view]) {
        const targetDrawer = sectionByStage[view].querySelector('.pillar-stage-drawer');
        if (targetDrawer) targetDrawer.open = true;
      }
      syncRouteToURL(playSound ? 'push' : 'replace');

      if (scrollFocus) {
        const target = sectionByStage[view];
        if (view === 'all' || !target) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const headerEl = document.querySelector('.header-glass');
          const headerHeight = (headerEl ? headerEl.offsetHeight : 64) + 14;
          const topY = window.pageYOffset + target.getBoundingClientRect().top - headerHeight;
          window.scrollTo({ top: Math.max(0, topY), behavior: 'smooth' });
        }
      }

      if (playSound && HapticAudio && HapticAudio.tap) HapticAudio.tap();
    }

    stageBtns.forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        const targetStage = btn.dataset.stageTarget || 'all';
        const nextView = (targetStage !== 'all' && STATE.stageView === targetStage) ? 'all' : targetStage;
        setStageView(nextView, true, true);
      });
    });

    window.reinventSetStageView = setStageView;
    setStageView('all', false, false);
  }

  function initScrollSpy() {
    const backToTopBtn = document.getElementById('floating-back-to-top');
    const keynotesSection = document.getElementById('sec-keynotes');
    const broadcastsSection = document.getElementById('sec-announcements');
    const sessionsSection = document.getElementById('all-pattern-chapters');
    const jumpKeynotes = document.getElementById('hud-jump-keynotes');
    const jumpBroadcasts = document.getElementById('hud-jump-broadcasts');
    const jumpSessions = document.getElementById('hud-jump-sessions');

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        STATE.focalAnchor = null;
        STATE.isProgrammaticScroll = true;

        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });

        if (HapticAudio && HapticAudio.tap) {
          HapticAudio.tap();
        }

        const checkArrival = () => {
          if (window.scrollY <= 5) {
            window.scrollTo({ top: 0, behavior: 'instant' });
            STATE.isProgrammaticScroll = false;
            if (backToTopBtn) backToTopBtn.classList.remove('visible');
          } else {
            STATE.programmaticScrollTimer = setTimeout(checkArrival, 50);
          }
        };
        clearTimeout(STATE.programmaticScrollTimer);
        STATE.programmaticScrollTimer = setTimeout(checkArrival, 80);
      });
    }

    let ticking = false;

    function onScrollUpdate() {
      ticking = false;
      const scrollY = window.scrollY || window.pageYOffset;

      if (backToTopBtn) {
        backToTopBtn.classList.toggle('visible', scrollY > 350);
      }

      if (STATE.isProgrammaticScroll || STATE.stageView !== 'all') return;

      const headerHeight = 84;
      const inSessions = sessionsSection && sessionsSection.getBoundingClientRect().top <= headerHeight + 80;
      const inBroadcasts = !inSessions && broadcastsSection && broadcastsSection.getBoundingClientRect().top <= headerHeight + 160;
      const inKeynotes = !inSessions && !inBroadcasts && keynotesSection && keynotesSection.getBoundingClientRect().top <= headerHeight + 180;

      if (jumpKeynotes) jumpKeynotes.classList.toggle('active', Boolean(inKeynotes));
      if (jumpBroadcasts) jumpBroadcasts.classList.toggle('active', Boolean(inBroadcasts));
      if (jumpSessions) jumpSessions.classList.toggle('active', Boolean(inSessions));
    }

    window.addEventListener('scroll', () => {
      if (!STATE.isProgrammaticScroll) {
        STATE.focalAnchor = null;
      }
      if (!ticking) {
        requestAnimationFrame(onScrollUpdate);
        ticking = true;
      }
    }, { passive: true });

    // Invalidate locked focal anchor only upon deliberate human navigation gestures
    ['wheel', 'touchmove'].forEach(evt => {
      window.addEventListener(evt, () => {
        STATE.focalAnchor = null;
      }, { passive: true });
    });

    window.addEventListener('keydown', e => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
        STATE.focalAnchor = null;
      }
    }, { passive: true });

    // Initial check after DOM setup
    onScrollUpdate();
  }

  // ---------------------------------------------------------------------------
  // 12. DYNAMIC ADAPTIVE CONTENT ZOOM & STAGE WIDTH ENGINE
  // ---------------------------------------------------------------------------
  function initDynamicZoomEngine() {
    const zoomStepper = document.getElementById('hud-zoom-stepper');
    const zoomInBtn = document.getElementById('zoom-in-btn');
    const zoomOutBtn = document.getElementById('zoom-out-btn');
    const zoomBadge = document.getElementById('zoom-level-badge');
    const zoomFitBtn = document.getElementById('zoom-fit-btn');
    const stageWrapper = document.querySelector('.stage-wrapper');

    if (!stageWrapper) return;

    const BASE_STAGE_WIDTH = 1240;
    const BLOG_ZOOM_STEPS = [75, 85, 90, 100, 115, 125];
    const MIN_ZOOM = 0.75;
    const MAX_ZOOM = 1.25;

    /**
     * Computes bi-directional editorial scale steps (75%..125%) without blowing up typography.
     */
    function calculateDynamicFit() {
      const windowWidth = window.innerWidth;
      const isMobile = windowWidth <= 768;

      if (isMobile) {
        return {
          windowWidth,
          availWidth: windowWidth,
          minZoom: 1.0,
          maxZoom: 1.0,
          fitZoom: 1.0,
          fitPct: 100,
          steps: [100],
          isMobile: true
        };
      }

      const gutters = 56;
      const availWidth = Math.max(BASE_STAGE_WIDTH, windowWidth - gutters);

      return {
        windowWidth,
        availWidth,
        minZoom: MIN_ZOOM,
        maxZoom: MAX_ZOOM,
        fitZoom: 1.0,
        fitPct: 100,
        steps: BLOG_ZOOM_STEPS.slice(),
        isMobile: false
      };
    }

    /**
     * Finds the primary visible landmark element in the user's viewport
     * to preserve the focal reading position across zoom reflows with sub-pixel stability.
     */
    function captureViewportLandmark() {
      // Top of page preservation: if at or near document top, pin directly to top: 0
      if (window.scrollY <= 10) {
        return { el: null, isTop: true, scrollRatio: 0 };
      }

      // Re-use currently locked focal anchor if valid within active viewport bounds
      if (STATE.focalAnchor && STATE.focalAnchor.el && STATE.focalAnchor.el.isConnected) {
        const r = STATE.focalAnchor.el.getBoundingClientRect();
        if (r.bottom > 64 && r.top < window.innerHeight) {
          return STATE.focalAnchor;
        }
      }

      const midY = window.innerHeight * 0.50;

      // Primary Strategy: Proximity sweep of bounded reading elements within active viewport
      const candidates = Array.from(document.querySelectorAll(
        '.mermaid, pre, table, tr, h1, h2, h3, h4, p, li, summary, .dna-card, .callout-glass, blockquote, td, th, code'
      )).filter(el => {
        if (!el.closest('.stage-wrapper')) return false;
        if (el.offsetParent === null) return false;
        // Never anchor to container wrappers whose boundaries exceed focal reading range
        if (el.tagName === 'DETAILS' || el.classList.contains('problem-card') || el.classList.contains('pattern-chapter')) return false;
        const rect = el.getBoundingClientRect();
        if (rect.height < 4 || rect.width < 4) return false;
        return rect.bottom > 64 && rect.top < window.innerHeight;
      });

      let best = null;
      let minDistance = Infinity;

      for (const el of candidates) {
        const rect = el.getBoundingClientRect();
        const visibleTop = Math.max(64, rect.top);
        const visibleBottom = Math.min(window.innerHeight, rect.bottom);
        const center = (visibleTop + visibleBottom) / 2;
        const dist = Math.abs(center - midY);
        if (dist < minDistance) {
          minDistance = dist;
          best = el;
        }
      }

      if (best) {
        const locked = { el: best, viewportTop: best.getBoundingClientRect().top };
        STATE.focalAnchor = locked;
        return locked;
      }

      // Fallback Strategy: Proportional scroll ratio preservation
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      return { el: null, scrollRatio: window.scrollY / maxScroll };
    }

    /**
     * Applies the specified zoom factor and updates UI controls, aria labels,
     * and storage, preserving the user's exact focal reading position.
     */
    function applyZoom(zoomScale, isFit = false, emitSound = false) {
      const fitData = calculateDynamicFit();

      if (fitData.isMobile) {
        zoomScale = 1.0;
        isFit = false;
      } else {
        zoomScale = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoomScale));
      }

      // Halts any active smooth scroll animation to ensure stationary landmark capture
      const htmlEl = document.documentElement;
      const prevScrollBehavior = htmlEl.style.scrollBehavior;
      htmlEl.style.scrollBehavior = 'auto';
      window.scrollTo({ top: window.scrollY, behavior: 'instant' });

      // 1. Capture or retrieve locked focal reading anchor before applying layout changes
      const anchor = captureViewportLandmark();
      STATE.isProgrammaticScroll = true;

      STATE.zoomLevel = zoomScale;
      STATE.isFitMode = isFit;

      const currentPct = Math.round(zoomScale * 100);

      // 2. Apply scale synchronously & widen container proportionally when scaling down (<100%)
      stageWrapper.style.transition = 'none';
      stageWrapper.style.zoom = fitData.isMobile ? '1' : String(zoomScale);

      if (fitData.isMobile) {
        stageWrapper.style.maxWidth = '';
      } else if (isFit) {
        stageWrapper.style.maxWidth = '100%';
      } else if (zoomScale < 1.0) {
        const compensated = Math.round(BASE_STAGE_WIDTH / zoomScale);
        stageWrapper.style.maxWidth = `min(100%, ${compensated}px)`;
      } else {
        stageWrapper.style.maxWidth = `${BASE_STAGE_WIDTH}px`;
      }

      // Force synchronous layout recalculation across root layout tree
      void stageWrapper.offsetHeight;
      void document.body.offsetHeight;

      // 3. Immediately restore focal anchor position to eliminate scroll drift
      if (anchor && anchor.isTop) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (anchor && anchor.el) {
        const currentTop = anchor.el.getBoundingClientRect().top;
        const drift = currentTop - anchor.viewportTop;
        if (Math.abs(drift) > 0.05) {
          window.scrollBy({ top: drift, behavior: 'instant' });
          anchor.viewportTop = anchor.el.getBoundingClientRect().top;
        }
      } else if (anchor && typeof anchor.scrollRatio === 'number') {
        const newMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo({ top: anchor.scrollRatio * newMaxScroll, behavior: 'instant' });
      }

      // Flush and restore root scroll behavior
      void htmlEl.offsetHeight;
      htmlEl.style.scrollBehavior = prevScrollBehavior;

      // Release programmatic scroll flag after layout stabilizes
      if (STATE.programmaticScrollTimer) {
        clearTimeout(STATE.programmaticScrollTimer);
      }
      STATE.programmaticScrollTimer = setTimeout(() => {
        STATE.isProgrammaticScroll = false;
      }, 70);

      // Update badge & buttons
      if (zoomBadge) {
        zoomBadge.textContent = `${currentPct}%`;
        zoomBadge.title = currentPct === 100 ? 'Standard Reading Width (100%)' : `Current Zoom: ${currentPct}% (Click to Reset)`;
        zoomBadge.setAttribute('aria-valuenow', String(currentPct));
      }

      if (zoomFitBtn) {
        zoomFitBtn.classList.toggle('active', isFit);
        zoomFitBtn.title = isFit ? 'Wide Canvas Active — Click for Standard Width' : 'Expand Wide Canvas Without Enlarging Text (Alt+F)';
      }

      if (zoomOutBtn) {
        zoomOutBtn.disabled = fitData.isMobile || currentPct <= Math.round(MIN_ZOOM * 100);
      }

      if (zoomInBtn) {
        zoomInBtn.disabled = fitData.isMobile || currentPct >= Math.round(MAX_ZOOM * 100);
      }

      // Persist preferences
      localStorage.setItem('reinvent_content_zoom', String(zoomScale));
      localStorage.setItem('reinvent_content_fit', String(isFit));

      if (emitSound && HapticAudio) {
        if (isFit || zoomScale >= 1.0) {
          HapticAudio.expand();
        } else {
          HapticAudio.collapse();
        }
      }
    }

    // Handlers
    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => {
        const fitData = calculateDynamicFit();
        const currentPct = Math.round(STATE.zoomLevel * 100);
        const nextStep = fitData.steps.find(s => s > currentPct + 1) || Math.round(MAX_ZOOM * 100);
        applyZoom(nextStep / 100, STATE.isFitMode, true);
      });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        const fitData = calculateDynamicFit();
        const currentPct = Math.round(STATE.zoomLevel * 100);
        const prevSteps = fitData.steps.filter(s => s < currentPct - 1);
        const prevStep = prevSteps.length > 0 ? prevSteps[prevSteps.length - 1] : Math.round(MIN_ZOOM * 100);
        applyZoom(prevStep / 100, STATE.isFitMode, true);
      });
    }

    if (zoomFitBtn) {
      zoomFitBtn.addEventListener('click', () => {
        if (STATE.isFitMode) {
          applyZoom(STATE.zoomLevel, false, true);
        } else {
          applyZoom(STATE.zoomLevel, true, true);
        }
      });
    }

    if (zoomBadge) {
      zoomBadge.addEventListener('click', () => {
        applyZoom(1.0, false, true);
      });
    }

    // Keyboard Shortcuts (Alt+=, Alt+-, Alt+0, Alt+F)
    document.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        if (e.key === '=' || e.key === '+') {
          e.preventDefault();
          zoomInBtn?.click();
        } else if (e.key === '-' || e.key === '_') {
          e.preventDefault();
          zoomOutBtn?.click();
        } else if (e.key === '0') {
          e.preventDefault();
          zoomBadge?.click();
        } else if (e.key.toLowerCase() === 'f') {
          e.preventDefault();
          zoomFitBtn?.click();
        }
      }
    });

    // Window resize observer (re-adapts if in Fit mode or recalculates bounds)
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (resizeTimer) cancelAnimationFrame(resizeTimer);
      resizeTimer = requestAnimationFrame(() => {
        if (STATE.isFitMode) {
          const fitData = calculateDynamicFit();
          applyZoom(fitData.fitZoom, true, false);
        } else {
          applyZoom(STATE.zoomLevel, false, false);
        }
      });
    }, { passive: true });

    // Expose on window for programmatic verification and testing
    window.reinventDynamicZoom = {
      calculateDynamicFit,
      applyZoom,
      getSteps: () => calculateDynamicFit().steps,
      getFitPct: () => calculateDynamicFit().fitPct,
      getCurrentPct: () => Math.round(STATE.zoomLevel * 100),
      isFitMode: () => STATE.isFitMode
    };

    // Restore saved state cleanly within [75%..125%] editorial bounds
    const clampedBoot = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, STATE.zoomLevel || 1.0));
    applyZoom(clampedBoot, STATE.isFitMode, false);
  }

  // ---------------------------------------------------------------------------
  // VISION 2500 KEYNOTE HOLO MATRIX, FLIP LENSES & EMPIRICAL SIMULATOR ENGINE
  // ---------------------------------------------------------------------------
  function initKeynoteSpotlightOverlay() {
    const modal = document.getElementById('keynote-spotlight-modal');
    const modalBody = document.getElementById('keynote-modal-body');
    const closeBtn = document.getElementById('keynote-modal-close');
    const avatarImg = document.getElementById('keynote-modal-avatar');
    const speakerLabel = document.getElementById('keynote-modal-speaker');
    const titleEl = document.getElementById('keynote-modal-title');
    const switchBtns = Array.from(document.querySelectorAll('[data-keynote-switch]'));

    if (!modal || !modalBody) return;

    let activeCard = null;
    let activePanel = null;
    let supportsDisplayTransition;

    function canTransitionDisplay() {
      if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
      if (!window.CSS || !window.CSS.supports || !window.CSS.supports('transition-behavior', 'allow-discrete') || !document.body) {
        supportsDisplayTransition = false;
        return false;
      }
      const probe = document.createElement('div');
      probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
      document.body.appendChild(probe);
      getComputedStyle(probe).display;
      probe.style.display = 'none';
      supportsDisplayTransition = getComputedStyle(probe).display === 'block';
      probe.remove();
      return supportsDisplayTransition;
    }

    function supportsTopLayerExit() {
      return Boolean(window.CSS && window.CSS.supports && window.CSS.supports('overlay', 'auto') && canTransitionDisplay());
    }

    function returnActivePanelHome() {
      if (activePanel && activeCard) {
        activePanel.hidden = true;
        activeCard.appendChild(activePanel);
        const trigger = activeCard.querySelector('.keynote-stage-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      }
      activePanel = null;
      activeCard = null;
    }

    function mountKeynoteCard(cardEl) {
      if (!cardEl) return;
      const panel = cardEl.querySelector(`.keynote-overlay-source[data-keynote-origin="${cardEl.id}"]`)
        || modalBody.querySelector(`.keynote-overlay-source[data-keynote-origin="${cardEl.id}"]`);
      if (!panel) return;

      if (activePanel && activePanel !== panel) {
        returnActivePanelHome();
      }

      activeCard = cardEl;
      activePanel = panel;
      panel.hidden = false;
      if (panel.parentElement !== modalBody) {
        modalBody.appendChild(panel);
      }

      const spName = cardEl.dataset.speakerName || '';
      const spRole = cardEl.dataset.speakerRole || '';
      const avSrc = cardEl.dataset.avatar || '';
      const kTitle = cardEl.dataset.keynoteTitle || 'Keynote Spotlight';
      if (speakerLabel) {
        speakerLabel.innerText = spRole ? `${spName} · ${spRole}` : (spName || 're:Invent Keynote');
      }
      if (titleEl) {
        titleEl.innerText = kTitle;
      }
      if (avatarImg && avSrc) {
        avatarImg.setAttribute('src', avSrc);
        avatarImg.setAttribute('alt', spRole ? `${spName} — ${spRole}` : spName);
      }

      switchBtns.forEach(btn => {
        btn.setAttribute('aria-pressed', btn.dataset.keynoteSwitch === cardEl.id ? 'true' : 'false');
      });

      const trigger = cardEl.querySelector('.keynote-stage-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');

      modalBody.scrollTop = 0;
    }

    function openKeynoteSpotlight(cardEl, opts = {}) {
      if (!cardEl) return;
      mountKeynoteCard(cardEl);
      const nextPillar = opts.pillar || 'all';
      const nextQuery = opts.query || '';
      STATE.activeKeynoteId = cardEl.id;
      STATE.activeKeynotePillar = nextPillar;
      STATE.activeKeynoteQuery = nextQuery;
      STATE.activePostHash = null;

      if (activePanel && typeof window.reinventApplyLaunchDeckFilter === 'function') {
        window.reinventApplyLaunchDeckFilter(activePanel, {
          pillar: nextPillar,
          query: nextQuery
        });
      }
      if (!opts.skipHistory) {
        syncRouteToURL('push');
      }
      modal.removeAttribute('data-closing');
      if (!modal.open) {
        modal.showModal();
      }
      requestAnimationFrame(() => {
        triggerDiagramRenders(modalBody);
      });
      if (HapticAudio && HapticAudio.theaterOpen) HapticAudio.theaterOpen();
    }

    async function closeKeynoteSpotlight(immediate = false, opts = {}) {
      if (!modal.open) return;
      if (opts.skipHistory) modal.dataset.skipHistory = '1';
      else delete modal.dataset.skipHistory;

      if (!immediate && !supportsTopLayerExit()) {
        modal.setAttribute('data-closing', '');
        const anims = typeof modal.getAnimations === 'function' ? modal.getAnimations({ subtree: false }) : [];
        if (anims.length > 0) {
          await Promise.race([
            Promise.allSettled(anims.map(a => a.finished)),
            new Promise(r => setTimeout(r, 400))
          ]);
        }
        if (!modal.hasAttribute('data-closing')) return;
        modal.removeAttribute('data-closing');
      }
      if (modal.open) modal.close();
    }

    modal.addEventListener('cancel', e => {
      e.preventDefault();
      closeKeynoteSpotlight(false);
    });

    modal.addEventListener('close', () => {
      const skipHistory = modal.dataset.skipHistory === '1';
      delete modal.dataset.skipHistory;
      modal.returnValue = '';
      modal.removeAttribute('data-closing');
      returnActivePanelHome();
      switchBtns.forEach(btn => btn.setAttribute('aria-pressed', 'false'));
      STATE.activeKeynoteId = null;
      STATE.activeKeynotePillar = 'all';
      STATE.activeKeynoteQuery = '';
      if (!skipHistory) syncRouteToURL('push');
      if (HapticAudio && HapticAudio.collapse) HapticAudio.collapse();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeKeynoteSpotlight(false));
    }

    // Light-dismiss pointer coordinate fallback for browsers lacking native closedby="any"
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = e => {
        const r = modal.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      modal.addEventListener('pointerdown', e => {
        pressedOutside = outside(e);
      });
      modal.addEventListener('pointerup', e => {
        if (pressedOutside && outside(e)) closeKeynoteSpotlight(false);
      });
    }

    switchBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetCard = document.getElementById(btn.dataset.keynoteSwitch);
        if (targetCard) {
          mountKeynoteCard(targetCard);
          STATE.activeKeynoteId = targetCard.id;
          STATE.activeKeynotePillar = 'all';
          STATE.activeKeynoteQuery = '';
          if (activePanel && typeof window.reinventApplyLaunchDeckFilter === 'function') {
            window.reinventApplyLaunchDeckFilter(activePanel, { pillar: 'all', query: '' });
          }
          syncRouteToURL('push');
          requestAnimationFrame(() => triggerDiagramRenders(modalBody));
          if (HapticAudio && HapticAudio.tap) HapticAudio.tap();
        }
      });
    });

    document.querySelectorAll('[data-constellation-jump]').forEach(chip => {
      chip.addEventListener('click', () => {
        const targetCard = document.getElementById(chip.dataset.constellationJump);
        const pillar = chip.dataset.constellationPillar || 'all';
        if (targetCard) {
          openKeynoteSpotlight(targetCard, { pillar });
        }
      });
    });

    window.reinventOpenKeynoteSpotlight = openKeynoteSpotlight;
    window.reinventCloseKeynoteSpotlight = closeKeynoteSpotlight;
  }

  function initKeynoteStudios() {
    const supportsScopedTransition = typeof Element !== 'undefined' && 'startViewTransition' in Element.prototype;

    function runScopedTransition(scopeEl, updateDOM) {
      if (!supportsScopedTransition || !scopeEl) {
        updateDOM();
        return;
      }
      const transition = scopeEl.startViewTransition(() => updateDOM());
      if (transition && transition.ready) transition.ready.catch(() => {});
    }

    // 1. Empirical Proof Simulator Tabs
    document.querySelectorAll('[data-simulator-deck]').forEach(deck => {
      const dataEl = deck.querySelector('.keynote-sim-data');
      const headlineEl = deck.querySelector('[data-sim-headline]');
      const barsEl = deck.querySelector('[data-sim-bars]');
      const takeawayEl = deck.querySelector('[data-sim-takeaway]');
      const tabBtns = Array.from(deck.querySelectorAll('[data-sim-tab]'));
      if (!dataEl || !tabBtns.length) return;

      let simData = {};
      try {
        simData = JSON.parse(dataEl.textContent || '{}');
      } catch (e) {
        simData = {};
      }
      const tabs = Array.isArray(simData.tabs) ? simData.tabs : [];

      function activateTab(tabId, emitSound = true) {
        const chosen = tabs.find(t => String(t.id) === String(tabId)) || tabs[0];
        if (!chosen) return;
        tabBtns.forEach(btn => {
          btn.setAttribute('aria-selected', String(btn.dataset.simTab) === String(chosen.id) ? 'true' : 'false');
        });
        if (headlineEl) headlineEl.innerText = chosen.headline || '';
        if (takeawayEl) takeawayEl.innerText = chosen.takeaway || '';
        if (barsEl) {
          barsEl.innerHTML = (chosen.bars || [])
            .map(b => {
              const pct = Math.max(4, Math.min(100, Number(b.pct) || 50));
              return `<div class="sim-bar-row">
                <div class="sim-bar-meta">
                  <span class="sim-bar-name">${escapeHtml(String(b.name || ''))}</span>
                  <span class="sim-bar-val">${escapeHtml(String(b.value || ''))}</span>
                </div>
                <div class="sim-bar-track"><div class="sim-bar-fill" style="width:${pct}%"></div></div>
              </div>`;
            })
            .join('');
        }
        if (emitSound && HapticAudio && HapticAudio.tap) HapticAudio.tap();
      }

      tabBtns.forEach(btn => {
        btn.addEventListener('click', () => activateTab(btn.dataset.simTab, true));
      });
    });

    // 2. Interactive Pillar Filters, Inline Search & Dual-Lens Flip Cards
    document.querySelectorAll('[data-launch-deck]').forEach(deck => {
      const pillarBtns = Array.from(deck.querySelectorAll('[data-holo-pillar]'));
      const searchInput = deck.querySelector('[data-holo-search]');
      const flipAllBtn = deck.querySelector('[data-holo-flip-all]');
      const countEl = deck.querySelector('[data-holo-count]');
      const emptyEl = deck.querySelector('[data-holo-empty]');
      const gridEl = deck.querySelector('.holo-launch-grid');
      const tiles = Array.from(deck.querySelectorAll('.holo-launch-tile'));
      if (!tiles.length) return;

      let activePillar = 'all';
      let searchTerm = '';
      let allFlipped = false;

      function setTileFlipped(tile, flipped) {
        tile.classList.toggle('is-flipped', flipped);
        const frontEl = tile.querySelector('.holo-lens-front');
        const backEl = tile.querySelector('.holo-lens-back');
        const flipBtn = tile.querySelector('.holo-tile-flip-btn');
        if (frontEl) frontEl.hidden = flipped;
        if (backEl) backEl.hidden = !flipped;
        if (flipBtn) {
          flipBtn.setAttribute('aria-pressed', flipped ? 'true' : 'false');
          flipBtn.innerText = flipped ? '↺ Front Summary' : '↻ Architecture & Fix';
        }
      }

      function applyDeckFilter(emitSound = true) {
        const needle = searchTerm.trim().toLowerCase();
        runScopedTransition(gridEl, () => {
          let shown = 0;
          tiles.forEach(tile => {
            const p = tile.dataset.pillar || '';
            const blob = tile.dataset.search || '';
            const okPillar = activePillar === 'all' || p === activePillar;
            const okQuery = !needle || blob.includes(needle);
            const show = okPillar && okQuery;
            tile.hidden = !show;
            if (show) shown += 1;
          });
          if (countEl) countEl.innerText = `${shown} of ${tiles.length} Shown`;
          if (emptyEl) emptyEl.hidden = shown > 0;
        });
        if (emitSound && HapticAudio && HapticAudio.tap) HapticAudio.tap();
      }

      pillarBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          activePillar = btn.dataset.holoPillar || 'all';
          pillarBtns.forEach(b => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
          applyDeckFilter(true);
          if (STATE.activeKeynoteId) {
            STATE.activeKeynotePillar = activePillar;
            syncRouteToURL('replace');
          }
        });
      });

      if (searchInput) {
        searchInput.addEventListener('input', () => {
          searchTerm = searchInput.value || '';
          applyDeckFilter(false);
          if (STATE.activeKeynoteId) {
            STATE.activeKeynoteQuery = searchTerm;
            syncRouteToURL('replace');
          }
        });
      }

      tiles.forEach(tile => {
        const flipBtn = tile.querySelector('.holo-tile-flip-btn');
        if (flipBtn) {
          flipBtn.addEventListener('click', () => {
            const nextState = !tile.classList.contains('is-flipped');
            setTileFlipped(tile, nextState);
            if (HapticAudio && HapticAudio.tap) HapticAudio.tap();
          });
        }
      });

      if (flipAllBtn) {
        flipAllBtn.addEventListener('click', () => {
          allFlipped = !allFlipped;
          flipAllBtn.setAttribute('aria-pressed', allFlipped ? 'true' : 'false');
          flipAllBtn.innerText = allFlipped ? '↺ Show All Fronts' : '↻ Flip All';
          tiles.forEach(t => setTileFlipped(t, allFlipped));
          if (HapticAudio && HapticAudio.tap) HapticAudio.tap();
        });
      }

      deck._setDeckFilter = (nextPillar, nextQuery = '') => {
        const hasPillar = nextPillar === 'all' || pillarBtns.some(b => b.dataset.holoPillar === nextPillar);
        activePillar = hasPillar ? nextPillar : 'all';
        pillarBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.holoPillar === activePillar ? 'true' : 'false'));
        searchTerm = String(nextQuery || '');
        if (searchInput) searchInput.value = searchTerm;
        applyDeckFilter(false);
      };
    });

    window.reinventApplyLaunchDeckFilter = (panelEl, opts = {}) => {
      if (!panelEl) return;
      const deck = panelEl.querySelector('[data-launch-deck]');
      if (deck && typeof deck._setDeckFilter === 'function') {
        deck._setDeckFilter(opts.pillar || 'all', opts.query || '');
      }
    };
  }

  function applyRouteFromURL(isInitial = false) {
    STATE.isApplyingRoute = true;
    try {
      const params = new URLSearchParams(window.location.search);
      const rawHash = window.location.hash || '';
      const hashId = rawHash.startsWith('#') ? rawHash.slice(1) : '';
      const urlView = params.get('view');
      const urlYear = params.get('year');
      const urlLevel = params.get('level');
      const urlFamily = params.get('family');
      const urlCtrl = params.get('control');
      const urlPillar = params.get('pillar') || 'all';
      const urlQuery = params.get('q') || '';

      const hashStageMap = {
        'sec-keynotes': 'keynotes',
        'sec-announcements': 'broadcasts',
        'all-pattern-chapters': 'sessions'
      };
      const resolvedView = urlView || hashStageMap[hashId] || 'all';

      if (!isInitial || params.has('year')) {
        if (window.reinventSetYearFilter) window.reinventSetYearFilter(urlYear || 'all', false);
      }
      if (!isInitial || params.has('level')) {
        if (window.reinventSetLevelFilter) window.reinventSetLevelFilter(urlLevel || 'all', false);
      }
      if (!isInitial || params.has('family')) {
        if (window.reinventSetFamilyFilter) window.reinventSetFamilyFilter(urlFamily || 'all', false, false);
      }
      if (!isInitial || params.has('control')) {
        if (window.reinventSetControlModeFilter) window.reinventSetControlModeFilter(urlCtrl || 'all', false);
      }

      if (window.reinventSetStageView) {
        window.reinventSetStageView(resolvedView, false, false);
      }

      let targetEl = null;
      if (hashId) {
        try {
          targetEl = document.getElementById(decodeURIComponent(hashId));
        } catch (e) {
          targetEl = document.getElementById(hashId);
        }
      }

      const keynoteCard = targetEl && targetEl.classList.contains('keynote-card')
        ? targetEl
        : (targetEl ? targetEl.closest('.keynote-card') : null);

      if (keynoteCard && window.reinventOpenKeynoteSpotlight) {
        STATE.activePostHash = null;
        window.reinventOpenKeynoteSpotlight(keynoteCard, {
          pillar: urlPillar,
          query: urlQuery,
          skipHistory: true
        });
        return;
      }

      const spotlightModal = document.getElementById('keynote-spotlight-modal');
      if (spotlightModal && spotlightModal.open && window.reinventCloseKeynoteSpotlight) {
        STATE.activeKeynoteId = null;
        STATE.activeKeynotePillar = 'all';
        STATE.activeKeynoteQuery = '';
        window.reinventCloseKeynoteSpotlight(true, { skipHistory: true });
      }

      if (targetEl && !hashStageMap[hashId]) {
        STATE.activePostHash = `#${targetEl.id}`;
        ensureChapterExpanded(targetEl, true);
      } else {
        STATE.activePostHash = null;
        if (!isInitial && resolvedView === 'all') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    } finally {
      STATE.isApplyingRoute = false;
    }
  }

  function initPillarStageDrawers() {
    const drawers = Array.from(document.querySelectorAll('.pillar-stage-drawer'));
    if (!drawers.length) return;
    const soloBtns = Array.from(document.querySelectorAll('[data-solo-stage]'));
    const batchBtns = Array.from(document.querySelectorAll('[data-batch-scope]'));
    let suppressToggleAudio = false;

    function syncSoloButtons() {
      drawers.forEach(d => {
        const key = d.dataset.pillarDrawer;
        const isSolo = d.open && drawers.every(other => other === d || !other.open);
        const btn = document.querySelector(`[data-solo-stage="${key}"]`);
        if (btn) {
          btn.setAttribute('aria-pressed', isSolo ? 'true' : 'false');
          btn.innerText = isSolo ? '⊞ Show All 3 Sections' : '🎯 Focus Section';
        }
      });
    }

    drawers.forEach(d => {
      d.addEventListener('toggle', () => {
        syncSoloButtons();
        if (d.open) {
          triggerDiagramRenders(d);
          if (!suppressToggleAudio && HapticAudio && HapticAudio.expand) HapticAudio.expand();
        } else if (!suppressToggleAudio && HapticAudio && HapticAudio.collapse) {
          HapticAudio.collapse();
        }
      });
    });

    soloBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetKey = btn.dataset.soloStage;
        const targetDrawer = drawers.find(d => d.dataset.pillarDrawer === targetKey);
        if (!targetDrawer) return;
        const alreadySolo = targetDrawer.open && drawers.every(d => d === targetDrawer || !d.open);

        suppressToggleAudio = true;
        if (alreadySolo) {
          drawers.forEach(d => {
            d.open = true;
          });
        } else {
          drawers.forEach(d => {
            d.open = d === targetDrawer;
          });
        }
        suppressToggleAudio = false;
        syncSoloButtons();
        if (HapticAudio && HapticAudio.tap) HapticAudio.tap();

        const headerEl = document.querySelector('.header-glass');
        const headerHeight = (headerEl ? headerEl.offsetHeight : 64) + 14;
        const topY = window.pageYOffset + targetDrawer.getBoundingClientRect().top - headerHeight;
        window.scrollTo({ top: Math.max(0, topY), behavior: 'smooth' });
      });
    });

    batchBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const scope = btn.dataset.batchScope;
        const action = btn.dataset.batchAction;
        const expand = action === 'expand';
        const rootSelector = scope === 'broadcasts' ? '#sec-announcements' : '#all-pattern-chapters';
        const cardsSelector = scope === 'broadcasts' ? '.broadcast-card:not(.keynote-card)' : '.pattern-chapter';
        const rootEl = document.querySelector(rootSelector);
        if (!rootEl) return;

        STATE.isBatchExpanding = true;
        rootEl.querySelectorAll(cardsSelector).forEach(card => {
          setPostExpanded(card, expand);
        });
        if (scope === 'sessions') {
          rootEl.querySelectorAll('.problem-card, .md-details').forEach(det => {
            det.open = expand;
          });
        }
        setTimeout(() => {
          STATE.isBatchExpanding = false;
          if (expand) triggerDiagramRenders(rootEl);
        }, 50);

        if (HapticAudio) {
          if (expand && HapticAudio.expand) HapticAudio.expand();
          else if (!expand && HapticAudio.collapse) HapticAudio.collapse();
        }
      });
    });

    syncSoloButtons();
  }

  function initSharePopovers() {
    const sampleUrl = `${window.location.origin}${window.location.pathname || '/'}`;
    const canNativeShare = typeof navigator !== 'undefined'
      && typeof navigator.share === 'function'
      && (typeof navigator.canShare !== 'function' || (() => {
        try {
          return navigator.canShare({ title: document.title, url: sampleUrl });
        } catch (err) {
          return true;
        }
      })());
    const hasAnchorPos = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('position-area', 'block-end');

    document.querySelectorAll('.share-native-btn').forEach(btn => {
      btn.hidden = !canNativeShare;
    });

    function resolveShareUrl(anchorHash) {
      const hash = anchorHash && anchorHash.startsWith('#') ? anchorHash : `#${anchorHash || ''}`;
      if (hash && (STATE.activeKeynoteId === hash.slice(1) || window.location.hash === hash)) {
        return window.location.href;
      }
      const base = `${window.location.origin}${window.location.pathname || '/'}`;
      return `${base}${hash}`;
    }

    function closeSharePopover(popId) {
      const popEl = popId ? document.getElementById(popId) : null;
      if (popEl && typeof popEl.hidePopover === 'function') {
        try {
          popEl.hidePopover();
        } catch (err) {}
      }
    }

    document.querySelectorAll('.share-popover-panel').forEach(panel => {
      panel.addEventListener('toggle', e => {
        const trigger = document.getElementById(`${panel.id}-trig`);
        const open = e.newState === 'open';
        if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');

        if (open && !hasAnchorPos && trigger) {
          const trigRect = trigger.getBoundingClientRect();
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const panelWidth = Math.min(280, vw - 16);
          panel.style.width = `${panelWidth}px`;
          const estHeight = panel.offsetHeight || 200;
          const left = Math.max(8, Math.min(trigRect.left, vw - panelWidth - 8));
          const fitsBelow = trigRect.bottom + 6 + estHeight <= vh - 8;
          const top = fitsBelow
            ? trigRect.bottom + 6
            : Math.max(8, trigRect.top - estHeight - 6);
          panel.style.left = `${left}px`;
          panel.style.top = `${top}px`;
        }
      });
    });

    document.addEventListener('click', async e => {
      const nativeShareBtn = e.target.closest('[data-native-share]');
      if (nativeShareBtn) {
        const popId = nativeShareBtn.dataset.shareClose;
        const feedbackBtn = (popId && document.getElementById(`${popId}-trig`)) || nativeShareBtn;
        const url = resolveShareUrl(nativeShareBtn.dataset.nativeShare);
        const payload = {
          title: nativeShareBtn.dataset.shareTitle || document.title,
          text: nativeShareBtn.dataset.shareText || '',
          url
        };

        if (canNativeShare) {
          // Call navigator.share synchronously before closing the popover to preserve user activation.
          try {
            const sharePromise = navigator.share(payload);
            closeSharePopover(popId);
            await sharePromise;
            if (window.reinventAnnounceStatus) {
              window.reinventAnnounceStatus('Opened system share sheet');
            }
          } catch (err) {
            closeSharePopover(popId);
            if (!err || err.name !== 'AbortError') {
              if (window.reinventCopyText) {
                await window.reinventCopyText(feedbackBtn, url, 'Live route URL (System Share unavailable)');
              }
            }
          }
        } else {
          closeSharePopover(popId);
          if (window.reinventCopyText) {
            await window.reinventCopyText(feedbackBtn, url, 'Live route URL');
          }
        }
        return;
      }

      const closeTargetBtn = e.target.closest('[data-share-close]');
      const copyLinkBtn = e.target.closest('[data-share-copy-link]');

      if (copyLinkBtn) {
        const popId = copyLinkBtn.dataset.shareClose;
        const feedbackBtn = (popId && document.getElementById(`${popId}-trig`)) || copyLinkBtn;
        const url = resolveShareUrl(copyLinkBtn.dataset.shareCopyLink);
        closeSharePopover(popId);
        if (window.reinventCopyText) {
          await window.reinventCopyText(feedbackBtn, url, 'Live route URL');
        }
        return;
      }

      if (closeTargetBtn) {
        closeSharePopover(closeTargetBtn.dataset.shareClose);
      }
    });
  }

  function initArtifactViewerModal() {
    const modal = document.getElementById('artifact-viewer-modal');
    if (!modal) return;

    const closeBtn = document.getElementById('artifact-viewer-close');
    const copyBtn = document.getElementById('artifact-copy-btn');
    const wrapBtn = document.getElementById('artifact-wrap-btn');
    const wrapLabel = document.getElementById('artifact-wrap-label');
    const findToggleBtn = document.getElementById('artifact-find-toggle');
    const findBar = document.getElementById('artifact-find-bar');
    const findInput = document.getElementById('artifact-find-input');
    const findCount = document.getElementById('artifact-find-count');
    const findPrev = document.getElementById('artifact-find-prev');
    const findNext = document.getElementById('artifact-find-next');
    const findClose = document.getElementById('artifact-find-close');
    const iconEl = document.getElementById('artifact-viewer-icon');
    const filenameEl = document.getElementById('artifact-viewer-filename');
    const subtitleEl = document.getElementById('artifact-viewer-subtitle');
    const langBadge = document.getElementById('artifact-lang-badge');
    const linesBadge = document.getElementById('artifact-lines-badge');
    const sizeBadge = document.getElementById('artifact-size-badge');
    const modeBadge = document.getElementById('artifact-mode-pill');
    const modeControl = document.getElementById('artifact-mode-control');
    const modeBtns = Array.from(document.querySelectorAll('[data-viewer-mode]'));
    const mdPane = document.getElementById('artifact-viewer-markdown');
    const codeContainer = document.getElementById('artifact-viewer-code-container');
    const codeBlockEl = document.getElementById('artifact-viewer-code');
    const bodyEl = document.getElementById('artifact-viewer-body');
    const codePre = codeContainer ? codeContainer.querySelector('.code-content-pre') : null;

    let copyPayloads = {};
    let previewHtmls = {};
    try {
      copyPayloads = JSON.parse(document.getElementById('portal-copy-payloads')?.textContent || '{}');
    } catch (e) {}
    try {
      previewHtmls = JSON.parse(document.getElementById('portal-preview-htmls')?.textContent || '{}');
    } catch (e) {}

    let activeState = {
      rawText: '',
      renderedHtml: '',
      lang: 'markdown',
      mode: 'preview',
      wrap: true,
      findMatches: [],
      findIdx: -1
    };

    function renderRawCodePane() {
      const text = activeState.rawText || '';
      if (codeBlockEl) {
        const lang = (activeState.lang || 'plaintext').toLowerCase();
        const validLang = window.hljs && lang && window.hljs.getLanguage && window.hljs.getLanguage(lang);
        let highlighted = escapeHtml(text);
        if (window.hljs) {
          try {
            highlighted = validLang
              ? window.hljs.highlight(text, { language: lang, ignoreIllegals: true }).value
              : window.hljs.highlightAuto(text).value;
          } catch (e) {
            highlighted = escapeHtml(text);
          }
        }
        const safeLines = splitHighlightedIntoSafeLines(highlighted);
        codeBlockEl.className = `hljs ${validLang ? `language-${lang}` : ''}`;
        codeBlockEl.innerHTML = safeLines
          .map((lineHtml, idx) => `<span class="code-line" id="artifact-code-line-${idx + 1}" data-line="${idx + 1}"><span class="code-line-src">${lineHtml || ' '}</span></span>`)
          .join('');
      }
      if (codePre) {
        codePre.classList.toggle('wrap-code', activeState.wrap);
      }
    }

    function applyViewerMode(nextMode) {
      const hasPreview = Boolean(activeState.renderedHtml);
      const mode = hasPreview && nextMode === 'preview' ? 'preview' : 'raw';
      activeState.mode = mode;

      if (modeControl) {
        modeControl.hidden = !hasPreview;
      }
      modeBtns.forEach(btn => {
        const isActive = btn.dataset.viewerMode === mode;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      if (mode === 'preview' && mdPane && codeContainer) {
        mdPane.hidden = false;
        codeContainer.hidden = true;
        if (wrapBtn) wrapBtn.hidden = true;
        mdPane.innerHTML = activeState.renderedHtml;
        highlightCodeBlocks(mdPane);
        if (window.renderMathInElement) {
          try {
            window.renderMathInElement(mdPane, {
              delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '\\(', right: '\\)', display: false }
              ],
              throwOnError: false
            });
          } catch (e) {}
        }
        if (modeBadge) modeBadge.innerText = '● Rendered View';
      } else if (mdPane && codeContainer) {
        mdPane.hidden = true;
        codeContainer.hidden = false;
        if (wrapBtn) wrapBtn.hidden = false;
        renderRawCodePane();
        if (modeBadge) modeBadge.innerText = hasPreview ? '● Raw Source' : '● Syntax Highlighted';
      }
      if (bodyEl) bodyEl.scrollTop = 0;
      if (findBar && !findBar.hidden) runFindInViewer();
    }

    function clearFindHighlights() {
      document.querySelectorAll('#artifact-viewer-body .code-line.line-find-hit, #artifact-viewer-body .line-find-active').forEach(el => {
        el.classList.remove('line-find-hit', 'line-find-active');
      });
      activeState.findMatches = [];
      activeState.findIdx = -1;
      if (findCount) findCount.innerText = '0 of 0';
    }

    function focusMatchAt(idx) {
      const total = activeState.findMatches.length;
      if (!total) return;
      activeState.findMatches.forEach(el => el.classList.remove('line-find-active'));
      activeState.findIdx = ((idx % total) + total) % total;
      const target = activeState.findMatches[activeState.findIdx];
      target.classList.add('line-find-active');
      target.scrollIntoView({ block: 'center', behavior: 'smooth' });
      if (findCount) findCount.innerText = `${activeState.findIdx + 1} of ${total}`;
    }

    function runFindInViewer() {
      clearFindHighlights();
      const needle = (findInput?.value || '').trim().toLowerCase();
      if (!needle) return;
      const container = activeState.mode === 'preview' ? mdPane : codeBlockEl;
      if (!container) return;
      const candidates = activeState.mode === 'preview'
        ? Array.from(container.querySelectorAll('p, li, h1, h2, h3, h4, pre, td, blockquote'))
        : Array.from(container.querySelectorAll('.code-line'));
      const hits = candidates.filter(el => (el.textContent || '').toLowerCase().includes(needle));
      hits.forEach(el => el.classList.add('line-find-hit'));
      activeState.findMatches = hits;
      if (hits.length) focusMatchAt(0);
    }

    function openArtifactViewer({ icon, filename, title, lang, rawText, renderedHtml }) {
      activeState.rawText = rawText || '';
      activeState.renderedHtml = renderedHtml || '';
      activeState.lang = lang || 'markdown';

      const lineCount = activeState.rawText ? activeState.rawText.split('\n').length : 0;
      const bytes = new Blob([activeState.rawText]).size;
      const kbStr = bytes >= 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${bytes} B`;

      if (iconEl) iconEl.textContent = icon || (activeState.lang === 'python' ? '🐍' : '🤖');
      if (filenameEl) filenameEl.textContent = filename || 'artifact.md';
      if (subtitleEl) subtitleEl.textContent = title || 'Formatted Content & Source Preview';
      if (langBadge) langBadge.textContent = activeState.lang.toUpperCase();
      if (linesBadge) linesBadge.textContent = `${lineCount.toLocaleString()} ${lineCount === 1 ? 'line' : 'lines'}`;
      if (sizeBadge) sizeBadge.textContent = kbStr;

      if (findBar) findBar.hidden = true;
      clearFindHighlights();
      applyViewerMode(activeState.renderedHtml ? 'preview' : 'raw');

      if (!modal.open) {
        modal.showModal();
      }
      if (HapticAudio && HapticAudio.theaterOpen) HapticAudio.theaterOpen();
    }

    document.addEventListener('click', e => {
      const payloadBtn = e.target.closest('[data-preview-payload]');
      if (payloadBtn) {
        const key = payloadBtn.dataset.previewPayload;
        const htmlKey = payloadBtn.dataset.previewHtml;
        const rawText = copyPayloads[key] || '';
        const renderedHtml = htmlKey ? (previewHtmls[htmlKey] || '') : '';
        openArtifactViewer({
          icon: payloadBtn.dataset.previewFilename?.includes('.brief.') ? '📋' : '🤖',
          filename: payloadBtn.dataset.previewFilename || 'AGENTS.md',
          title: payloadBtn.dataset.previewTitle || 'AI Coding Rules',
          lang: payloadBtn.dataset.previewLang || 'markdown',
          rawText,
          renderedHtml
        });
        return;
      }

      const codePreviewBtn = e.target.closest('[data-preview-code]');
      if (codePreviewBtn) {
        const box = codePreviewBtn.closest('.dna-skeleton-box');
        const codeEl = box ? box.querySelector('pre code') : null;
        if (!codeEl) return;
        const langClass = Array.from(codeEl.classList).find(c => c.startsWith('language-'));
        const lang = codePreviewBtn.dataset.previewLang || (langClass ? langClass.replace('language-', '') : 'python');
        openArtifactViewer({
          icon: lang === 'python' ? '🐍' : '💻',
          filename: codePreviewBtn.dataset.previewFilename || `baseline.${lang}`,
          title: codePreviewBtn.dataset.previewTitle || 'Reference Implementation',
          lang,
          rawText: codeEl.textContent.trim(),
          renderedHtml: ''
        });
      }
    });

    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        applyViewerMode(btn.dataset.viewerMode);
        if (HapticAudio && HapticAudio.tap) HapticAudio.tap();
      });
    });

    if (wrapBtn) {
      wrapBtn.addEventListener('click', () => {
        activeState.wrap = !activeState.wrap;
        wrapBtn.setAttribute('aria-pressed', activeState.wrap ? 'true' : 'false');
        if (wrapLabel) {
          wrapLabel.innerText = activeState.wrap ? 'Wrap: On' : 'Wrap: Off';
        }
        if (codePre) codePre.classList.toggle('wrap-code', activeState.wrap);
        if (HapticAudio && HapticAudio.tap) HapticAudio.tap();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        if (window.reinventCopyText) {
          await window.reinventCopyText(copyBtn, activeState.rawText, filenameEl?.textContent || 'Source');
        }
      });
    }

    if (findToggleBtn && findBar && findInput) {
      findToggleBtn.addEventListener('click', () => {
        findBar.hidden = !findBar.hidden;
        if (!findBar.hidden) {
          findInput.focus();
          runFindInViewer();
        } else {
          clearFindHighlights();
        }
      });
      findInput.addEventListener('input', runFindInViewer);
      findInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          focusMatchAt(activeState.findIdx + (e.shiftKey ? -1 : 1));
        } else if (e.key === 'Escape') {
          findBar.hidden = true;
          clearFindHighlights();
        }
      });
      findPrev?.addEventListener('click', () => focusMatchAt(activeState.findIdx - 1));
      findNext?.addEventListener('click', () => focusMatchAt(activeState.findIdx + 1));
      findClose?.addEventListener('click', () => {
        findBar.hidden = true;
        clearFindHighlights();
      });
    }

    document.addEventListener('keydown', e => {
      if (modal.open && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        if (findBar && findInput) {
          findBar.hidden = false;
          findInput.focus();
          runFindInViewer();
        }
      }
    });

    const closeModal = () => {
      if (modal.open) modal.close();
      if (HapticAudio && HapticAudio.collapse) HapticAudio.collapse();
    };
    closeBtn?.addEventListener('click', closeModal);
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = e => {
        const r = modal.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOut = false;
      modal.addEventListener('pointerdown', e => { pressedOut = outside(e); });
      modal.addEventListener('pointerup', e => { if (pressedOut && outside(e)) closeModal(); });
    }
    modal.addEventListener('close', () => {
      modal.returnValue = '';
      clearFindHighlights();
    });
  }

  function initRouteSync() {
    applyRouteFromURL(true);
    window.addEventListener('popstate', () => applyRouteFromURL(false));
    window.addEventListener('hashchange', () => applyRouteFromURL(false));
  }

  // ---------------------------------------------------------------------------
  // INITIALIZATION
  // ---------------------------------------------------------------------------
  function initAll() {
    STATE.isApplyingRoute = true;
    initThemeEngine();
    initHaloEngine();
    initCopySystem();
    initSharePopovers();
    initArtifactViewerModal();
    initFeedFilters();
    initYearAndDensityControls();
    initStageWorkspaceSwitcher();
    initCollapsibleChapters();
    initPillarStageDrawers();
    initKeynoteSpotlightOverlay();
    initKeynoteStudios();
    initSearchModal();
    initSiftSimulator();
    initZoomableCanvases();
    initLazyRenderers();
    initScrollSpy();
    initDynamicZoomEngine();
    initRouteSync();

    console.log('%c 🌌 RE:INVENT COMMAND DECK — Activated ', 'background:#00f2fe;color:#03020a;font-weight:bold;padding:4px 8px;border-radius:4px;');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
