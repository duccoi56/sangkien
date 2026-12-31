/**
 * KBN-M1 Interactive FMEA Decision Trees (44) & Science Library (19 SVGs) — Phase 3 (Optimized)
 * Tích hợp liên kết 3D trực tiếp (p01..p30), phóng to sơ đồ SVG, lazy-render & memory cache.
 */
(function (global) {
  'use strict';

  const CUSTOM_FMEA_KEY = 'kbn_m1_custom_fmea_v1';
  const DOMAINS = [
    'Tất cả',
    'Lắp Lăng Kính',
    'Cơ khí & Làm kín',
    'Điện tử & Nguồn LED',
    'Quang học & Chuẩn trực',
    'Kiểm định & KCS'
  ];

  let activeMode = 'fmea'; // 'fmea' | 'science' | 'gaps'
  let activeDomain = 'Tất cả';
  let searchQuery = '';
  let selectedFmeaId = null;
  let treeHistory = []; // [{ stepIdx, prevResult }]
  let treeCurrentIdx = 0;
  let treeResult = null;
  let zoomScale = 1;
  let rendered = false;
  let eventsBound = false;
  let searchDebounceId = null;

  // In-memory cache to avoid repeated JSON.parse & full-array sort on every interaction
  let cachedCustomFmea = null;
  let cachedAllFmea = null;
  let cachedSciEntries = null;
  let partNameMap = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function invalidateCache() {
    cachedCustomFmea = null;
    cachedAllFmea = null;
  }

  function loadCustomFmea() {
    if (cachedCustomFmea !== null) return cachedCustomFmea;
    try {
      const raw = localStorage.getItem(CUSTOM_FMEA_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      cachedCustomFmea = Array.isArray(arr) ? arr : [];
    } catch (e) {
      cachedCustomFmea = [];
    }
    return cachedCustomFmea;
  }

  function saveCustomFmea(arr) {
    const clean = Array.isArray(arr) ? arr : [];
    cachedCustomFmea = clean;
    cachedAllFmea = null;
    try { localStorage.setItem(CUSTOM_FMEA_KEY, JSON.stringify(clean)); } catch (e) {}
  }

  function getAllFmea() {
    if (cachedAllFmea !== null) return cachedAllFmea;
    const base = (global.KBN_FMEA_DATA && global.KBN_FMEA_DATA.fmea) || [];
    const custom = loadCustomFmea();
    cachedAllFmea = custom.concat(base).sort((a, b) =>
      ((Number(b.s) || 1) * (Number(b.o) || 1) * (Number(b.d) || 1)) -
      ((Number(a.s) || 1) * (Number(a.o) || 1) * (Number(a.d) || 1))
    );
    return cachedAllFmea;
  }

  function getSciEntries() {
    if (cachedSciEntries !== null) return cachedSciEntries;
    const DATA = global.KBN_FMEA_DATA;
    cachedSciEntries = Object.entries((DATA && DATA.science) || {});
    return cachedSciEntries;
  }

  function getPartName(pid) {
    if (!partNameMap) {
      partNameMap = Object.create(null);
      const parts = (global.KBN_M1_TRUTH && global.KBN_M1_TRUTH.parts) || [];
      for (let i = 0; i < parts.length; i++) partNameMap[parts[i].id] = parts[i].name;
    }
    return partNameMap[pid] || String(pid || '').toUpperCase();
  }

  function rpnBadge(item) {
    const rpn = (Number(item.s) || 1) * (Number(item.o) || 1) * (Number(item.d) || 1);
    const cls = rpn >= 200 ? 'high' : (rpn >= 120 ? 'med' : 'low');
    return { rpn, cls };
  }

  function resetTree(item) {
    treeHistory = [];
    treeCurrentIdx = 0;
    treeResult = null;
    selectedFmeaId = item ? item.id : null;
  }

  function openSvgZoom(title, svgHtml) {
    ensureModals();
    const modal = document.getElementById('fmea-svg-modal');
    if (!modal) return;
    zoomScale = 1;
    document.getElementById('fmea-svg-modal-title').textContent = title || 'Sơ đồ cơ chế kỹ thuật';
    const vp = document.getElementById('fmea-svg-viewport');
    vp.innerHTML = '<div class="fmea-svg-inner" id="fmea-svg-inner">' + svgHtml + '</div>';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    updateZoomButtons();
  }

  function closeSvgZoom() {
    const modal = document.getElementById('fmea-svg-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function closeAddFmeaModal() {
    const m = document.getElementById('fmea-add-modal');
    if (m) {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
    }
  }

  function updateZoomButtons() {
    const inner = document.getElementById('fmea-svg-inner');
    if (inner) inner.style.transform = 'scale(' + zoomScale + ')';
    document.querySelectorAll('[data-svg-zoom]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.svgZoom) === zoomScale);
    });
  }

  function buildFmeaListHtml(allFmea, q) {
    const filteredFmea = allFmea.filter((item) => {
      if (activeDomain !== 'Tất cả' && item.domain !== activeDomain) return false;
      if (!q) return true;
      const hay = (item.title + ' ' + item.domain + ' ' + (item.symptom || '') + ' ' + (item.rootCause || '') + ' ' + (item.partIds || []).join(' ')).toLowerCase();
      return hay.includes(q);
    });
    return `
      <div class="fmea-count-line">Hiển thị <strong>${filteredFmea.length}</strong> / ${allFmea.length} cây chẩn đoán (sắp xếp theo RPN giảm dần)</div>
      <div class="ws-card">
        ${filteredFmea.length === 0 ? '<div class="ws-row"><div class="ws-row-meta">Không tìm thấy ca lỗi phù hợp.</div></div>' : filteredFmea.map((item) => {
          const b = rpnBadge(item);
          const chips = (item.partIds || []).slice(0, 3).map((pid) => `<button type="button" class="fmea-part-tag kbn-part-btn" data-part-sheet="${esc(pid)}" title="Chạm xem chi tiết 3D / FMEA / Sáng kiến">${esc(String(pid).toUpperCase())}</button>`).join('');
          return `
            <div class="ws-row fmea-item-row" data-open-fmea="${esc(item.id)}" role="button" tabindex="0">
              <div class="ws-row-main">
                <div class="fmea-meta-top">
                  <span class="fmea-rpn ${b.cls}">RPN ${b.rpn}</span>
                  <span class="fmea-dom">${esc(item.domain)}</span>
                  ${item.isCustom ? '<span class="ws-pill verified">Tự thêm</span>' : ''}${item.needsGlueVerify ? '<span class="ws-pill needs-test">Chờ xác minh dán keo</span>' : ''}
                </div>
                <div class="ws-row-title">${esc(item.title)}</div>
                <div class="fmea-tags-row">${chips}</div>
              </div>
              ${item.isCustom ? `<button type="button" class="tool-toggle-btn" data-del-fmea="${esc(item.id)}" aria-label="Xóa ca lỗi" style="margin-right:6px;padding:4px 8px;font-size:12px">Xóa</button>` : ''}
              <span class="fmea-chevron">›</span>
            </div>`;
        }).join('')}
      </div>`;
  }

  function buildSciListHtml(sciEntries, q) {
    const filteredSci = sciEntries.filter(([k, v]) => {
      if (!q) return true;
      return (k + ' ' + v.title + ' ' + (v.formula || '') + ' ' + (v.whyProblem || '')).toLowerCase().includes(q);
    });
    return `
      <div class="fmea-count-line">Thư viện <strong>${filteredSci.length}</strong> / ${sciEntries.length} chuyên đề cơ chế khoa học (chạm sơ đồ để phóng to)</div>
      ${filteredSci.map(([key, sc]) => `
        <article class="tool-card">
          <div class="tool-head">
            <div>
              <div class="tool-num">${key === 'kbn_ond1m_notch' || key === 'kbn_boost_650nm' ? 'Mới · Chuẩn Luận chứng V2.0' : 'Chuyên đề vật lý KBN-M1'}</div>
              <h2 class="tool-h">${esc(sc.title)}</h2>
            </div>
            <button type="button" class="ws-3d-chip" data-zoom-sci="${esc(key)}">Phóng to</button>
          </div>
          ${sc.formula ? `<div class="fmea-formula">${esc(sc.formula)}</div>` : ''}
          <div class="fmea-svg-box" data-zoom-sci="${esc(key)}" title="Chạm để phóng to">${sc.svg || ''}</div>
          <p class="tool-desc" style="margin-top:8px"><strong>Cơ chế gây lỗi:</strong> ${esc(sc.whyProblem || '')}</p>
          <p class="tool-desc" style="margin-bottom:0"><strong>Nguyên lý khắc phục:</strong> ${esc(sc.whySolution || '')}</p>
        </article>
      `).join('')}`;
  }

  function renderFmeaPane() {
    const host = document.getElementById('ws-pane-fmea');
    const DATA = global.KBN_FMEA_DATA;
    const TRUTH = global.KBN_M1_TRUTH;
    if (!host || !DATA || !TRUTH) return;
    rendered = true;
    bindEvents();

    const allFmea = getAllFmea();
    const sciEntries = getSciEntries();
    const q = searchQuery.trim().toLowerCase();

    let bodyHtml = '';

    if (activeMode === 'fmea') {
      const activeItem = selectedFmeaId ? allFmea.find((x) => x.id === selectedFmeaId) : null;
      if (activeItem) {
        bodyHtml = renderFmeaDetailHtml(activeItem, DATA.science || {}, allFmea.length);
      } else {
        bodyHtml = `
          <div class="fmea-search-row">
            <input type="search" id="fmea-search-input" class="fmea-search" placeholder="Tìm hiện tượng, mã p01–p30, cụm lỗi..." value="${esc(searchQuery)}">
            <button type="button" class="tool-toggle-btn primary" id="btn-add-fmea">+ Ca lỗi</button>
          </div>
          <div class="ws-sub-filter">
            ${DOMAINS.map((d) => `<button type="button" class="ws-filter-btn${d === activeDomain ? ' active' : ''}" data-fmea-domain="${esc(d)}">${esc(d)}</button>`).join('')}
          </div>
          <div id="fmea-results-body">${buildFmeaListHtml(allFmea, q)}</div>
        `;
      }
    } else if (activeMode === 'science') {
      bodyHtml = `
        <div class="fmea-search-row">
          <input type="search" id="fmea-search-input" class="fmea-search" placeholder="Tìm chuyên đề quang học, ÔNĐ-1M, Boost, gioăng..." value="${esc(searchQuery)}">
        </div>
        <div id="fmea-results-body">${buildSciListHtml(sciEntries, q)}</div>
      `;
    } else {
      bodyHtml = `
        <div class="ws-section-title">4 Khoảng trống cần đo thực nghiệm (Trích từ Luận chứng V2.0)</div>
        <div class="ws-card">
          ${TRUTH.experimentalGaps.map((g) => `
            <div class="ws-row">
              <div class="ws-row-main">
                <div class="ws-row-title">${esc(g.label)} <span style="color:var(--blue)">(${esc(g.target)})</span></div>
                <div class="ws-row-meta">${esc(g.detail)}</div>
              </div>
              <span class="ws-pill needs-test">Cần đo</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    host.innerHTML = `
      <div class="ws-hero-card">
        <div class="ws-kicker">Chẩn đoán dây chuyền · Giai đoạn 3</div>
        <h1 class="ws-title">${allFmea.length} Cây FMEA &amp; ${sciEntries.length} Chuyên Đề Khoa Học</h1>
        <p class="ws-sub">Hỏi-đáp khoanh vùng nguyên nhân theo từng bước, ánh xạ trực tiếp tới 30 chi tiết 3D (p01–p30) và bổ sung chuyên đề ÔNĐ-1M, mạch Boost 650 nm.</p>
        <div class="ws-segmented" role="tablist" aria-label="Chọn chế độ chẩn đoán">
          <button type="button" class="ws-seg-item${activeMode === 'fmea' ? ' active' : ''}" data-fmea-mode="fmea">${allFmea.length} Cây FMEA</button>
          <button type="button" class="ws-seg-item${activeMode === 'science' ? ' active' : ''}" data-fmea-mode="science">${sciEntries.length} Chuyên đề</button>
          <button type="button" class="ws-seg-item${activeMode === 'gaps' ? ' active' : ''}" data-fmea-mode="gaps">${TRUTH.experimentalGaps.length} Cần đo</button>
        </div>
      </div>
      ${bodyHtml}
    `;
  }

  function renderFmeaDetailHtml(item, scienceMap, totalCount) {
    const b = rpnBadge(item);
    const steps = item.steps || [];
    const curStep = steps[treeCurrentIdx];
    const mech = scienceMap[item.mechKey];

    let treeBoxHtml = '';
    if (treeResult) {
      treeBoxHtml = `
        <div class="fmea-result-box">
          <div class="tool-num" style="color:var(--green)">KẾT LUẬN CHẨN ĐOÁN</div>
          <p class="fmea-result-text">${esc(treeResult)}</p>
          <div class="tool-bar-actions">
            <button type="button" class="tool-toggle-btn" id="btn-tree-back">‹ Quay lại bước trước</button>
            <button type="button" class="tool-toggle-btn primary" id="btn-tree-reset">Chẩn đoán lại từ đầu</button>
          </div>
        </div>
      `;
    } else if (curStep) {
      treeBoxHtml = `
        <div class="fmea-step-box">
          <div class="tool-num">Cây hỏi-đáp · Bước ${treeCurrentIdx + 1} / ${steps.length}</div>
          <p class="fmea-step-q">${esc(curStep.q)}</p>
          <div class="tool-bar-actions">
            <button type="button" class="tool-toggle-btn primary" data-tree-ans="yes">Có (Đúng hiện tượng)</button>
            <button type="button" class="tool-toggle-btn" data-tree-ans="no">Không</button>
            ${treeHistory.length > 0 ? '<button type="button" class="tool-toggle-btn" id="btn-tree-back">‹ Quay lại</button>' : ''}
          </div>
        </div>
      `;
    }

    const partChips = (item.partIds || []).map((pid) =>
      `<button type="button" class="ws-3d-chip" data-open-3d-part="${esc(pid)}">Xem 3D: ${esc(String(pid).toUpperCase())} · ${esc(getPartName(pid))}</button>`
    ).join('');

    return `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap">
        <button type="button" class="tool-toggle-btn" id="btn-fmea-back">‹ Danh sách ${totalCount} cây FMEA</button>
        ${item.isCustom ? `<button type="button" class="tool-toggle-btn" data-del-fmea="${esc(item.id)}">Xóa ca lỗi này</button>` : ''}
      </div>
      <article class="tool-card">
        <div class="fmea-meta-top" style="margin-bottom:6px">
          <span class="fmea-rpn ${b.cls}">RPN ${b.rpn} (S:${Number(item.s) || 1} × O:${Number(item.o) || 1} × D:${Number(item.d) || 1})</span>
          <span class="fmea-dom">${esc(item.domain)}</span>
        </div>
        <h2 class="tool-h" style="font-size:18px;margin-bottom:8px">${esc(item.title)}</h2>
        ${item.needsGlueVerify ? '<div class="tool-caution">Lưu ý công nghệ: Ca lỗi này giả định Lăng kính (p01) cố định bằng keo epoxy/UV. Cụm 01 Z181 có kẹp cơ khí Gioăng ép (p04) &amp; Tấm ép (p05) — cần đối chiếu mẫu tháo thực tế trước khi áp dụng.</div>' : ''}<p class="tool-desc"><strong>Hiện tượng:</strong> ${esc(item.symptom || '')}</p>
        <div class="ws-badge-row" style="margin-bottom:12px">${partChips}</div>
        ${treeBoxHtml}
        <div class="fmea-info-block">
          <div><strong>Nguyên nhân gốc:</strong> ${esc(item.rootCause || '')}</div>
          <div style="margin-top:6px"><strong>Biện pháp phòng ngừa:</strong> ${esc(item.prevent || '')}</div>
        </div>
      </article>
      ${mech ? `
        <article class="tool-card">
          <div class="tool-head">
            <div>
              <div class="tool-num">Cơ chế khoa học liên kết</div>
              <h3 class="tool-h">${esc(mech.title)}</h3>
            </div>
            <button type="button" class="ws-3d-chip" data-zoom-sci="${esc(item.mechKey)}">Phóng to</button>
          </div>
          ${mech.formula ? `<div class="fmea-formula">${esc(mech.formula)}</div>` : ''}
          <div class="fmea-svg-box" data-zoom-sci="${esc(item.mechKey)}">${mech.svg || ''}</div>
          <p class="tool-desc" style="margin-top:8px;margin-bottom:0">${esc(mech.whySolution || '')}</p>
        </article>
      ` : ''}
    `;
  }

  function ensureModals() {
    if (document.getElementById('fmea-svg-modal')) return;
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="fmea-modal" id="fmea-svg-modal" role="dialog" aria-modal="true" aria-hidden="true">
        <div class="fmea-modal-card">
          <div class="fmea-modal-head">
            <strong id="fmea-svg-modal-title">Sơ đồ cơ chế kỹ thuật</strong>
            <button type="button" class="tool-toggle-btn" id="btn-close-svg-modal">Đóng</button>
          </div>
          <div class="tool-bar-actions" style="margin-top:0;margin-bottom:10px">
            <button type="button" class="tool-toggle-btn active" data-svg-zoom="1">1×</button>
            <button type="button" class="tool-toggle-btn" data-svg-zoom="1.5">1.5×</button>
            <button type="button" class="tool-toggle-btn" data-svg-zoom="2">2×</button>
          </div>
          <div class="fmea-svg-viewport" id="fmea-svg-viewport"></div>
        </div>
      </div>

      <div class="fmea-modal" id="fmea-add-modal" role="dialog" aria-modal="true" aria-hidden="true">
        <div class="fmea-modal-card">
          <div class="fmea-modal-head">
            <strong>Ghi nhận ca lỗi dây chuyền mới</strong>
            <button type="button" class="tool-toggle-btn" id="btn-close-add-fmea">Đóng</button>
          </div>
          <div class="tool-grid">
            <label class="tool-field tool-field-full">
              <span>Tên dạng lỗi / Hiện tượng</span>
              <input id="newFmeaTitle" type="text" placeholder="VD: Lệch tâm dấu ngắm sau thử nhiệt 50°C">
            </label>
            <label class="tool-field">
              <span>Lĩnh vực</span>
              <select id="newFmeaDomain">
                ${DOMAINS.slice(1).map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join('')}
              </select>
            </label>
            <label class="tool-field">
              <span>Chi tiết chính (3D)</span>
              <select id="newFmeaPart">
                ${((global.KBN_M1_TRUTH && global.KBN_M1_TRUTH.parts) || []).map((p) => `<option value="${esc(p.id)}">${esc(p.id.toUpperCase())} · ${esc(p.name)}</option>`).join('')}
              </select>
            </label>
            <label class="tool-field"><span>Mức nặng S (1–10)</span><input id="newFmeaS" type="number" min="1" max="10" value="7"></label>
            <label class="tool-field"><span>Tần suất O (1–10)</span><input id="newFmeaO" type="number" min="1" max="10" value="5"></label>
            <label class="tool-field"><span>Khó phát hiện D (1–10)</span><input id="newFmeaD" type="number" min="1" max="10" value="5"></label>
            <label class="tool-field tool-field-full">
              <span>Nguyên nhân gốc &amp; Hướng khắc phục</span>
              <input id="newFmeaRoot" type="text" placeholder="Nhập mô tả thực tế ghi nhận tại xưởng...">
            </label>
          </div>
          <div class="tool-bar-actions">
            <button type="button" class="tool-toggle-btn primary" id="btn-save-new-fmea">Lưu ca lỗi (Ngoại tuyến)</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
  }

  function clampRating(rawVal, fallback) {
    if (rawVal === '' || rawVal == null) return fallback;
    const n = Number(rawVal);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(10, Math.max(1, Math.round(n)));
  }

  function bindEvents() {
    if (eventsBound) return;
    const host = document.getElementById('ws-pane-fmea');
    if (!host) return;
    eventsBound = true;
    ensureModals();

    host.addEventListener('input', (e) => {
      if (e.target.id === 'fmea-search-input') {
        searchQuery = e.target.value;
        clearTimeout(searchDebounceId);
        searchDebounceId = setTimeout(() => {
          const box = document.getElementById('fmea-results-body');
          const DATA = global.KBN_FMEA_DATA;
          if (box && DATA) {
            const q = searchQuery.trim().toLowerCase();
            if (activeMode === 'fmea') box.innerHTML = buildFmeaListHtml(getAllFmea(), q);
            else if (activeMode === 'science') box.innerHTML = buildSciListHtml(getSciEntries(), q);
          } else {
            renderFmeaPane();
          }
        }, 90);
      }
    });

    host.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const openRow = e.target.closest('[data-open-fmea]');
        if (openRow && !e.target.closest('.kbn-part-btn')) {
          e.preventDefault();
          const item = getAllFmea().find((x) => x.id === openRow.dataset.openFmea);
          if (item) {
            resetTree(item);
            renderFmeaPane();
          }
        }
      }
    });

    host.addEventListener('click', (e) => {
      const modeBtn = e.target.closest('[data-fmea-mode]');
      if (modeBtn) {
        activeMode = modeBtn.dataset.fmeaMode;
        selectedFmeaId = null;
        renderFmeaPane();
        return;
      }
      const domBtn = e.target.closest('[data-fmea-domain]');
      if (domBtn) {
        activeDomain = domBtn.dataset.fmeaDomain;
        renderFmeaPane();
        return;
      }
      const delFmeaBtn = e.target.closest('[data-del-fmea]');
      if (delFmeaBtn) {
        e.stopPropagation();
        const delId = delFmeaBtn.dataset.delFmea;
        const nextCustom = loadCustomFmea().filter((x) => x.id !== delId);
        saveCustomFmea(nextCustom);
        if (selectedFmeaId === delId) selectedFmeaId = null;
        if (global.kbnShowToast) global.kbnShowToast('Đã xóa ca lỗi tự thêm');
        renderFmeaPane();
        return;
      }
      if (e.target.closest('.kbn-part-btn')) return;
      const openRow = e.target.closest('[data-open-fmea]');
      if (openRow) {
        const item = getAllFmea().find((x) => x.id === openRow.dataset.openFmea);
        if (item) {
          resetTree(item);
          renderFmeaPane();
        }
        return;
      }
      if (e.target.id === 'btn-fmea-back') {
        selectedFmeaId = null;
        renderFmeaPane();
        return;
      }
      const ansBtn = e.target.closest('[data-tree-ans]');
      if (ansBtn && selectedFmeaId) {
        const item = getAllFmea().find((x) => x.id === selectedFmeaId);
        const step = item && item.steps && item.steps[treeCurrentIdx];
        if (!step) return;
        const ans = ansBtn.dataset.treeAns;
        treeHistory.push({ stepIdx: treeCurrentIdx, prevResult: treeResult });
        if (ans === 'yes') {
          if (step.yesResult) treeResult = step.yesResult;
          else if (typeof step.yesNext === 'number') treeCurrentIdx = step.yesNext;
          else treeResult = item.rootCause || 'Đã xác định nguyên nhân.';
        } else {
          if (step.noResult) treeResult = step.noResult;
          else if (typeof step.noNext === 'number') treeCurrentIdx = step.noNext;
          else treeResult = item.prevent || 'Kiểm tra bước tiếp theo theo quy trình.';
        }
        renderFmeaPane();
        return;
      }
      if (e.target.id === 'btn-tree-back') {
        const prev = treeHistory.pop();
        if (prev) {
          treeCurrentIdx = prev.stepIdx;
          treeResult = prev.prevResult;
          renderFmeaPane();
        }
        return;
      }
      if (e.target.id === 'btn-tree-reset') {
        const item = getAllFmea().find((x) => x.id === selectedFmeaId);
        resetTree(item);
        renderFmeaPane();
        return;
      }
      const zoomEl = e.target.closest('[data-zoom-sci]');
      if (zoomEl) {
        const sc = global.KBN_FMEA_DATA && global.KBN_FMEA_DATA.science && global.KBN_FMEA_DATA.science[zoomEl.dataset.zoomSci];
        if (sc) openSvgZoom(sc.title, sc.svg);
        return;
      }
      if (e.target.id === 'btn-add-fmea') {
        const m = document.getElementById('fmea-add-modal');
        if (m) { m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); }
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const svgModal = document.getElementById('fmea-svg-modal');
      if (svgModal && svgModal.classList.contains('open')) {
        closeSvgZoom();
        return;
      }
      const addModal = document.getElementById('fmea-add-modal');
      if (addModal && addModal.classList.contains('open')) {
        closeAddFmeaModal();
      }
    });

    document.addEventListener('click', (e) => {
      if (e.target.id === 'btn-close-svg-modal' || e.target.id === 'fmea-svg-modal') closeSvgZoom();
      const zBtn = e.target.closest('[data-svg-zoom]');
      if (zBtn) { zoomScale = Number(zBtn.dataset.svgZoom) || 1; updateZoomButtons(); }
      if (e.target.id === 'btn-close-add-fmea' || e.target.id === 'fmea-add-modal') {
        closeAddFmeaModal();
      }
      if (e.target.id === 'btn-save-new-fmea') {
        const titleInp = document.getElementById('newFmeaTitle');
        const title = (titleInp.value || '').trim();
        if (!title) {
          if (global.kbnShowToast) global.kbnShowToast('Vui lòng nhập tên dạng lỗi / hiện tượng');
          titleInp.focus();
          return;
        }
        const domain = document.getElementById('newFmeaDomain').value;
        const partId = document.getElementById('newFmeaPart').value;
        const s = clampRating(document.getElementById('newFmeaS').value, 7);
        const o = clampRating(document.getElementById('newFmeaO').value, 5);
        const d = clampRating(document.getElementById('newFmeaD').value, 5);
        const root = (document.getElementById('newFmeaRoot').value || '').trim() || 'Đang theo dõi tại dây chuyền.';
        const custom = loadCustomFmea().slice();
        custom.unshift({
          id: 'custom_' + Date.now(),
          isCustom: true,
          title,
          domain,
          symptom: title,
          s, o, d,
          rootCause: root,
          prevent: 'Cập nhật bảng kiểm KCS sau khi xác minh thực nghiệm.',
          partIds: [partId],
          mechKey: 'kcs_spc',
          steps: [{ q: 'Bước 1 — Đã kiểm tra trực tiếp chi tiết ' + partId.toUpperCase() + ' theo dung sai Z181 chưa?', yesResult: root, noResult: 'Tiến hành kiểm tra trực quan và đo kiểm chi tiết ' + partId.toUpperCase() + ' trước khi lắp.' }]
        });
        saveCustomFmea(custom);
        document.getElementById('newFmeaTitle').value = '';
        document.getElementById('newFmeaRoot').value = '';
        closeAddFmeaModal();
        renderFmeaPane();
      }
    });
  }

  function ensureRendered() {
    if (!rendered) renderFmeaPane();
  }

  function filterByPart(partId) {
    selectedFmeaId = null;
    activeMode = 'fmea';
    activeDomain = 'Tất cả';
    searchQuery = String(partId || '').toLowerCase();
    renderFmeaPane();
  }

  function openGaps() {
    selectedFmeaId = null;
    activeMode = 'gaps';
    renderFmeaPane();
  }

  global.KBN_FMEA_ENGINE = { renderFmeaPane, ensureRendered, invalidateCache, filterByPart, openGaps };

  if (typeof document !== 'undefined') {
    const init = () => {
      document.addEventListener('kbn:workspace-change', (ev) => {
        const d = ev && ev.detail;
        if (d && d.workspace === 'workshop' && d.tab === 'fmea') ensureRendered();
      });
      const inFmea = document.body.getAttribute('data-workspace') === 'workshop' &&
        document.getElementById('ws-pane-fmea') &&
        document.getElementById('ws-pane-fmea').classList.contains('active');
      if (inFmea) renderFmeaPane();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
