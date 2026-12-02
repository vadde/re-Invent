/**
 * ==============================================================================
 * AWS RE:INVENT LIVING DOCUMENTATION PORTAL — CLIENT-SIDE RUNTIME ENGINE (app.js)
 * Modern Day UI/UX: Liquid Glass, Draggable Resizer, Mobile Drawer, Cmd+K Search,
 * Bi-Directional Synchrony, Focus Mode, Collapsible Chapters, Dynamic Chevrons,
 * Architecture Radar, Lazy Mermaid/KaTeX Engine, and Web Audio Telemetry.
 * ==============================================================================
 */

(function () {
  'use strict';

  // Global UI State
  const STATE = {
    theme: localStorage.getItem('reinvent_theme') || 'liquid',
    activeYear: localStorage.getItem('reinvent_active_year') || 'all',
    activeLevel: localStorage.getItem('reinvent_active_level') || 'all',
    activeFamily: null,
    density: localStorage.getItem('reinvent_density') || 'architect',
    sidebarWidth: parseInt(localStorage.getItem('reinvent_sidebar_width'), 10) || 330,
    isSidebarCollapsed: localStorage.getItem('reinvent_sidebar_collapsed') === 'true',
    audioEnabled: localStorage.getItem('reinvent_audio_enabled') !== 'false', // Default ON for tactile haptic feedback
    zoomLevel: parseFloat(localStorage.getItem('reinvent_content_zoom')) || 1.0,
    isFitMode: localStorage.getItem('reinvent_content_fit') === 'true',
    isFocusMode: true, // Default to Focus Mode (one expanded chapter at a time)
    isBatchExpanding: false, // Prevents synchronous batch render freeze
    manifest: null,
    searchActiveIndex: -1,
    searchResults: [],
    isProgrammaticScroll: false,
    programmaticScrollTimer: null,
    focalAnchor: null // Persistent focal reading anchor across zoom/fit sessions
  };
  window.STATE = STATE;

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
  // 4. INTERACTIVE DRAGGABLE SIDEBAR RESIZER STANDARD
  // ---------------------------------------------------------------------------
  function initSidebarResizer() {
    const resizer = document.getElementById('sidebar-resizer');
    const sidebar = document.getElementById('main-sidebar');
    if (!resizer || !sidebar) return;

    const MIN_WIDTH = 240;
    const MAX_WIDTH = 560;
    const DEFAULT_WIDTH = 330;

    const clampedWidth = Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, STATE.sidebarWidth));
    document.documentElement.style.setProperty('--sidebar-width', `${clampedWidth}px`);

    let isResizing = false;

    resizer.addEventListener('pointerdown', e => {
      isResizing = true;
      resizer.classList.add('is-resizing');
      document.body.classList.add('resizing-sidebar');
      resizer.setPointerCapture(e.pointerId);
      e.preventDefault();
    });

    resizer.addEventListener('pointermove', e => {
      if (!isResizing) return;
      const newWidth = Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, e.clientX));
      document.documentElement.style.setProperty('--sidebar-width', `${newWidth}px`);
      STATE.sidebarWidth = newWidth;
    });

    function stopResizing() {
      if (!isResizing) return;
      isResizing = false;
      resizer.classList.remove('is-resizing');
      document.body.classList.remove('resizing-sidebar');
      localStorage.setItem('reinvent_sidebar_width', STATE.sidebarWidth);
      window.dispatchEvent(new CustomEvent('reinvent:sidebartoggle'));
    }

    resizer.addEventListener('pointerup', stopResizing);
    resizer.addEventListener('pointercancel', stopResizing);

    resizer.addEventListener('dblclick', () => {
      document.documentElement.style.setProperty('--sidebar-width', `${DEFAULT_WIDTH}px`);
      STATE.sidebarWidth = DEFAULT_WIDTH;
      localStorage.setItem('reinvent_sidebar_width', DEFAULT_WIDTH);
      HapticAudio.tap();
      window.dispatchEvent(new CustomEvent('reinvent:sidebartoggle'));
    });
  }

  // ---------------------------------------------------------------------------
  // 5. YEAR 2500 MOBILE NAVIGATION DRAWER
  // ---------------------------------------------------------------------------
  function initMobileDrawer() {
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    const sidebar = document.getElementById('main-sidebar');
    const backdrop = document.getElementById('mobile-drawer-backdrop');
    if (!toggleBtn || !sidebar || !backdrop) return;

    function openDrawer() {
      sidebar.classList.add('mobile-open');
      backdrop.classList.add('show');
      document.body.style.overflow = 'hidden';
      HapticAudio.sidebarOpen();
    }

    function closeDrawer() {
      sidebar.classList.remove('mobile-open');
      backdrop.classList.remove('show');
      document.body.style.overflow = '';
      HapticAudio.sidebarClose();
    }

    toggleBtn.addEventListener('click', openDrawer);
    backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && sidebar.classList.contains('mobile-open')) {
        closeDrawer();
      }
    });

    sidebar.addEventListener('click', e => {
      if (e.target.closest('.nav-tree-link') && window.innerWidth <= 1024) {
        closeDrawer();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 5b. DESKTOP COLLAPSIBLE SIDEBAR ENGINE (Toggle, Hotkeys & State Persistence)
  // ---------------------------------------------------------------------------
  function initDesktopSidebarToggle() {
    const dockBtn = document.getElementById('sidebar-dock-toggle');
    const closeBtn = document.getElementById('sidebar-close-btn');
    const floatingBtn = document.getElementById('floating-sidebar-toggle');

    // Restore persisted state
    if (STATE.isSidebarCollapsed && window.innerWidth > 1024) {
      document.body.classList.add('sidebar-collapsed');
      updateSidebarToggleButtons(true);
    }

    function toggleSidebar(forceState) {
      const willCollapse = (typeof forceState === 'boolean') ? forceState : !document.body.classList.contains('sidebar-collapsed');
      
      document.body.classList.toggle('sidebar-collapsed', willCollapse);
      STATE.isSidebarCollapsed = willCollapse;
      localStorage.setItem('reinvent_sidebar_collapsed', willCollapse);
      updateSidebarToggleButtons(willCollapse);

      if (willCollapse) {
        HapticAudio.sidebarClose();
      } else {
        HapticAudio.sidebarOpen();
        setTimeout(renderVisibleDiagrams, 300);
      }
      window.dispatchEvent(new CustomEvent('reinvent:sidebartoggle', { detail: { isCollapsed: willCollapse } }));
    }

    function updateSidebarToggleButtons(collapsed) {
      if (dockBtn) {
        dockBtn.classList.toggle('active', !collapsed);
        dockBtn.title = collapsed ? 'Open Sidebar (⌘B / [)' : 'Collapse Sidebar (⌘B / [)';
        dockBtn.setAttribute('aria-expanded', String(!collapsed));
      }
      if (floatingBtn) {
        floatingBtn.setAttribute('aria-expanded', String(!collapsed));
      }
    }

    if (dockBtn) {
      dockBtn.addEventListener('click', () => toggleSidebar());
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        if (window.innerWidth <= 1024) {
          const sidebar = document.getElementById('main-sidebar');
          const backdrop = document.getElementById('mobile-drawer-backdrop');
          if (sidebar) sidebar.classList.remove('mobile-open');
          if (backdrop) backdrop.classList.remove('show');
          document.body.style.overflow = '';
          HapticAudio.sidebarClose();
        } else {
          toggleSidebar(true);
        }
      });
    }

    if (floatingBtn) {
      floatingBtn.addEventListener('click', () => toggleSidebar(false));
    }

    // Global keyboard shortcut: Cmd+B, Ctrl+B, or '[' (when not in an input)
    document.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if ((e.key === 'b' || e.key === 'B') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        toggleSidebar();
      } else if (e.key === '[' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        toggleSidebar();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 6. PRECISION NAVIGATION & COLLAPSIBLE CHAPTERS
  // ---------------------------------------------------------------------------
  function navigateToTarget(targetEl) {
    if (!targetEl) return;

    // 0. Ensure any active Year, Level or Family filter does not conceal the deep-linked target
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
      window.reinventSetFamilyFilter(null, false);
    }

    STATE.isProgrammaticScroll = true;
    clearTimeout(STATE.programmaticScrollTimer);

    // 1. Uncollapse the containing chapter
    const chapter = targetEl.closest('.pattern-chapter') || (targetEl.classList.contains('pattern-chapter') ? targetEl : null);
    if (chapter) {
      if (STATE.isFocusMode) {
        document.querySelectorAll('.pattern-chapter').forEach(c => {
          if (c !== chapter) {
            c.classList.add('is-collapsed');
            const btn = c.querySelector('.chapter-toggle-btn');
            if (btn) btn.innerText = 'Expand';
          }
        });
      }
      chapter.classList.remove('is-collapsed');
      const toggleBtn = chapter.querySelector('.chapter-toggle-btn');
      if (toggleBtn) toggleBtn.innerText = 'Collapse';

      // Synchronize Left Navigation tree
      const targetId = chapter.id;
      const sidebarGroup = document.getElementById(`nav-group-${targetId}`);
      if (sidebarGroup) {
        document.querySelectorAll('.nav-tree-group').forEach(g => {
          if (g === sidebarGroup) {
            g.classList.add('expanded');
          } else {
            g.classList.remove('expanded');
          }
        });
        document.querySelectorAll('.nav-tree-header').forEach(h => {
          const g = h.closest('.nav-tree-group');
          if (g === sidebarGroup) {
            h.classList.add('active-branch');
          } else {
            h.classList.remove('active-branch');
          }
        });
        const sidebar = document.getElementById('main-sidebar');
        if (sidebar) {
          const groupRect = sidebarGroup.getBoundingClientRect();
          const sidebarRect = sidebar.getBoundingClientRect();
          if (groupRect.top < sidebarRect.top || groupRect.bottom > sidebarRect.bottom) {
            const diff = (groupRect.top - sidebarRect.top) - (sidebar.clientHeight / 2 - groupRect.height / 2);
            sidebar.scrollTop += diff;
          }
        }
      }

      triggerDiagramRenders(chapter);
    }

    // 2. If target is inside a <details>, open it!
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

    // Highlight active link in sidebar
    document.querySelectorAll('.nav-tree-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${targetEl.id}` || (chapter && href === `#${chapter.id}`)) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // 3. Force synchronous layout reflow so the browser finalizes all coordinates
    STATE.focalAnchor = null;
    void document.body.offsetHeight;

    // 4. Calculate exact absolute pixel position
    const headerHeight = 72; // 64px header + 8px padding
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
    const chapter = targetEl.closest('.pattern-chapter');
    if (chapter) {
      chapter.classList.remove('is-collapsed');
      const toggleBtn = chapter.querySelector('.chapter-toggle-btn');
      if (toggleBtn) toggleBtn.innerText = 'Collapse';
      triggerDiagramRenders(chapter);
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
    const sidebarExpandBtn = document.getElementById('sidebar-expand-all');
    const sidebarCollapseBtn = document.getElementById('sidebar-collapse-all');

    function setActiveReadingBtn(btn) {
      [expandAllBtn, focusModeBtn, collapseAllBtn].forEach(b => {
        if (b) b.classList.remove('active');
      });
      if (btn) btn.classList.add('active');
    }

    // Click handler for Chapter Header Bar
    document.querySelectorAll('.chapter-header-bar').forEach(header => {
      header.addEventListener('click', () => {
        const chapter = header.closest('.pattern-chapter');
        if (!chapter) return;

        const isCollapsed = chapter.classList.contains('is-collapsed');
        if (isCollapsed) {
          // Expanding
          if (STATE.isFocusMode) {
            document.querySelectorAll('.pattern-chapter').forEach(c => {
              if (c !== chapter) {
                c.classList.add('is-collapsed');
                const btn = c.querySelector('.chapter-toggle-btn');
                if (btn) btn.innerText = 'Expand';
              }
            });
          }
          chapter.classList.remove('is-collapsed');
          const toggleBtn = chapter.querySelector('.chapter-toggle-btn');
          if (toggleBtn) toggleBtn.innerText = 'Collapse';

          // Sync with sidebar tree
          const targetId = chapter.id;
          const sidebarGroup = document.getElementById(`nav-group-${targetId}`);
          if (sidebarGroup) {
            if (STATE.isFocusMode) {
              document.querySelectorAll('.nav-tree-group').forEach(g => {
                if (g !== sidebarGroup) g.classList.remove('expanded');
              });
            }
            sidebarGroup.classList.add('expanded');
          }

          triggerDiagramRenders(chapter);
          HapticAudio.expand();
        } else {
          // Collapsing
          chapter.classList.add('is-collapsed');
          const toggleBtn = chapter.querySelector('.chapter-toggle-btn');
          if (toggleBtn) toggleBtn.innerText = 'Expand';
          HapticAudio.collapse();
        }
      });
    });

    // Expand All Chapters & Details (High performance: zero synchronous diagram render freeze)
    if (expandAllBtn) {
      expandAllBtn.addEventListener('click', () => {
        STATE.isFocusMode = false;
        STATE.isBatchExpanding = true;
        setActiveReadingBtn(expandAllBtn);
        document.querySelectorAll('.pattern-chapter').forEach(c => {
          c.classList.remove('is-collapsed');
          const btn = c.querySelector('.chapter-toggle-btn');
          if (btn) btn.innerText = 'Collapse';
        });
        document.querySelectorAll('.problem-card, .theory-details, .md-details').forEach(d => {
          d.open = true;
        });
        setTimeout(() => {
          STATE.isBatchExpanding = false;
          renderVisibleDiagrams();
        }, 50);
        HapticAudio.expand();
      });
    }

    // Collapse All Chapters & Details
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener('click', () => {
        STATE.isFocusMode = false;
        setActiveReadingBtn(collapseAllBtn);
        document.querySelectorAll('.pattern-chapter').forEach(c => {
          c.classList.add('is-collapsed');
          const btn = c.querySelector('.chapter-toggle-btn');
          if (btn) btn.innerText = 'Expand';
        });
        document.querySelectorAll('.problem-card, .md-details').forEach(d => {
          d.open = false;
        });
        document.querySelectorAll('.nav-tree-group').forEach(g => g.classList.remove('expanded'));
        document.querySelectorAll('.nav-tree-header').forEach(h => h.classList.remove('active-branch'));
        document.querySelectorAll('.nav-tree-link').forEach(l => l.classList.remove('active'));
        HapticAudio.collapse();
      });
    }

    // Focus Mode Toggle / Activate
    if (focusModeBtn) {
      focusModeBtn.addEventListener('click', () => {
        STATE.isFocusMode = true;
        setActiveReadingBtn(focusModeBtn);
        // Collapse all except first open chapter
        const chapters = Array.from(document.querySelectorAll('.pattern-chapter'));
        let foundOpen = false;
        chapters.forEach(c => {
          if (!foundOpen && !c.classList.contains('is-collapsed')) {
            foundOpen = true;
          } else {
            c.classList.add('is-collapsed');
            const btn = c.querySelector('.chapter-toggle-btn');
            if (btn) btn.innerText = 'Expand';
          }
        });
        if (!foundOpen && chapters.length > 0) {
          chapters[0].classList.remove('is-collapsed');
          const btn = chapters[0].querySelector('.chapter-toggle-btn');
          if (btn) btn.innerText = 'Collapse';
          triggerDiagramRenders(chapters[0]);
        }
        HapticAudio.tap();
      });
    }

    // Sidebar Expand / Collapse All
    if (sidebarExpandBtn) {
      sidebarExpandBtn.addEventListener('click', () => {
        document.querySelectorAll('.nav-tree-group').forEach(g => g.classList.add('expanded'));
        HapticAudio.expand();
      });
    }

    if (sidebarCollapseBtn) {
      sidebarCollapseBtn.addEventListener('click', () => {
        document.querySelectorAll('.nav-tree-group').forEach(g => g.classList.remove('expanded'));
        HapticAudio.collapse();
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

  function initSidebarFilters() {
    const filterInput = document.getElementById('sidebar-filter-input');
    const treeGroups = Array.from(document.querySelectorAll('.nav-tree-group'));
    const familyChips = Array.from(document.querySelectorAll('.family-chip'));
    const radarCards = Array.from(document.querySelectorAll('.family-radar-card'));
    const resetFamilyBtn = document.getElementById('clear-family-filter');
    const broadcasts = Array.from(document.querySelectorAll('.broadcast-card'));
    const chapters = Array.from(document.querySelectorAll('.pattern-chapter'));

    function applyFilters() {
      const query = filterInput ? filterInput.value.trim().toLowerCase() : '';
      const activeYear = STATE.activeYear || 'all';
      const activeLevel = STATE.activeLevel || 'all';
      const activeFam = STATE.activeFamily;

      let visibleLaunches = 0;
      let visibleSessions = 0;
      let visibleModules = 0;
      let visibleDiagrams = document.getElementById('mermaid-diagram-master-flowchart') ? 1 : 0;
      const visibleYears = new Set();
      const famCounts = {};

      broadcasts.forEach(card => {
        const y = card.dataset.year || '';
        const lvl = card.dataset.level || '';
        const fam = card.dataset.family || '';
        const matchYear = activeYear === 'all' || y === activeYear;
        const matchLevel = activeLevel === 'all' || lvl === activeLevel;
        const matchFam = !activeFam || fam === activeFam;
        const show = matchYear && matchLevel && matchFam;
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
        const matchYear = activeYear === 'all' || y === activeYear;
        const matchLevel = activeLevel === 'all' || lvl === activeLevel;
        if (matchYear && matchLevel && fam) {
          famCounts[fam] = (famCounts[fam] || 0) + 1;
        }
        const matchFam = !activeFam || fam === activeFam;
        const show = matchYear && matchLevel && matchFam;
        ch.style.display = show ? '' : 'none';
        if (show) {
          visibleSessions += 1;
          if (y) visibleYears.add(y);
          visibleModules += ch.querySelectorAll('.problem-card').length + (ch.querySelector('.theory-details') ? 1 : 0);
          visibleDiagrams += ch.querySelectorAll('pre.mermaid').length;
        }
      });

      treeGroups.forEach(group => {
        const titleEl = group.querySelector('.tree-title-text');
        const titleText = titleEl ? titleEl.innerText.toLowerCase() : '';
        const family = group.dataset.family || '';
        const year = group.dataset.year || '';
        const lvl = group.dataset.level || '';

        const matchesQuery = !query || titleText.includes(query);
        const matchesFamily = !activeFam || family === activeFam;
        const matchesYear = activeYear === 'all' || !year || year === activeYear;
        const matchesLevel = activeLevel === 'all' || !lvl || lvl === activeLevel;

        group.style.display = (matchesQuery && matchesFamily && matchesYear && matchesLevel) ? '' : 'none';
      });

      document.querySelectorAll('[data-family-count]').forEach(el => {
        const fam = el.getAttribute('data-family-count');
        el.innerText = String(famCounts[fam] || 0);
      });
      document.querySelectorAll('[data-family-radar-count]').forEach(el => {
        const fam = el.getAttribute('data-family-radar-count');
        const c = famCounts[fam] || 0;
        el.innerText = `${c} ${c === 1 ? 'Session' : 'Sessions'}`;
      });

      const telYears = document.getElementById('telemetry-years');
      const telLaunches = document.getElementById('telemetry-launches');
      const telSessions = document.getElementById('telemetry-sessions');
      const telModules = document.getElementById('telemetry-modules');
      const telDiagrams = document.getElementById('telemetry-diagrams');
      const sideLaunches = document.getElementById('sidebar-launches-count');
      const sideSessions = document.getElementById('sidebar-sessions-count');

      if (telYears) telYears.innerText = String(visibleYears.size || (activeYear === 'all' ? 0 : 1));
      if (telLaunches) telLaunches.innerText = String(visibleLaunches);
      if (telSessions) telSessions.innerText = String(visibleSessions);
      if (telModules) telModules.innerText = String(visibleModules + visibleLaunches);
      if (telDiagrams) telDiagrams.innerText = String(visibleDiagrams);
      if (sideLaunches) sideLaunches.innerText = String(visibleLaunches);
      if (sideSessions) sideSessions.innerText = String(visibleSessions);
    }

    function setFamilyFilter(fam, playSound = true) {
      const nextFam = STATE.activeFamily === fam ? null : fam;
      STATE.activeFamily = nextFam;
      familyChips.forEach(c => c.classList.toggle('active', c.dataset.familyTarget === nextFam));
      radarCards.forEach(c => c.setAttribute('aria-pressed', c.dataset.familyCard === nextFam ? 'true' : 'false'));
      applyFilters();
      if (playSound && HapticAudio && HapticAudio.tap) HapticAudio.tap();
    }

    window.reinventApplyFilters = applyFilters;
    window.reinventSetFamilyFilter = setFamilyFilter;

    if (filterInput) {
      filterInput.addEventListener('input', applyFilters);
    }

    familyChips.forEach(chip => {
      chip.addEventListener('click', () => setFamilyFilter(chip.dataset.familyTarget, true));
    });

    radarCards.forEach(card => {
      card.addEventListener('click', () => {
        setFamilyFilter(card.dataset.familyCard, true);
        if (window.reinventExplorerSync) window.reinventExplorerSync(STATE.activeFamily || 'all');
      });
    });

    if (resetFamilyBtn) {
      resetFamilyBtn.addEventListener('click', () => {
        STATE.activeFamily = null;
        familyChips.forEach(c => c.classList.remove('active'));
        radarCards.forEach(c => c.setAttribute('aria-pressed', 'false'));
        if (filterInput) filterInput.value = '';
        applyFilters();
        HapticAudio.collapse();
      });
    }

    // Clicking group headers in sidebar
    document.querySelectorAll('.nav-tree-header').forEach(header => {
      header.addEventListener('click', () => {
        const group = header.closest('.nav-tree-group');
        if (!group) return;
        const willExpand = !group.classList.contains('expanded');

        if (STATE.isFocusMode && willExpand) {
          document.querySelectorAll('.nav-tree-group').forEach(g => {
            if (g !== group) g.classList.remove('expanded');
          });
        }
        group.classList.toggle('expanded', willExpand);

        // Bi-directional synchrony: expand corresponding chapter in content!
        const targetId = header.getAttribute('data-target');
        if (targetId) {
          const targetSection = document.querySelector(targetId);
          if (targetSection && willExpand) {
            ensureChapterExpanded(targetSection, true);
          }
        }
        if (willExpand) {
          HapticAudio.expand();
        } else {
          HapticAudio.collapse();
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
    const inputFamily = document.getElementById('sift-input-type');
    const inputControl = document.getElementById('sift-target-goal');
    const inputLevel = document.getElementById('sift-constraint-n');
    const patternName = document.getElementById('sift-matched-name');
    const familyPill = document.getElementById('sift-family-pill');
    const mantraText = document.getElementById('sift-mantra-text');
    const metricsRow = document.getElementById('sift-metrics-row');
    const actionLink = document.getElementById('sift-action-link');
    const dataScript = document.getElementById('portal-explorer-data');

    if (!inputFamily || !inputControl || !inputLevel || !patternName) return;

    let records = [];
    if (dataScript) {
      try {
        records = JSON.parse(dataScript.textContent || '[]');
      } catch (e) {
        records = [];
      }
    }

    function evaluateExplorer(emitSound = true) {
      const familyVal = inputFamily.value;
      const controlVal = inputControl.value;
      const levelVal = inputLevel.value;

      const matches = records.filter(r => {
        const famOk = familyVal === 'all' || r.family === familyVal;
        const ctrlOk = controlVal === 'all' || r.controlMode === controlVal;
        const lvlOk = levelVal === 'all' || (r.level && r.level.toUpperCase().startsWith(levelVal.toUpperCase()));
        return famOk && ctrlOk && lvlOk;
      });

      if (matches.length > 0) {
        const top = matches[0];
        const lvlTxt = top.levelLabel || (top.level === 'L000' ? 'Keynote (No Level)' : top.level);
        patternName.innerText = `${top.title} (${matches.length} curated ${matches.length === 1 ? 'match' : 'matches'})`;
        familyPill.innerText = `${top.familyIcon || '☁️'} ${top.year} · ${top.family} · ${lvlTxt}`;
        mantraText.innerText = top.summary || '';
        if (metricsRow) {
          metricsRow.innerHTML = (top.metrics || [])
            .map(m => `<span class="nav-pill">${escapeHtml(m)}</span>`)
            .join('');
        }
        if (actionLink) {
          actionLink.setAttribute('href', `#${top.id}`);
          actionLink.innerText = `Open ${top.kind} →`;
        }
      } else {
        patternName.innerText = 'No published session in this exact filter slice yet';
        familyPill.innerText = familyVal === 'all' ? 'All Cloud Domains' : familyVal;
        mantraText.innerText = 'Switch filters to All or explore our inaugural curated 2026 Agentic Teams Launch & L300 Workbench below.';
        if (metricsRow) metricsRow.innerHTML = '';
        if (actionLink && records.length > 0) {
          actionLink.setAttribute('href', `#${records[0].id}`);
          actionLink.innerText = 'Jump to Featured 2026 Workbench →';
        }
      }

      if (emitSound && HapticAudio && HapticAudio.tap) HapticAudio.tap();
    }

    window.reinventExplorerSync = fam => {
      if (inputFamily && (fam === 'all' || Array.from(inputFamily.options).some(o => o.value === fam))) {
        inputFamily.value = fam;
        evaluateExplorer(false);
      }
    };

    inputFamily.addEventListener('change', () => evaluateExplorer(true));
    inputControl.addEventListener('change', () => evaluateExplorer(true));
    inputLevel.addEventListener('change', () => evaluateExplorer(true));
    evaluateExplorer(false);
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

  async function renderMermaidElement(el) {
    if (!window.mermaid || !el) return;
    if (el.dataset.processed === "true" || el.dataset.processed === "rendering") return;

    if (!el.id) {
      el.id = 'mermaid-dyn-' + (++mermaidCounter);
    }

    const code = el.textContent.trim();
    if (!code) return;

    el.dataset.processed = "rendering";
    try {
      const renderId = 'svg-' + el.id.replace(/[^a-zA-Z0-9_-]/g, '_') + '-' + Math.random().toString(36).substr(2, 6);
      const { svg, bindFunctions } = await window.mermaid.render(renderId, code);
      el.innerHTML = svg;
      if (bindFunctions) bindFunctions(el);

      // Safari & Cross-Browser Sizing Normalization:
      // Inject explicit intrinsic width, height, and aspect-ratio from viewBox so WebKit doesn't collapse to 0x0
      const svgEl = el.querySelector('svg');
      if (svgEl) {
        const vb = svgEl.getAttribute('viewBox');
        if (vb) {
          const parts = vb.trim().split(/[\s,]+/).map(Number);
          if (parts.length >= 4 && parts[2] > 0 && parts[3] > 0) {
            svgEl.setAttribute('width', parts[2]);
            svgEl.setAttribute('height', parts[3]);
            svgEl.style.aspectRatio = `${parts[2]} / ${parts[3]}`;
          }
        }
      }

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
      if (!el.closest('details:not([open])')) {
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
          renderVisibleDiagrams(details);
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
  // 12. DYNAMIC ACCORDION SCROLLSPY (Bi-Directional Synchrony)
  // ---------------------------------------------------------------------------
  function initScrollSpy() {
    const chapters = Array.from(document.querySelectorAll('.pattern-chapter'));
    const navLinks = Array.from(document.querySelectorAll('.nav-tree-link'));
    const navGroups = Array.from(document.querySelectorAll('.nav-tree-group'));
    const navHeaders = Array.from(document.querySelectorAll('.nav-tree-header'));
    const backToTopBtn = document.getElementById('floating-back-to-top');
    if (!chapters.length) return;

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

    let currentActiveChapterId = null;
    let ticking = false;

    function onScrollUpdate() {
      ticking = false;
      const scrollY = window.scrollY || window.pageYOffset;

      if (backToTopBtn) {
        if (scrollY > 350) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      }

      if (STATE.isProgrammaticScroll) return;

      const headerHeight = 72; // 64px header + 8px cushion

      // If at the very top of the page (Hero HUD / SIFT area), keep all sidebar groups collapsed
      if (scrollY < 220) {
        if (currentActiveChapterId !== null) {
          currentActiveChapterId = null;
          navGroups.forEach(g => g.classList.remove('expanded'));
          navHeaders.forEach(h => h.classList.remove('active-branch'));
          navLinks.forEach(l => l.classList.remove('active'));
        }
        return;
      }

      // Find the chapter currently active on screen (skipping year/family-hidden chapters)
      const visibleChapters = chapters.filter(ch => ch.style.display !== 'none');
      let activeChapter = null;
      for (let i = visibleChapters.length - 1; i >= 0; i--) {
        const ch = visibleChapters[i];
        const rect = ch.getBoundingClientRect();
        if (rect.top <= headerHeight + 60) {
          activeChapter = ch;
          break;
        }
      }
      if (!activeChapter && visibleChapters.length > 0) {
        activeChapter = visibleChapters[0];
      }

      if (!activeChapter) return;

      const activeChapterId = activeChapter.id;

      // 1. If active chapter changed, dynamically accordion the sidebar groups
      if (activeChapterId !== currentActiveChapterId) {
        currentActiveChapterId = activeChapterId;
        const targetGroup = document.getElementById(`nav-group-${activeChapterId}`);

        navGroups.forEach(group => {
          if (group === targetGroup) {
            group.classList.add('expanded');
          } else {
            group.classList.remove('expanded');
          }
        });

        navHeaders.forEach(header => {
          const group = header.closest('.nav-tree-group');
          if (group === targetGroup) {
            header.classList.add('active-branch');
          } else {
            header.classList.remove('active-branch');
          }
        });

        // Gently keep the active group visible in sidebar without hijacking window smooth scroll
        if (targetGroup) {
          const sidebar = document.getElementById('main-sidebar');
          if (sidebar) {
            const groupRect = targetGroup.getBoundingClientRect();
            const sidebarRect = sidebar.getBoundingClientRect();
            if (groupRect.top < sidebarRect.top || groupRect.bottom > sidebarRect.bottom) {
              const diff = (groupRect.top - sidebarRect.top) - (sidebar.clientHeight / 2 - groupRect.height / 2);
              sidebar.scrollTop += diff;
            }
          }
        }
      }

      // 2. Identify active sub-item inside activeChapter (if expanded)
      let activeSubId = null;
      if (!activeChapter.classList.contains('is-collapsed')) {
        const subItems = Array.from(activeChapter.querySelectorAll('[id]'));
        for (let i = subItems.length - 1; i >= 0; i--) {
          const item = subItems[i];
          if (item.classList.contains('problem-card') || item.id.startsWith('fund-')) {
            const r = item.getBoundingClientRect();
            if (r.top <= headerHeight + 50 && r.bottom > headerHeight) {
              activeSubId = item.id;
              break;
            }
          }
        }
      }

      // 3. Highlight matching link in sidebar
      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (activeSubId && href === `#${activeSubId}`) {
          link.classList.add('active');
        } else if (!activeSubId && href === `#${activeChapterId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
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

    const BASE_STAGE_WIDTH = 1040;

    /**
     * Dynamically calculates available content width, max fit zoom factor,
     * and an adaptive step ladder tailored specifically to the screen width.
     */
    function calculateDynamicFit() {
      const windowWidth = window.innerWidth;
      const isMobile = windowWidth <= 768;
      const isCollapsed = document.body.classList.contains('sidebar-collapsed');

      if (isMobile) {
        return {
          windowWidth,
          availWidth: windowWidth,
          fitZoom: 1.0,
          fitPct: 100,
          steps: [100],
          isMobile: true
        };
      }

      // Sidebar width
      let sidebarWidth = 0;
      if (!isCollapsed && windowWidth > 1024) {
        const sidebar = document.getElementById('main-sidebar');
        sidebarWidth = sidebar ? sidebar.offsetWidth : 330;
      }

      // Safe reading gutters (icon-only 38px floating toggle clearance)
      const gutters = isCollapsed ? 120 : 96;
      const availWidth = Math.max(BASE_STAGE_WIDTH, windowWidth - sidebarWidth - gutters);

      // Raw dynamic zoom needed to fit available width
      const rawFitZoom = Math.min(2.0, Math.max(1.0, availWidth / BASE_STAGE_WIDTH));
      const fitPct = Math.round(rawFitZoom * 100);

      // Dynamic adaptive step ladder (2 to 4 punchy steps with ~25% increments)
      let steps;
      if (fitPct <= 105) {
        steps = [100];
      } else if (fitPct <= 130) {
        // e.g. 14" laptop or tablet landscape (2 steps)
        steps = [100, fitPct];
      } else if (fitPct <= 160) {
        // e.g. 15"/16" laptop standard scaling (3 steps)
        steps = [100, 125, fitPct];
      } else if (fitPct <= 185) {
        // e.g. 16" MacBook Pro Retina scaling (4 steps: 100% -> 125% -> 150% -> 175%)
        steps = [100, 125, 150, fitPct];
      } else {
        // e.g. 2K/4K External Monitor (up to 200%)
        steps = [100, 125, 150, 175, fitPct];
      }

      return {
        windowWidth,
        availWidth,
        fitZoom: rawFitZoom,
        fitPct,
        steps,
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
        zoomScale = Math.min(fitData.fitZoom, Math.max(1.0, zoomScale));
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

      // 2. Apply zoom to reading stage synchronously with zero transition delay
      stageWrapper.style.transition = 'none';
      stageWrapper.style.zoom = String(zoomScale);

      // In Fit mode or when zoomed > 100%, allow stage to expand to fill available space
      if (isFit || zoomScale > 1.0) {
        stageWrapper.style.maxWidth = '100%';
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
        zoomFitBtn.title = isFit ? `Dynamic Fit Active (${currentPct}%) — Click to Reset` : `Fit to Screen Width (${fitData.fitPct}%) (Alt+F)`;
      }

      if (zoomOutBtn) {
        zoomOutBtn.disabled = currentPct <= 100;
      }

      if (zoomInBtn) {
        zoomInBtn.disabled = currentPct >= fitData.fitPct;
      }

      // Persist preferences
      localStorage.setItem('reinvent_content_zoom', String(zoomScale));
      localStorage.setItem('reinvent_content_fit', String(isFit));

      if (emitSound && HapticAudio) {
        if (isFit || zoomScale > 1.0) {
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
        const nextStep = fitData.steps.find(s => s > currentPct + 2) || fitData.fitPct;
        const willBeFit = (nextStep >= fitData.fitPct);
        applyZoom(nextStep / 100, willBeFit, true);
      });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        const fitData = calculateDynamicFit();
        const currentPct = Math.round(STATE.zoomLevel * 100);
        const prevSteps = fitData.steps.filter(s => s < currentPct - 2);
        const prevStep = prevSteps.length > 0 ? prevSteps[prevSteps.length - 1] : 100;
        applyZoom(prevStep / 100, false, true);
      });
    }

    if (zoomFitBtn) {
      zoomFitBtn.addEventListener('click', () => {
        if (STATE.isFitMode) {
          applyZoom(1.0, false, true);
        } else {
          const fitData = calculateDynamicFit();
          applyZoom(fitData.fitZoom, true, true);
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

    // Custom event for sidebar toggle
    window.addEventListener('reinvent:sidebartoggle', () => {
      if (STATE.isFitMode) {
        const fitData = calculateDynamicFit();
        applyZoom(fitData.fitZoom, true, false);
      } else {
        applyZoom(STATE.zoomLevel, false, false);
      }
    });

    // Expose on window for programmatic verification and testing
    window.reinventDynamicZoom = {
      calculateDynamicFit,
      applyZoom,
      getSteps: () => calculateDynamicFit().steps,
      getFitPct: () => calculateDynamicFit().fitPct,
      getCurrentPct: () => Math.round(STATE.zoomLevel * 100),
      isFitMode: () => STATE.isFitMode
    };

    // Restore saved state on boot
    if (STATE.isFitMode) {
      const fitData = calculateDynamicFit();
      applyZoom(fitData.fitZoom, true, false);
    } else if (STATE.zoomLevel > 1.0) {
      applyZoom(STATE.zoomLevel, false, false);
    } else {
      applyZoom(1.0, false, false);
    }
  }

  // ---------------------------------------------------------------------------
  // INITIALIZATION
  // ---------------------------------------------------------------------------
  function initAll() {
    initThemeEngine();
    initHaloEngine();
    initSidebarResizer();
    initMobileDrawer();
    initDesktopSidebarToggle();
    initCopySystem();
    initSidebarFilters();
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
