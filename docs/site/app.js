/**
 * ==============================================================================
 * AWS RE:INVENT LIVING DOCUMENTATION PORTAL — CLIENT-SIDE RUNTIME ENGINE (app.js)
 * Single-Stage Vision 2500 Editorial Deck: Sticky HUD Navigation, Unified Filters,
 * Collapsible Broadcasts & Sessions, Cmd+K Search, Focus Mode, Dynamic Zoom Fit,
 * Lazy Mermaid/KaTeX Engine, and Web Audio Telemetry.
 * ==============================================================================
 */

(function () {
  'use strict';

  // Global UI State (Blog-First Defaults: Quiet Audio OFF, Multi-Open Posts)
  const STATE = {
    theme: localStorage.getItem('reinvent_theme') || 'liquid',
    activeYear: localStorage.getItem('reinvent_active_year') || 'all',
    activeLevel: localStorage.getItem('reinvent_active_level') || 'all',
    activeFamily: null,
    activeControlMode: null,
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

    // 0. Ensure any active Year, Level, Family or Governance filter does not conceal the deep-linked target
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

    // 1. Expand target Broadcast or Session post (respecting Focus Mode)
    const targetPost = targetEl.closest('.broadcast-card, .pattern-chapter')
      || (targetEl.matches('.broadcast-card, .pattern-chapter') ? targetEl : null);
    if (targetPost) {
      if (STATE.isFocusMode) {
        document.querySelectorAll('.broadcast-card, .pattern-chapter').forEach(p => {
          if (p !== targetPost) setPostExpanded(p, false);
        });
      }
      setPostExpanded(targetPost, true);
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
    const allPosts = Array.from(document.querySelectorAll('.broadcast-card, .pattern-chapter'));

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

    // Accessible click triggers for Broadcast & Session post headers
    document.querySelectorAll('.post-expand-trigger, .chapter-expand-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const postEl = trigger.closest('.broadcast-card, .pattern-chapter');
        if (!postEl) return;

        const willOpen = postEl.classList.contains('is-collapsed');
        if (willOpen) {
          if (STATE.isFocusMode) {
            allPosts.forEach(p => {
              if (p !== postEl) setPostExpanded(p, false);
            });
          }
          setPostExpanded(postEl, true);
          HapticAudio.expand();
        } else {
          setPostExpanded(postEl, false);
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

    // Handle deep links or initial open
    handleInitialDeepLink();
  }

  function handleInitialDeepLink() {
    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      try {
        const targetEl = document.querySelector(hash);
        if (targetEl) {
          ensureChapterExpanded(targetEl, true);
          return;
        }
      } catch (e) {}
    }
    // If no deep link, keep all chapters and sidebar groups collapsed by default!
    // The user initiates interaction or scrolls to dynamically expand.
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
        performCopy(payloadBtn, text, hint);
        return;
      }
      const codeBtn = e.target.closest('.copy-btn');
      if (codeBtn) {
        const box = codeBtn.closest('.dna-skeleton-box');
        const codeEl = box ? box.querySelector('pre code') : null;
        if (codeEl) {
          performCopy(codeBtn, codeEl.innerText.trim(), 'Code snippet');
        }
      }
    });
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
      if (window.reinventApplyFilters) window.reinventApplyFilters();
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
    const broadcasts = Array.from(document.querySelectorAll('.broadcast-card'));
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

      let visibleLaunches = 0;
      let visibleSessions = 0;
      let visibleDiagrams = document.getElementById('mermaid-diagram-master-flowchart') ? 1 : 0;
      const visibleYears = new Set();
      const famSessionCounts = {};
      const famBriefCounts = {};
      const levelSessionCounts = {};
      const levelBriefCounts = {};

      broadcasts.forEach(card => {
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
          visibleLaunches += 1;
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

      document.querySelectorAll('[data-family-count]').forEach(el => {
        const fam = el.getAttribute('data-family-count');
        el.innerText = String(famSessionCounts[fam] || 0);
      });
      document.querySelectorAll('[data-family-radar-count]').forEach(el => {
        const fam = el.getAttribute('data-family-radar-count');
        const sc = famSessionCounts[fam] || 0;
        const bc = famBriefCounts[fam] || 0;
        el.innerText = `${sc} ${sc === 1 ? 'Session' : 'Sessions'} · ${bc} ${bc === 1 ? 'Brief' : 'Briefs'}`;
      });
      radarCards.forEach(card => {
        const fam = card.dataset.familyCard || '';
        const total = (famSessionCounts[fam] || 0) + (famBriefCounts[fam] || 0);
        card.classList.toggle('is-empty-domain', total === 0);
        card.setAttribute('aria-pressed', activeFam === fam ? 'true' : 'false');
      });

      levelRows.forEach(row => {
        const lvl = row.dataset.levelRow || '';
        const sc = levelSessionCounts[lvl] || 0;
        const bc = levelBriefCounts[lvl] || 0;
        const badge = row.querySelector(`[data-level-match-count="${lvl}"]`);
        if (badge) {
          badge.innerText = `${sc} ${sc === 1 ? 'Session' : 'Sessions'} · ${bc} ${bc === 1 ? 'Brief' : 'Briefs'}`;
        }
        row.classList.toggle('is-empty-level', sc + bc === 0);
        row.classList.toggle('is-active-level', activeLevel === lvl);
        row.setAttribute('aria-pressed', activeLevel === lvl ? 'true' : 'false');
      });

      const hudLaunches = document.getElementById('hud-broadcasts-count');
      const hudSessions = document.getElementById('hud-sessions-count');
      const brTag = document.getElementById('broadcasts-count-tag');
      const ssTag = document.getElementById('sessions-count-tag');
      const mastheadPill = document.getElementById('masthead-summary-pill');

      if (hudLaunches) hudLaunches.innerText = String(visibleLaunches);
      if (hudSessions) hudSessions.innerText = String(visibleSessions);
      if (brTag) brTag.innerText = `${visibleLaunches} ${visibleLaunches === 1 ? 'Brief' : 'Briefs'} · Click Title to Expand`;
      if (ssTag) ssTag.innerText = `${visibleSessions} ${visibleSessions === 1 ? 'Workbench' : 'Workbenches'} · Deep-Dive Proof`;
      if (mastheadPill) {
        const yrCount = visibleYears.size || (activeYear === 'all' ? 0 : 1);
        mastheadPill.innerText = `${yrCount} ${yrCount === 1 ? 'Year' : 'Years'} · ${visibleLaunches} ${visibleLaunches === 1 ? 'Brief' : 'Briefs'} · ${visibleSessions} ${visibleSessions === 1 ? 'Session' : 'Sessions'} · ${visibleDiagrams} Diagrams`;
      }

      const hasActiveFilter = activeYear !== 'all' || activeLevel !== 'all' || Boolean(activeFam) || Boolean(activeCtrl);
      if (heroResetBtn) {
        heroResetBtn.hidden = !hasActiveFilter;
      }

      if (overviewSlicePill) {
        const yrLabel = activeYear === 'all' ? 'All Years' : activeYear;
        const lvlLabel = activeLevel === 'all' ? 'All Levels' : (activeLevel === 'L000' ? 'Keynotes' : activeLevel);
        const parts = [yrLabel, lvlLabel];
        if (activeFam) parts.push(activeFam);
        if (activeCtrl) parts.push(activeCtrl);
        parts.push(`${visibleSessions} ${visibleSessions === 1 ? 'Session' : 'Sessions'}`);
        parts.push(`${visibleLaunches} ${visibleLaunches === 1 ? 'Brief' : 'Briefs'}`);
        overviewSlicePill.innerText = parts.join(' · ');
      }

      if (familiesDomainStatus) {
        if (!hasActiveFilter) {
          familiesDomainStatus.innerText = 'Domain Matrix · Live Filtered Counts';
        } else if (activeFam) {
          familiesDomainStatus.innerText = `${activeFam} Active · ${visibleSessions} Sessions · ${visibleLaunches} Briefs`;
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
          visibleSessions,
          visibleLaunches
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
      if (playSound && HapticAudio && HapticAudio.tap) HapticAudio.tap();
    }

    function setControlModeFilter(ctrl, playSound = true) {
      STATE.activeControlMode = (!ctrl || ctrl === 'all') ? null : ctrl;
      applyFilters();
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
      if (!link) return;
      const href = link.getAttribute('href');
      if (href && href !== '#' && href.length > 1) {
        const targetEl = document.querySelector(href);
        if (targetEl) {
          e.preventDefault();
          navigateToTarget(targetEl);
          if (history.pushState) {
            history.pushState(null, null, href);
          }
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
      resultsContainer.innerHTML = '<div style="padding:16px;color:var(--text-dim);font-size:0.85rem;text-align:center;">Type to search AWS re:Invent sessions, tracks, services &amp; playbooks...</div>';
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

      const announcements = manifest.announcements || [];
      const chapters = manifest.sessions || manifest.patterns || [];
      const topics = manifest.topics || manifest.problems || [];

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
      const sessionMatches = matches.filter(r => r.kind === 'Session Deep Dive');
      const briefMatches = matches.filter(r => r.kind === 'Launch Broadcast');

      if (!filterCtx.hasActiveFilter && sessionMatches.length > 0 && heroMermaid && heroMermaid.dataset.ssrMermaidCode) {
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

      const rootHead = filterCtx.hasActiveFilter ? '🔍 Filtered Slice' : '🎯 Curated Corpus';
      const sc = sessionMatches.length;
      const bc = briefMatches.length;
      const sWord = sc === 1 ? 'Session' : 'Sessions';
      const bWord = bc === 1 ? 'Brief' : 'Briefs';
      const primary = (sc > 0 ? sessionMatches : briefMatches).slice(0, 6);
      const totalPrimary = sc > 0 ? sc : bc;

      const lines = [
        'flowchart LR',
        `    ROOT["${rootHead}<br/>(${sc} ${sWord} · ${bc} ${bWord})"]`
      ];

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

      if (totalPrimary > primary.length) {
        lines.push(`    MORE(["+${totalPrimary - primary.length} More Matching Talks in List ↓"])`);
        lines.push('    ROOT --> MORE');
      }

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

      const sessionMatches = matches.filter(r => r.kind === 'Session Deep Dive');
      const briefMatches = matches.filter(r => r.kind === 'Launch Broadcast');
      const sc = sessionMatches.length;
      const bc = briefMatches.length;

      if (sliceBadge) {
        sliceBadge.innerText = hasActiveFilter
          ? `${matches.length} ${matches.length === 1 ? 'Match' : 'Matches'} · Live Synced Slice`
          : 'Synced w/ Feed Filters';
      }

      if (matches.length > 0) {
        const top = sessionMatches[0] || matches[0];
        const lvlTxt = top.levelLabel || (top.level === 'L000' ? 'Keynote (No Level)' : top.level);
        patternName.innerText = `${top.title} (${sc} ${sc === 1 ? 'Session' : 'Sessions'} · ${bc} ${bc === 1 ? 'Brief' : 'Briefs'} matched)`;
        familyPill.innerText = `${top.familyIcon || '☁️'} ${top.year} · ${top.family} · ${lvlTxt}`;
        mantraText.innerText = top.summary || '';

        if (matchListEl) {
          matchListEl.innerHTML = matches
            .map(m => {
              const kindBadge = m.kind === 'Session Deep Dive' ? '🔬 Workbench' : '📣 Brief';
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
          familyVal === 'all' ? 'All Cloud Domains' : familyVal,
          controlVal === 'all' ? 'All Governance Modes' : controlVal,
          levelVal === 'all' ? 'All Levels' : (levelVal === 'L000' ? 'Keynotes' : levelVal)
        ].join(' · ');

        patternName.innerText = 'No published talk matches this exact filter slice yet';
        familyPill.innerText = activeDescriptor;
        mantraText.innerText = 'No curated session workbench or launch brief combines all selected constraints. Relax a selector above or reset all filters to inspect the live deck.';
        if (matchListEl) {
          matchListEl.innerHTML = '<div class="sift-match-empty"><span>Empty Intersection: Clear any dimension above or click <strong>↺ Reset All</strong> to restore curated sessions and launch briefs.</span></div>';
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
        synthesisTitle.innerText = `${prefix} — ${sc} ${sc === 1 ? 'Session' : 'Sessions'} · ${bc} ${bc === 1 ? 'Brief' : 'Briefs'}`;
      }
      if (synthesisCaption) {
        if (hasActiveFilter) {
          const activeParts = [];
          if (yearVal !== 'all') activeParts.push(yearVal);
          if (familyVal !== 'all') activeParts.push(familyVal);
          if (levelVal !== 'all') activeParts.push(levelVal === 'L000' ? 'Keynotes' : levelVal);
          if (controlVal !== 'all') activeParts.push(controlVal);
          synthesisCaption.innerText = `Live synthesis scoped to: ${activeParts.join(' · ')} (${sc} ${sc === 1 ? 'Session' : 'Sessions'}, ${bc} ${bc === 1 ? 'Brief' : 'Briefs'})`;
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

  function triggerDiagramRenders(container) {
    renderVisibleDiagrams(container);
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

    // Initial render pass for diagrams within viewport
    renderVisibleDiagrams();

    // Trigger render when details accordions open (guarded against batch expansion freeze)
    document.querySelectorAll('.problem-card, .theory-details, .md-details').forEach(details => {
      details.addEventListener('toggle', () => {
        if (details.open && !STATE.isBatchExpanding) {
          triggerDiagramRenders(details);
        }
      });
    });

    // 2. KaTeX Mathematical Typesetting
    if (window.renderMathInElement) {
      renderMathInElement(document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 12. SINGLE-STAGE SCROLLSPY & FLOATING BACK-TO-TOP
  // ---------------------------------------------------------------------------
  function initScrollSpy() {
    const backToTopBtn = document.getElementById('floating-back-to-top');
    const broadcastsSection = document.getElementById('sec-announcements');
    const sessionsSection = document.getElementById('all-pattern-chapters');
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

      if (STATE.isProgrammaticScroll) return;

      const headerHeight = 84;
      const inSessions = sessionsSection && sessionsSection.getBoundingClientRect().top <= headerHeight + 80;
      const inBroadcasts = !inSessions && broadcastsSection && broadcastsSection.getBoundingClientRect().top <= headerHeight + 180;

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
  // INITIALIZATION
  // ---------------------------------------------------------------------------
  function initAll() {
    initThemeEngine();
    initHaloEngine();
    initCopySystem();
    initFeedFilters();
    initYearAndDensityControls();
    initCollapsibleChapters();
    initSearchModal();
    initSiftSimulator();
    initZoomableCanvases();
    initLazyRenderers();
    initScrollSpy();
    initDynamicZoomEngine();

    console.log('%c ☁️ AWS RE:INVENT COMMAND DECK — Activated ', 'background:#00f2fe;color:#03020a;font-weight:bold;padding:4px 8px;border-radius:4px;');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
