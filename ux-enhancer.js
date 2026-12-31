/**
 * KBN-M1 Unified UX/UI Enhancer (Audited, Hardened & Performance-Optimized)
 * - Single source of truth for Shop Mode ('kbn_m1_shop_mode') & WakeLockSentinel (zero duplicate locks)
 * - Escaped HTML sinks in Part Bottom Sheet & Vertical Table Cards (XSS-safe)
 * - Lazy-built Vertical Table Cards (zero upfront hidden DOM bloat) & leak-free resize updater
 * - Direct window.kbnOpen3D() invocation & layered Escape handling
 */
(function (global) {
  'use strict';

  const SHOP_STORAGE_KEY = 'kbn_m1_shop_mode'; // Unified key shared with tools-engine.js
  let wakeLockSentinel = null;
  let wakeLockPending = false;
  let manualWakeLockDesired = false;
  let enhancedTableUpdaters = [];
  let resizeDebounceId = null;
  let tableCardSeq = 0;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function updateWakeLockBtnUI(active, fallbackText) {
    const btn = document.getElementById('btn-wake-lock');
    if (!btn) return;
    btn.classList.toggle('active', !!active);
    btn.setAttribute('aria-pressed', String(!!active));
    btn.textContent = fallbackText || (active ? 'Giữ sáng: BẬT' : 'Giữ sáng màn hình');
  }

  async function syncWakeLock(active) {
    try {
      if (!('wakeLock' in navigator)) {
        if (active) updateWakeLockBtnUI(false, 'Giữ sáng: Không hỗ trợ');
        return false;
      }
      if (active) {
        if (!wakeLockSentinel && !wakeLockPending) {
          wakeLockPending = true;
          try {
            wakeLockSentinel = await navigator.wakeLock.request('screen');
            wakeLockSentinel.addEventListener('release', () => {
              wakeLockSentinel = null;
              updateWakeLockBtnUI(false);
            });
          } finally {
            wakeLockPending = false;
          }
        }
        updateWakeLockBtnUI(!!wakeLockSentinel);
        return !!wakeLockSentinel;
      } else if (wakeLockSentinel) {
        const s = wakeLockSentinel;
        wakeLockSentinel = null;
        await s.release();
      }
      updateWakeLockBtnUI(false);
      return false;
    } catch (e) {
      wakeLockPending = false;
      updateWakeLockBtnUI(false, 'Giữ sáng: Chờ thao tác');
      return false;
    }
  }

  async function toggleWakeLockGlobal() {
    if (!('wakeLock' in navigator)) {
      updateWakeLockBtnUI(false, 'Giữ sáng: Không hỗ trợ');
      return;
    }
    if (wakeLockSentinel) {
      manualWakeLockDesired = false;
      await syncWakeLock(false);
    } else {
      manualWakeLockDesired = true;
      await syncWakeLock(true);
    }
  }

  global.kbnSyncWakeLock = syncWakeLock;
  global.kbnToggleWakeLock = toggleWakeLockGlobal;

  // Re-acquire Wake Lock when returning to foreground on iOS Safari PWA
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && (document.body.classList.contains('shop-mode') || manualWakeLockDesired)) {
      syncWakeLock(true);
    }
  });

  function setShopModeGlobal(enabled, silent) {
    const on = !!enabled;
    document.body.classList.toggle('shop-mode', on);
    try {
      localStorage.setItem(SHOP_STORAGE_KEY, on ? '1' : '0');
      localStorage.removeItem('kbn_shop_mode'); // Clean up legacy duplicate key
    } catch (e) {}
    document.querySelectorAll('[data-shop-mode-toggle], #btn-shop-mode').forEach((btn) => {
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
      if (btn.dataset.shopModeToggle === 'pill') {
        btn.textContent = on ? 'Chế độ Xưởng: BẬT' : 'Chế độ Xưởng';
      } else if (btn.id === 'btn-shop-mode') {
        btn.textContent = on ? 'Chế độ Xưởng: BẬT' : 'Chế độ Xưởng';
      }
    });
    syncWakeLock(on || manualWakeLockDesired);
    if (!silent && global.kbnShowToast) {
      global.kbnShowToast(on ? 'Đã bật Chế độ Xưởng (chữ lớn, giữ sáng)' : 'Đã tắt Chế độ Xưởng');
    }
  }
  global.kbnSetShopMode = setShopModeGlobal;

  /* =========================================================
   * GROUP 1A: Wide Table Sticky-Column Scroll-Fade + Lazy Vertical Card Toggle
   * ========================================================= */
  function refreshTableFades() {
    enhancedTableUpdaters = enhancedTableUpdaters.filter((entry) => entry.wrap.isConnected);
    for (let i = 0; i < enhancedTableUpdaters.length; i++) {
      enhancedTableUpdaters[i].update();
    }
  }
  global.kbnRefreshTableFades = refreshTableFades;

  function enhanceWideTables(root) {
    const scope = root && root.querySelectorAll ? root : document;
    const wraps = scope.querySelectorAll('.table-scroll, .table-wrap');
    wraps.forEach((wrap) => {
      if (wrap.dataset.uxEnhanced === '1') return;
      const table = wrap.querySelector('table');
      if (!table) return;
      const headerRow = table.querySelector('thead tr');
      if (!headerRow) return;
      const headers = Array.from(headerRow.querySelectorAll('th'));
      if (headers.length < 3 || headers.some((th) => th.colSpan > 1)) return;
      const bodyRows = Array.from(table.querySelectorAll('tbody tr'));
      if (bodyRows.length === 0) return;

      wrap.dataset.uxEnhanced = '1';
      wrap.classList.add('ux-sticky-table');

      function updateFade() {
        if (!wrap.isConnected || wrap.style.display === 'none') return;
        const cw = wrap.clientWidth;
        if (cw === 0) return;
        const scrollable = wrap.scrollWidth > cw + 4;
        const atEnd = wrap.scrollLeft + cw >= wrap.scrollWidth - 4;
        wrap.classList.toggle('ux-has-more-right', scrollable && !atEnd);
      }
      wrap.addEventListener('scroll', updateFade, { passive: true });
      enhancedTableUpdaters.push({ wrap, update: updateFade });
      requestAnimationFrame(updateFade);

      const cardsEl = document.createElement('div');
      cardsEl.className = 'ux-table-cards';
      cardsEl.id = 'ux-table-cards-' + (tableCardSeq++);
      cardsEl.style.display = 'none';
      let cardsBuilt = false;

      function ensureCardsBuilt() {
        if (cardsBuilt) return;
        cardsBuilt = true;
        const colLabels = headers.map((th) => th.textContent.trim());
        const cardsHtml = bodyRows.map((tr) => {
          const cells = Array.from(tr.querySelectorAll('td, th'));
          if (cells.length < 2) return '';
          const titleHtml = cells[0].innerHTML;
          const rowsHtml = cells.slice(1).map((td, ci) => {
            const label = esc(colLabels[ci + 1] || ('Cột ' + (ci + 2)));
            return '<div class="ux-tc-row"><span class="ux-tc-label">' + label + '</span><span class="ux-tc-val">' + td.innerHTML + '</span></div>';
          }).join('');
          return '<div class="ux-tc-card"><div class="ux-tc-title">' + titleHtml + '</div>' + rowsHtml + '</div>';
        }).join('');
        cardsEl.innerHTML = cardsHtml;
      }

      const bar = document.createElement('div');
      bar.className = 'ux-table-toolbar';
      bar.innerHTML =
        '<span class="ux-table-hint">Vuốt bảng ngang hoặc đổi dạng thẻ dọc</span>' +
        '<button type="button" class="ux-table-mode-btn" data-mode="table">Xem dạng thẻ dọc</button>';

      const modeBtn = bar.querySelector('.ux-table-mode-btn');
      modeBtn.addEventListener('click', () => {
        const toCards = modeBtn.dataset.mode === 'table';
        if (toCards) ensureCardsBuilt();
        modeBtn.dataset.mode = toCards ? 'cards' : 'table';
        modeBtn.textContent = toCards ? 'Xem bảng ngang' : 'Xem dạng thẻ dọc';
        modeBtn.classList.toggle('active', toCards);
        wrap.style.display = toCards ? 'none' : '';
        cardsEl.style.display = toCards ? 'grid' : 'none';
        if (!toCards) requestAnimationFrame(updateFade);
      });

      wrap.parentNode.insertBefore(bar, wrap);
      wrap.parentNode.insertBefore(cardsEl, wrap.nextSibling);
    });
  }
  global.kbnEnhanceTables = enhanceWideTables;

  // Single debounced resize listener for all live enhanced tables (auto-prunes detached nodes)
  window.addEventListener('resize', () => {
    clearTimeout(resizeDebounceId);
    resizeDebounceId = setTimeout(refreshTableFades, 120);
  }, { passive: true });

  /* =========================================================
   * GROUP 1B: Zero-Jitter Floating Scroll Pill in Workshop
   * ========================================================= */
  function initScrollPill() {
    const wsStage = document.getElementById('workshop-stage');
    if (!wsStage || document.getElementById('ws-scroll-pill')) return;

    const pill = document.createElement('div');
    pill.id = 'ws-scroll-pill';
    pill.className = 'ws-scroll-pill';
    pill.innerHTML =
      '<button type="button" class="ws-sp-btn" id="ws-sp-top">↑ Đầu trang</button>' +
      '<button type="button" class="ws-sp-btn" id="ws-sp-search">Tìm nhanh</button>' +
      '<button type="button" class="ws-sp-btn" data-shop-mode-toggle="mini" aria-pressed="false">Xưởng</button>';
    document.body.appendChild(pill);

    let ticking = false;
    function updatePill() {
      ticking = false;
      const inWorkshop = document.body.getAttribute('data-workspace') === 'workshop';
      const inDetail = !!(document.getElementById('btn-inno-back') || document.getElementById('btn-fmea-back'));
      const show = inWorkshop && !inDetail && wsStage.scrollTop > 220;
      pill.classList.toggle('visible', show);
    }

    wsStage.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updatePill);
      }
    }, { passive: true });

    document.getElementById('ws-sp-top').addEventListener('click', () => {
      wsStage.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.getElementById('ws-sp-search').addEventListener('click', () => {
      wsStage.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        const activePane = document.querySelector('#workshop-stage .ws-pane.active');
        const input = activePane && activePane.querySelector('input[type="search"]');
        if (input) input.focus();
      }, 240);
    });

    const obs = new MutationObserver(updatePill);
    obs.observe(document.body, { attributes: true, attributeFilter: ['data-workspace'] });
  }

  /* =========================================================
   * GROUP 2A: Interactive P01-P30 Part Bottom Sheet (XSS-hardened)
   * ========================================================= */
  function ensurePartSheet() {
    let sheet = document.getElementById('kbn-part-sheet');
    if (sheet) return sheet;

    const backdrop = document.createElement('div');
    backdrop.id = 'kbn-part-backdrop';
    backdrop.className = 'kbn-sheet-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');

    sheet = document.createElement('div');
    sheet.id = 'kbn-part-sheet';
    sheet.className = 'kbn-bottom-sheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-hidden', 'true');
    sheet.innerHTML =
      '<div class="kbn-sheet-handle" aria-hidden="true"></div>' +
      '<div class="kbn-sheet-body" id="kbn-part-sheet-body"></div>';

    document.body.appendChild(backdrop);
    document.body.appendChild(sheet);

    function closeSheet() {
      backdrop.classList.remove('open');
      sheet.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
      sheet.setAttribute('aria-hidden', 'true');
    }
    backdrop.addEventListener('click', closeSheet);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sheet.classList.contains('open')) {
        e.stopImmediatePropagation();
        closeSheet();
      }
    });

    let sy = 0;
    sheet.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) sy = e.touches[0].clientY;
    }, { passive: true });
    sheet.addEventListener('touchend', (e) => {
      if (e.changedTouches.length === 1 && (e.changedTouches[0].clientY - sy) > 55) closeSheet();
    }, { passive: true });

    sheet._close = closeSheet;
    return sheet;
  }

  function openPartSheet(partId) {
    const TRUTH = global.KBN_M1_TRUTH;
    if (!TRUTH || !partId) return;
    const pid = String(partId).toLowerCase();
    const part = TRUTH.parts.find((p) => p.id === pid);
    if (!part) return;
    const sub = TRUTH.subsystems.find((s) => s.id === part.sub);

    let customFmea = [];
    let customInno = [];
    try {
      const cf = JSON.parse(localStorage.getItem('kbn_m1_custom_fmea_v1') || '[]');
      if (Array.isArray(cf)) customFmea = cf;
      const ci = JSON.parse(localStorage.getItem('kbn_m1_custom_inno_v1') || '[]');
      if (Array.isArray(ci)) customInno = ci;
    } catch (e) {}
    const fmeaBase = (global.KBN_FMEA_DATA && Array.isArray(global.KBN_FMEA_DATA.fmea)) ? global.KBN_FMEA_DATA.fmea : [];
    const fmeaAll = customFmea.concat(fmeaBase);
    const fmeaCount = fmeaAll.filter((t) => (t.partIds || []).includes(pid)).length;
    const innoBase = Array.isArray(global.KBN_INNO_DATA) ? global.KBN_INNO_DATA : [];
    const innoAll = customInno.concat(innoBase);
    const innoCount = innoAll.filter((x) => (x.partIds || []).includes(pid)).length;

    const sheet = ensurePartSheet();
    const backdrop = document.getElementById('kbn-part-backdrop');
    const body = document.getElementById('kbn-part-sheet-body');

    const safePid = esc(pid);
    const safeSub = sub ? esc(sub.code + '. ' + sub.name) : 'KBN-M1';
    body.innerHTML =
      '<div class="kbn-sheet-head">' +
        '<div>' +
          '<div class="ws-kicker" style="margin-bottom:3px">' + esc(pid.toUpperCase()) + ' · ' + safeSub + '</div>' +
          '<h3 class="kbn-sheet-title">' + esc(part.name) + '</h3>' +
        '</div>' +
        '<button type="button" class="kbn-sheet-close" id="kbn-sheet-close-btn" aria-label="Đóng">×</button>' +
      '</div>' +
      '<p class="kbn-sheet-meta"><strong>Định hướng PA1 (M1A):</strong> ' + esc(part.pa1) + '</p>' +
      (part.pa2 ? '<p class="kbn-sheet-meta" style="margin-top:4px"><strong>Định hướng PA2 (M2):</strong> ' + esc(part.pa2) + '</p>' : '') +
      '<div class="kbn-sheet-actions">' +
        '<button type="button" class="kbn-sheet-action primary" data-sheet-act="3d" data-pid="' + safePid + '">' +
          '<span>Mở trên Mô hình 3D (X-Ray)</span><span class="kbn-sheet-badge">3D ›</span>' +
        '</button>' +
        '<button type="button" class="kbn-sheet-action" data-sheet-act="fmea" data-pid="' + safePid + '"' + (fmeaCount === 0 ? ' disabled' : '') + '>' +
          '<span>Xem cây chẩn đoán FMEA liên quan</span><span class="kbn-sheet-badge">' + fmeaCount + ' cây ›</span>' +
        '</button>' +
        '<button type="button" class="kbn-sheet-action" data-sheet-act="inno" data-pid="' + safePid + '"' + (innoCount === 0 ? ' disabled' : '') + '>' +
          '<span>Xem sáng kiến cải tiến liên quan</span><span class="kbn-sheet-badge">' + innoCount + ' mục ›</span>' +
        '</button>' +
      '</div>';

    document.getElementById('kbn-sheet-close-btn').addEventListener('click', () => sheet._close());
    body.querySelectorAll('[data-sheet-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.sheetAct;
        const targetPid = btn.dataset.pid;
        sheet._close();
        if (act === '3d') {
          if (typeof global.kbnOpen3D === 'function') {
            global.kbnOpen3D({ action: 'selectPart', partId: targetPid, xray: true });
          }
        } else if (act === 'fmea' && global.KBN_FMEA_ENGINE && global.KBN_FMEA_ENGINE.filterByPart) {
          if (global.kbnSwitchWorkspace) global.kbnSwitchWorkspace('workshop', 'fmea');
          global.KBN_FMEA_ENGINE.filterByPart(targetPid);
          if (global.kbnShowToast) global.kbnShowToast('Đang lọc FMEA theo ' + targetPid.toUpperCase());
        } else if (act === 'inno' && global.KBN_INNO_ENGINE && global.KBN_INNO_ENGINE.filterByPart) {
          if (global.kbnSwitchWorkspace) global.kbnSwitchWorkspace('workshop', 'inno');
          global.KBN_INNO_ENGINE.filterByPart(targetPid);
          if (global.kbnShowToast) global.kbnShowToast('Đang lọc Sáng kiến theo ' + targetPid.toUpperCase());
        }
      });
    });

    backdrop.classList.add('open');
    sheet.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    sheet.setAttribute('aria-hidden', 'false');
  }
  global.kbnOpenPartSheet = openPartSheet;

  /* =========================================================
   * GROUP 2B: iOS Soft Keyboard Guard for Sticky Detail Bar
   * ========================================================= */
  let kbdBlurTimer = null;
  document.addEventListener('focusin', (e) => {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) {
      clearTimeout(kbdBlurTimer);
      document.body.classList.add('kbd-open');
    }
  });
  document.addEventListener('focusout', (e) => {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) {
      clearTimeout(kbdBlurTimer);
      kbdBlurTimer = setTimeout(() => {
        const active = document.activeElement;
        if (!active || !/^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)) {
          document.body.classList.remove('kbd-open');
        }
      }, 140);
    }
  });

  /* =========================================================
   * GROUP 3: Briefing Mode (Trình chiếu Hội đồng)
   * ========================================================= */
  function initBriefingMode() {
    const btn = document.getElementById('btn-briefing-mode');
    if (!btn) return;

    let exitPill = document.getElementById('briefing-exit-pill');
    if (!exitPill) {
      exitPill = document.createElement('button');
      exitPill.id = 'briefing-exit-pill';
      exitPill.type = 'button';
      exitPill.className = 'briefing-exit-pill';
      exitPill.textContent = 'Thoát Trình chiếu ×';
      document.body.appendChild(exitPill);
    }

    function setBriefing(on, silent) {
      const active = !!on;
      document.documentElement.classList.toggle('briefing-mode', active);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
      exitPill.classList.toggle('visible', active);
      if (!silent && global.kbnShowToast) {
        global.kbnShowToast(active ? 'Chế độ Trình chiếu Hội đồng: BẬT' : 'Đã thoát Chế độ Trình chiếu');
      }
    }

    btn.addEventListener('click', () => {
      setBriefing(!document.documentElement.classList.contains('briefing-mode'));
    });
    exitPill.addEventListener('click', () => setBriefing(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.documentElement.classList.contains('briefing-mode')) {
        const partSheet = document.getElementById('kbn-part-sheet');
        if (partSheet && partSheet.classList.contains('open')) return;
        setBriefing(false);
      }
    });
  }

  /* =========================================================
   * Global Delegated Clicks (Part Sheet + Shop Mode + Gaps Jump)
   * ========================================================= */
  document.addEventListener('click', (e) => {
    const partBtn = e.target.closest('[data-part-sheet]');
    if (partBtn) {
      e.preventDefault();
      e.stopPropagation();
      openPartSheet(partBtn.dataset.partSheet);
      return;
    }
    const shopToggle = e.target.closest('[data-shop-mode-toggle]');
    if (shopToggle) {
      e.preventDefault();
      setShopModeGlobal(!document.body.classList.contains('shop-mode'));
      return;
    }
    const gapsJump = e.target.closest('[data-jump-gaps]');
    if (gapsJump) {
      e.preventDefault();
      if (global.kbnSwitchWorkspace) global.kbnSwitchWorkspace('workshop', 'fmea');
      if (global.KBN_FMEA_ENGINE && global.KBN_FMEA_ENGINE.openGaps) {
        global.KBN_FMEA_ENGINE.openGaps();
      }
      if (global.kbnShowToast) global.kbnShowToast('4 hạng mục cần đo thực nghiệm Z181');
    }
  });

  function initAll() {
    enhanceWideTables();
    initScrollPill();
    initBriefingMode();
    try {
      const saved = localStorage.getItem(SHOP_STORAGE_KEY) || localStorage.getItem('kbn_shop_mode');
      if (saved === '1') {
        setShopModeGlobal(true, true);
      }
    } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})(typeof window !== 'undefined' ? window : globalThis);
