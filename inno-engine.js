/**
 * KBN-M1 2-Tier Initiative Workshop, Word (.doc) Exporter & Verified Stats/Backup — Phase 4 (Optimized)
 * Nguyên tắc dữ liệu thật: Số liệu ước tính cũ từ v9 chỉ hiển thị dạng chữ mờ tham khảo,
 * TUYỆT ĐỐI KHÔNG cộng vào tổng ROI/giờ tiết kiệm cho đến khi người dùng bấm Xác nhận thực đo.
 */
(function (global) {
  'use strict';

  const USER_INNO_STATE_KEY = 'kbn_m1_inno_actuals_v1'; // { [id]: { verified, costK, freq, mins, hourRateK, defectBefore, defectAfter, milestones, scores, trials, photos } }
  const CUSTOM_INNO_KEY = 'kbn_m1_custom_inno_v1';
  const CUSTOM_FMEA_KEY = 'kbn_m1_custom_fmea_v1';
  const MILESTONE_LABELS = [
    '1. Khảo sát & Đo chuẩn gốc',
    '2. Thiết kế / Chế tạo mẫu thử',
    '3. Thử nghiệm thực tế tại xưởng',
    '4. Hoàn thiện hồ sơ trình Hội đồng'
  ];
  const SCORE_LABELS = [
    ['novelty', 'Tính mới'],
    ['feasibility', 'Khả thi'],
    ['efficiency', 'Hiệu quả'],
    ['scalability', 'Nhân rộng'],
    ['safety', 'An toàn']
  ];
  const DOMAINS = [
    'Tất cả',
    'Điện tử & Nguồn LED',
    'Cơ khí & Làm kín',
    'Quang học & Chuẩn trực',
    'Lắp Lăng Kính',
    'Kiểm định & KCS'
  ];

  let activeTier = 'all'; // 'all' | '1' | '2' | 'verified'
  let activeDomain = 'Tất cả';
  let searchQuery = '';
  let selectedId = null;

  let innoRendered = false;
  let statsRendered = false;
  let statsDirty = true;
  let eventsBound = false;
  let searchDebounceId = null;
  let scoreSaveTimerId = null;

  // In-memory caches to prevent repeated JSON.parse of multi-MB photo payloads
  let cachedActualMap = null;
  let cachedCustomInno = null;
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
    cachedActualMap = null;
    cachedCustomInno = null;
    statsDirty = true;
  }

  function loadActualMap() {
    if (cachedActualMap !== null) return cachedActualMap;
    try {
      const parsed = JSON.parse(localStorage.getItem(USER_INNO_STATE_KEY) || '{}');
      cachedActualMap = (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
    } catch (e) {
      cachedActualMap = {};
    }
    return cachedActualMap;
  }

  function saveActualMap(map) {
    const clean = (map && typeof map === 'object' && !Array.isArray(map)) ? map : {};
    try {
      localStorage.setItem(USER_INNO_STATE_KEY, JSON.stringify(clean));
      cachedActualMap = clean;
      statsDirty = true;
      return true;
    } catch (e) {
      cachedActualMap = null; // Force re-read of last valid persisted state
      if (global.kbnShowToast) {
        global.kbnShowToast('Bộ nhớ đầy (5MB) — hãy xuất sao lưu JSON hoặc xóa bớt ảnh!');
      }
      return false;
    }
  }

  function loadCustomInno() {
    if (cachedCustomInno !== null) return cachedCustomInno;
    try {
      const a = JSON.parse(localStorage.getItem(CUSTOM_INNO_KEY) || '[]');
      cachedCustomInno = Array.isArray(a) ? a : [];
    } catch (e) {
      cachedCustomInno = [];
    }
    return cachedCustomInno;
  }

  function saveCustomInno(arr) {
    const clean = Array.isArray(arr) ? arr : [];
    try {
      localStorage.setItem(CUSTOM_INNO_KEY, JSON.stringify(clean));
      cachedCustomInno = clean;
      statsDirty = true;
      return true;
    } catch (e) {
      cachedCustomInno = null;
      if (global.kbnShowToast) {
        global.kbnShowToast('Bộ nhớ đầy (5MB) — không thể lưu sáng kiến mới!');
      }
      return false;
    }
  }

  function getActual(id) {
    const map = loadActualMap();
    const cur = map[id] || {};
    return {
      verified: !!cur.verified,
      costK: cur.costK != null && cur.costK !== '' && Number.isFinite(Number(cur.costK)) ? Number(cur.costK) : null,
      freq: cur.freq != null && cur.freq !== '' && Number.isFinite(Number(cur.freq)) ? Number(cur.freq) : null,
      mins: cur.mins != null && cur.mins !== '' && Number.isFinite(Number(cur.mins)) ? Number(cur.mins) : null,
      hourRateK: cur.hourRateK != null && cur.hourRateK !== '' && Number.isFinite(Number(cur.hourRateK)) ? Number(cur.hourRateK) : null,
      defectBefore: cur.defectBefore != null && cur.defectBefore !== '' && Number.isFinite(Number(cur.defectBefore)) ? Number(cur.defectBefore) : null,
      defectAfter: cur.defectAfter != null && cur.defectAfter !== '' && Number.isFinite(Number(cur.defectAfter)) ? Number(cur.defectAfter) : null,
      milestones: Array.isArray(cur.milestones) && cur.milestones.length === 4 ? cur.milestones.slice() : [false, false, false, false],
      scores: Object.assign({ novelty: '', feasibility: '', efficiency: '', scalability: '', safety: '' }, cur.scores || {}),
      trials: Array.isArray(cur.trials) ? cur.trials.slice() : [],
      photos: Array.isArray(cur.photos) ? cur.photos.slice() : []
    };
  }

  function patchActual(id, patch) {
    const map = Object.assign({}, loadActualMap());
    map[id] = Object.assign(getActual(id), patch);
    const savedOk = saveActualMap(map);
    return { _savedOk: savedOk, actual: map[id] };
  }

  function getAllInno() {
    const base = global.KBN_INNO_DATA || [];
    return loadCustomInno().concat(base);
  }

  function getPartName(pid) {
    if (!partNameMap) {
      partNameMap = Object.create(null);
      const parts = (global.KBN_M1_TRUTH && global.KBN_M1_TRUTH.parts) || [];
      for (let i = 0; i < parts.length; i++) partNameMap[parts[i].id] = parts[i].name;
    }
    return partNameMap[pid] || String(pid || '').toUpperCase();
  }

  // Strict Verified-Only ROI Calculator (Exported for automated testing)
  function computeVerifiedStats(allItems, actualMap) {
    const items = Array.isArray(allItems) ? allItems : getAllInno();
    const aMap = actualMap && typeof actualMap === 'object' ? actualMap : loadActualMap();
    let verifiedCount = 0;
    let withMilestones = 0;
    let totalHoursMonth = 0;
    let totalCostK = 0;
    let totalMonthlyValueK = 0;
    let totalTrials = 0;

    items.forEach((item) => {
      const act = aMap && aMap[item.id];
      if (!act) return;
      const hasMs = Array.isArray(act.milestones) && act.milestones.some(Boolean);
      const hasTr = Array.isArray(act.trials) && act.trials.length > 0;
      if (hasTr) totalTrials += act.trials.length;
      if (hasMs || hasTr) withMilestones += 1;
      if (!act.verified) return; // HARD GATE: Never include dimmed refEstimate!
      verifiedCount += 1;
      const freq = Number(act.freq) || 0;
      const mins = Number(act.mins) || 0;
      const hrs = (freq * mins) / 60;
      const rate = Number(act.hourRateK) || 0;
      const cost = Number(act.costK) || 0;
      totalHoursMonth += hrs;
      totalCostK += cost;
      totalMonthlyValueK += hrs * rate;
    });

    const paybackMonths = totalMonthlyValueK > 0 ? (totalCostK / totalMonthlyValueK) : null;
    return {
      totalCount: items.length,
      withMilestones,
      verifiedCount,
      totalHoursMonth,
      totalCostK,
      totalMonthlyValueK,
      paybackMonths,
      totalTrials
    };
  }

  function safePhotoSrc(src) {
    return typeof src === 'string' && /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(src) ? src : '';
  }

  function buildWordDocHtml(item, act) {
    const TRUTH = global.KBN_M1_TRUTH;
    const partsText = (item.partIds || []).map((pid) => String(pid).toUpperCase() + ' (' + getPartName(pid) + ')').join(', ');
    const hrsMonth = act.verified && act.freq && act.mins ? ((act.freq * act.mins) / 60).toFixed(1) + ' giờ/tháng' : 'Chưa xác thực thực đo';
    const costText = act.verified && act.costK != null ? (act.costK.toLocaleString('vi-VN') + ' nghìn đồng') : 'Chưa xác thực thực đo';
    const defText = act.verified && act.defectBefore != null && act.defectAfter != null
      ? (act.defectBefore + '% → ' + act.defectAfter + '%')
      : 'Chưa xác thực thực đo';

    const msList = Array.isArray(act.milestones) && act.milestones.length === 4 ? act.milestones : [false, false, false, false];
    const msRows = MILESTONE_LABELS.map((lbl, idx) => `<tr><td>${esc(lbl)}</td><td>${msList[idx] ? '<strong>Đã hoàn thành</strong>' : 'Chưa hoàn thành'}</td></tr>`).join('');
    const totalScore = SCORE_LABELS.reduce((acc, [k]) => acc + (Number(act.scores && act.scores[k]) || 0), 0);
    const hasScore = SCORE_LABELS.some(([k]) => act.scores && act.scores[k] !== '' && act.scores[k] != null);
    const scoreRows = SCORE_LABELS.map(([k, lbl]) => `<tr><td>${esc(lbl)} (0–10)</td><td>${act.scores && act.scores[k] !== '' && act.scores[k] != null ? esc(act.scores[k]) : '—'}</td></tr>`).join('');
    const cleanPhotos = (act.photos || []).map(safePhotoSrc).filter(Boolean);
    const photosHtml = cleanPhotos.length > 0
      ? cleanPhotos.map((src, i) => `<div style="display:inline-block;margin:6px 8px 6px 0;text-align:center"><img src="${src}" alt="Ảnh hiện trường ${i + 1}" style="max-width:260px;max-height:200px;border:1px solid #999"><div style="font-size:10.5pt;color:#444">Ảnh ${i + 1}</div></div>`).join('')
      : '<p style="color:#666;font-style:italic">Chưa có ảnh hiện trường đính kèm.</p>';

    const trialsRows = (act.trials || []).length > 0
      ? act.trials.map((t, i) => {
          const tot = Number(t.total) || 0;
          const pas = Number(t.pass) || 0;
          return `<tr><td>${i + 1}</td><td>${esc(t.date)}</td><td>${tot}</td><td>${pas}</td><td>${tot > 0 ? ((pas / tot) * 100).toFixed(1) + '%' : '—'}</td><td>${esc(t.note)}</td></tr>`;
        }).join('')
      : '<tr><td colspan="6" style="text-align:center;color:#666">Chưa có dữ liệu lô thử nghiệm thực tế.</td></tr>';

    return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<title>Đề cương sáng kiến - ${esc(item.title)}</title>
<style>
  body { font-family: "Times New Roman", serif; font-size: 13pt; line-height: 1.5; color: #111; margin: 24px; }
  h1 { font-size: 16pt; text-align: center; text-transform: uppercase; margin-bottom: 4px; }
  h2 { font-size: 13.5pt; margin-top: 16px; margin-bottom: 6px; border-bottom: 1px solid #999; padding-bottom: 2px; }
  .sub { text-align: center; font-style: italic; margin-bottom: 16px; color: #333; }
  table { width: 100%; border-collapse: collapse; margin: 8px 0 12px; }
  th, td { border: 1px solid #444; padding: 6px 8px; text-align: left; font-size: 12pt; }
  th { background: #eef2f7; }
  .note { background: #f8f9fa; border-left: 3px solid #0066d6; padding: 8px 10px; font-size: 11.5pt; }
</style>
</head>
<body>
  <p style="text-align:center;font-weight:bold;margin:0">TỔNG CỤC CÔNG NGHIỆP QUỐC PHÒNG — NHÀ MÁY Z181</p>
  <h1>ĐỀ CƯƠNG SÁNG KIẾN CẢI TIẾN KỸ THUẬT</h1>
  <div class="sub">Áp dụng cho sản phẩm: ${esc(TRUTH ? TRUTH.meta.fullName : 'KBN-M1')} · Phân loại: ${item.tier === 1 ? 'Cải tiến Thiết kế (' + esc(item.pathTag) + ')' : 'Cải tiến Công nghệ / Đồ gá'}</div>

  <h2>1. Thông tin chung</h2>
  <table>
    <tr><th style="width:28%">Tên sáng kiến</th><td><strong>${esc(item.title)}</strong></td></tr>
    <tr><th>Lĩnh vực</th><td>${esc(item.domain)}</td></tr>
    <tr><th>Chi tiết liên quan (3D)</th><td>${esc(partsText)}</td></tr>
    <tr><th>Trạng thái số liệu</th><td>${act.verified ? '<strong>ĐÃ XÁC THỰC THỰC ĐO TẠI ĐƠN VỊ</strong>' : '<em>Bản đề cương khung — Chờ bổ sung số liệu đo thực tế</em>'}</td></tr>
  </table>

  <h2>2. Hiện trạng &amp; Điểm nghẽn kỹ thuật</h2>
  <p>${esc(item.problem)}</p>

  <h2>3. Giải pháp cải tiến đề xuất</h2>
  <p>${esc(item.solution)}</p>

  <h2>4. Rủi ro kỹ thuật &amp; Phương án dự phòng</h2>
  <p><strong>Rủi ro:</strong> ${esc(item.risk || 'Đang đánh giá.')}</p>
  <p><strong>Dự phòng:</strong> ${esc(item.fallback || 'Đang đánh giá.')}</p>

  <h2>5. Hiệu quả dự kiến (Chỉ ghi nhận số liệu đã xác thực)</h2>
  <table>
    <tr><th>Chi phí chế tạo / triển khai</th><td>${esc(costText)}</td></tr>
    <tr><th>Thời gian tiết kiệm</th><td>${esc(hrsMonth)}</td></tr>
    <tr><th>Tỷ lệ lỗi trước → sau</th><td>${esc(defText)}</td></tr>
  </table>

  <h2>6. Tiến độ 4 mốc triển khai &amp; Tự chấm điểm Hội đồng</h2>
  <table>
    <thead><tr><th style="width:65%">Mốc triển khai</th><th>Trạng thái</th></tr></thead>
    <tbody>${msRows}</tbody>
  </table>
  <table>
    <thead><tr><th style="width:65%">Tiêu chí chấm điểm</th><th>Điểm (${hasScore ? totalScore + '/50' : 'Chưa chấm'})</th></tr></thead>
    <tbody>${scoreRows}</tbody>
  </table>

  <h2>7. Nhật ký thử nghiệm thực tế</h2>
  <table>
    <thead><tr><th>STT</th><th>Ngày thử</th><th>Số mẫu</th><th>Đạt</th><th>Tỷ lệ đạt</th><th>Ghi chú đo kiểm</th></tr></thead>
    <tbody>${trialsRows}</tbody>
  </table>

  <h2>8. Ảnh hiện trường đính kèm (${cleanPhotos.length})</h2>
  <div>${photosHtml}</div>

  <div class="note">
    <strong>Ghi chú kiểm chứng chuẩn Z181:</strong> Các thông số nền KBN-M1 đối chiếu theo hồ sơ Nhà máy Z181 (AK, STV-380, STV-215, STV-022; ghép ÔNĐ-1M; 1 pin AA 1,2–1,5 VDC ≤ 30 mA ≥ 50 giờ; bước &lt; 0,7 MOA / ±15 MOA; IPX7; TCVN 5273:2007 / ISO 1458:2002).
  </div>
</body>
</html>`;
  }

  function downloadBlob(filename, content, mime) {
    const isJson = String(mime || '').toLowerCase().includes('json');
    const blob = new Blob([isJson ? content : ('\ufeff' + content)], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 250);
  }

  function compressPhoto(file, cb, onErr) {
    const reader = new FileReader();
    reader.onerror = () => { if (onErr) onErr('Không đọc được tệp ảnh.'); };
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => { if (onErr) onErr('Định dạng ảnh không hỗ trợ (hãy chọn JPG/PNG).'); };
      img.onload = () => {
        const maxDim = 640;
        let w = img.width, h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
          else { w = Math.round((w * maxDim) / h); h = maxDim; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) { if (onErr) onErr('Không thể xử lý ảnh trên thiết bị này.'); return; }
        ctx.drawImage(img, 0, 0, w, h);
        cb(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function copyTextFallback(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => onDone(true)).catch(() => {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand('copy');
          document.body.removeChild(ta);
          onDone(ok);
        } catch (e) { onDone(false); }
      });
    } else {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        onDone(ok);
      } catch (e) { onDone(false); }
    }
  }

  function isCustomInno(item) {
    return !!(item && (item.isCustom || String(item.id || '').startsWith('u_')));
  }

  function buildInnoListHtml(all, actMap, q) {
    const filtered = all.filter((item) => {
      const act = actMap[item.id];
      if (activeTier === '1' && item.tier !== 1) return false;
      if (activeTier === '2' && item.tier !== 2) return false;
      if (activeTier === 'verified' && !(act && act.verified)) return false;
      if (activeDomain !== 'Tất cả' && item.domain !== activeDomain) return false;
      if (!q) return true;
      const hay = (item.title + ' ' + item.domain + ' ' + item.pathTag + ' ' + item.problem + ' ' + (item.partIds || []).join(' ')).toLowerCase();
      return hay.includes(q);
    });
    return `
      <div class="fmea-count-line">Hiển thị <strong>${filtered.length}</strong> / ${all.length} sáng kiến</div>
      <div class="ws-card">
        ${filtered.length === 0 ? '<div class="ws-row"><div class="ws-row-meta">Chưa có sáng kiến nào khớp bộ lọc.</div></div>' : filtered.map((item) => {
          const act = actMap[item.id];
          const isVer = !!(act && act.verified);
          const ref = item.refEstimate;
          const tierCls = item.tier === 1 ? 't1' : 't2';
          const refHint = !isVer && ref
            ? `<div class="inno-ref-dim">Tham khảo v9 (chưa đo thật): ~${esc(ref.costK)}k · ${esc(ref.defectBefore)}%→${esc(ref.defectAfter)}%</div>`
            : (isVer ? `<div class="inno-actual-line">Thực đo: Chi phí ${act.costK != null ? esc(act.costK) + 'k' : '—'} · ${act.freq && act.mins ? ((act.freq * act.mins) / 60).toFixed(1) + 'h/tháng' : 'Chưa nhập giờ'}</div>` : '');
          return `
            <div class="ws-row fmea-item-row" data-open-inno="${esc(item.id)}" role="button" tabindex="0">
              <div class="ws-row-main">
                <div class="fmea-meta-top">
                  <span class="inno-tier-badge ${tierCls}">${esc(item.pathTag)}</span>
                  <span class="fmea-dom">${esc(item.domain)}</span>
                  ${isVer ? '<span class="ws-pill verified">Đã xác thực</span>' : '<span class="inno-unver-pill">Chờ số đo thật</span>'}${item.needsGlueVerify ? '<span class="ws-pill needs-test">Chờ xác minh dán keo</span>' : ''}
                </div>
                <div class="ws-row-title">${esc(item.title)}</div>
                ${refHint}
                <div class="fmea-tags-row">${(item.partIds || []).slice(0, 3).map((pid) => `<button type="button" class="fmea-part-tag kbn-part-btn" data-part-sheet="${esc(pid)}" title="Chạm xem chi tiết 3D / FMEA / Sáng kiến">${esc(String(pid).toUpperCase())}</button>`).join('')}</div>
              </div>
              ${isCustomInno(item) ? `<button type="button" class="tool-toggle-btn" data-del-inno="${esc(item.id)}" aria-label="Xóa sáng kiến" style="margin-right:6px;padding:4px 8px;font-size:12px">Xóa</button>` : ''}
              <span class="fmea-chevron">›</span>
            </div>
          `;
        }).join('')}
      </div>`;
  }

  function renderInnoPane() {
    const host = document.getElementById('ws-pane-inno');
    if (!host) return;
    innoRendered = true;
    bindEvents();

    const all = getAllInno();
    const actMap = loadActualMap();
    const q = searchQuery.trim().toLowerCase();

    const selected = selectedId ? all.find((x) => x.id === selectedId) : null;
    if (selected) {
      host.innerHTML = renderInnoDetailHtml(selected, getActual(selected.id));
      return;
    }

    const st = computeVerifiedStats(all, actMap);
    const verifiedCount = st.verifiedCount;
    let t1Count = 0;
    for (let i = 0; i < all.length; i++) if (all[i].tier === 1) t1Count++;
    const t2Count = all.length - t1Count;
    const pctVer = st.totalCount ? Math.round((st.verifiedCount / st.totalCount) * 100) : 0;
    const pctMs = st.totalCount ? Math.round((st.withMilestones / st.totalCount) * 100) : 0;
    const shopOn = document.body.classList.contains('shop-mode');

    host.innerHTML = `
      <div class="ws-hero-card">
        <div class="ws-kicker">Xưởng Sáng Kiến 2 Tầng · Dữ liệu chuẩn Z181</div>
        <h1 class="ws-title">Kho Sáng Kiến Cải Tiến KBN-M1</h1>
        <p class="ws-sub">Gồm <strong>Tầng 1</strong> (Thiết kế PA1/PA2 từ Luận chứng) và <strong>Tầng 2</strong> (50 khung Đồ gá phân xưởng). Số liệu ước tính cũ hiển thị dạng <em>chữ mờ tham khảo</em> và bị khóa khỏi báo cáo ROI cho tới khi bạn xác nhận số đo thực tế.</p>
        <div class="ws-segmented" role="tablist" aria-label="Chọn tầng sáng kiến">
          <button type="button" class="ws-seg-item${activeTier === 'all' ? ' active' : ''}" data-inno-tier="all">Tất cả (${all.length})</button>
          <button type="button" class="ws-seg-item${activeTier === '1' ? ' active' : ''}" data-inno-tier="1">Tầng 1 (${t1Count})</button>
          <button type="button" class="ws-seg-item${activeTier === '2' ? ' active' : ''}" data-inno-tier="2">Tầng 2 (${t2Count})</button>
          <button type="button" class="ws-seg-item${activeTier === 'verified' ? ' active' : ''}" data-inno-tier="verified">Đã đo (${verifiedCount})</button>
        </div>
      </div>

      <div class="ws-quick-bar" id="ws-quick-bar">
        <div class="ws-prog-head">
          <span>Tiến độ xác minh thực tế: <strong>${st.verifiedCount}/${st.totalCount}</strong> (${pctVer}%)</span>
          <span class="ws-prog-sub">Đang thử nghiệm: ${st.withMilestones}</span>
        </div>
        <div class="ws-prog-track" role="progressbar" aria-valuenow="${pctVer}" aria-valuemin="0" aria-valuemax="100">
          <div class="ws-prog-fill-ms" style="width:${Math.max(pctVer, pctMs)}%"></div>
          <div class="ws-prog-fill-ver" style="width:${pctVer}%"></div>
        </div>
        <div class="ws-quick-actions">
          <button type="button" class="ws-quick-pill warn" data-jump-gaps="1">4 hạng mục cần đo thực nghiệm ›</button>
          <button type="button" class="ws-quick-pill${shopOn ? ' active' : ''}" data-shop-mode-toggle="pill" aria-pressed="${shopOn}">${shopOn ? 'Chế độ Xưởng: BẬT' : 'Chế độ Xưởng'}</button>
        </div>
      </div>

      <div class="fmea-search-row">
        <input type="search" id="inno-search-input" class="fmea-search" placeholder="Tìm sáng kiến, PA1/PA2, mã chi tiết p01–p30..." value="${esc(searchQuery)}">
        <button type="button" class="tool-toggle-btn primary" id="btn-add-inno">+ Sáng kiến</button>
      </div>

      <div class="ws-sub-filter">
        ${DOMAINS.map((d) => `<button type="button" class="ws-filter-btn${d === activeDomain ? ' active' : ''}" data-inno-domain="${esc(d)}">${esc(d)}</button>`).join('')}
      </div>

      <div id="inno-results-body">${buildInnoListHtml(all, actMap, q)}</div>
    `;
  }

  function renderInnoDetailHtml(item, act) {
    const ref = item.refEstimate;
    const ph = (key, fallback) => ref && ref[key] != null ? ('Tham khảo v9: ' + ref[key]) : fallback;
    const partChips = (item.partIds || []).map((pid) =>
      `<button type="button" class="ws-3d-chip" data-open-3d-part="${esc(pid)}">Xem 3D: ${esc(String(pid).toUpperCase())} · ${esc(getPartName(pid))}</button>`
    ).join('');

    const totalScore = SCORE_LABELS.reduce((acc, [k]) => acc + (Number(act.scores && act.scores[k]) || 0), 0);
    const hasScore = SCORE_LABELS.some(([k]) => act.scores && act.scores[k] !== '' && act.scores[k] != null);
    const tierCls = item.tier === 1 ? 't1' : 't2';

    return `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap">
        <button type="button" class="tool-toggle-btn" id="btn-inno-back">‹ Danh sách sáng kiến</button>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${isCustomInno(item) ? `<button type="button" class="tool-toggle-btn" data-del-inno="${esc(item.id)}">Xóa</button>` : ''}
          <button type="button" class="tool-toggle-btn primary" id="btn-export-word">Xuất Word (.doc)</button>
          <button type="button" class="tool-toggle-btn" id="btn-copy-brief">Sao chép</button>
        </div>
      </div>

      <article class="tool-card">
        <div class="fmea-meta-top" style="margin-bottom:6px">
          <span class="inno-tier-badge ${tierCls}">${esc(item.pathTag)}</span>
          <span class="fmea-dom">${esc(item.domain)}</span>
          ${act.verified ? '<span class="ws-pill verified">Đã xác thực thực đo</span>' : '<span class="inno-unver-pill">Chưa xác thực — Khóa ROI</span>'}
        </div>
        <h2 class="tool-h" style="font-size:18px;margin-bottom:8px">${esc(item.title)}</h2>
        <div class="ws-badge-row" style="margin-bottom:12px">${partChips}</div>
        ${item.needsGlueVerify ? '<div class="tool-caution">Lưu ý công nghệ: Đề xuất này phụ thuộc quy trình dán keo Lăng kính (p01). Cần xác minh thực mẫu tại xưởng (kẹp cơ khí p04/p05 hay dán keo) trước khi lập dự toán.</div>' : ''}<p class="tool-desc"><strong>Điểm nghẽn hiện tại:</strong> ${esc(item.problem)}</p>
        <p class="tool-desc"><strong>Giải pháp cải tiến:</strong> ${esc(item.solution)}</p>
        <div class="fmea-info-block">
          <div><strong>Rủi ro:</strong> ${esc(item.risk || '—')}</div>
          <div style="margin-top:5px"><strong>Dự phòng:</strong> ${esc(item.fallback || '—')}</div>
        </div>
      </article>

      <!-- Real Measured Data Input Card (Dimmed Ref Placeholders) -->
      <article class="tool-card">
        <div class="tool-head">
          <div>
            <div class="tool-num">Số liệu thực tế tại đơn vị</div>
            <h3 class="tool-h">Nhập Số Đo Thật &amp; Mở Khóa Tính ROI</h3>
          </div>
        </div>
        ${ref ? `<div class="inno-ref-box"><strong>Chữ mờ tham khảo từ bản v9 (KHÔNG cộng vào báo cáo):</strong> Chi phí ~${esc(ref.costK)}k · Tần suất ${esc(ref.freq)} lần/tháng · Tiết kiệm ${esc(ref.mins)} phút/lần · Đơn giá ${esc(ref.hourRateK)}k/giờ · Tỷ lệ lỗi ${esc(ref.defectBefore)}% → ${esc(ref.defectAfter)}%</div>` : ''}
        <div class="tool-grid">
          <label class="tool-field"><span>Chi phí thực tế (nghìn đ)</span><input id="actCostK" type="number" min="0" value="${act.costK != null ? act.costK : ''}" placeholder="${esc(ph('costK', 'VD: 1200'))}"></label>
          <label class="tool-field"><span>Đơn giá công (nghìn đ/giờ)</span><input id="actRateK" type="number" min="0" value="${act.hourRateK != null ? act.hourRateK : ''}" placeholder="${esc(ph('hourRateK', 'VD: 120'))}"></label>
          <label class="tool-field"><span>Tần suất (lần/tháng)</span><input id="actFreq" type="number" min="0" value="${act.freq != null ? act.freq : ''}" placeholder="${esc(ph('freq', 'VD: 40'))}"></label>
          <label class="tool-field"><span>Giảm thời gian (phút/lần)</span><input id="actMins" type="number" min="0" step="0.5" value="${act.mins != null ? act.mins : ''}" placeholder="${esc(ph('mins', 'VD: 8'))}"></label>
          <label class="tool-field"><span>Tỷ lệ lỗi TRƯỚC (%)</span><input id="actDefBefore" type="number" min="0" max="100" step="0.1" value="${act.defectBefore != null ? act.defectBefore : ''}" placeholder="${esc(ph('defectBefore', 'Đo thực tế'))}"></label>
          <label class="tool-field"><span>Tỷ lệ lỗi SAU (%)</span><input id="actDefAfter" type="number" min="0" max="100" step="0.1" value="${act.defectAfter != null ? act.defectAfter : ''}" placeholder="${esc(ph('defectAfter', 'Đo thực tế'))}"></label>
        </div>
        <div class="tool-bar-actions">
          <button type="button" class="tool-toggle-btn primary" id="btn-save-actual-verify">${act.verified ? 'Cập nhật số liệu đã xác thực' : 'Lưu & Xác nhận số liệu thực đo'}</button>
          ${act.verified ? '<button type="button" class="tool-toggle-btn" id="btn-unverify-actual">Gỡ xác thực</button>' : ''}
        </div>
      </article>

      <!-- Milestones & Council Score -->
      <article class="tool-card">
        <div class="tool-num">Tiến độ &amp; Tự chấm điểm Hội đồng</div>
        <h3 class="tool-h" id="inno-score-heading" style="margin-bottom:10px">4 Mốc Triển Khai &amp; Điểm Tiêu Chí (${hasScore ? totalScore + '/50' : 'Chưa chấm'})</h3>
        <div class="inno-ms-list">
          ${MILESTONE_LABELS.map((lbl, idx) => `
            <label class="inno-ms-item">
              <input type="checkbox" data-ms-idx="${idx}" ${act.milestones[idx] ? 'checked' : ''}>
              <span>${lbl}</span>
            </label>
          `).join('')}
        </div>
        <div class="tool-grid" style="margin-top:12px">
          ${SCORE_LABELS.map(([k, lbl]) => `
            <label class="tool-field">
              <span>${lbl} (0–10)</span>
              <input type="number" min="0" max="10" data-score-key="${k}" value="${act.scores && act.scores[k] != null ? esc(act.scores[k]) : ''}" placeholder="${ref && ref.scores ? ('Tham khảo: ' + esc(ref.scores[k])) : '0–10'}">
            </label>
          `).join('')}
        </div>
      </article>

      <!-- Trial Log & Field Photos -->
      <article class="tool-card">
        <div class="tool-num">Bằng chứng thực nghiệm</div>
        <h3 class="tool-h" style="margin-bottom:10px">Nhật Ký Thử Nghiệm (${act.trials.length} đợt) &amp; Ảnh Hiện Trường (${act.photos.length})</h3>
        <div class="tool-grid">
          <label class="tool-field"><span>Số mẫu thử</span><input id="trTotal" type="number" min="1" placeholder="VD: 10"></label>
          <label class="tool-field"><span>Số mẫu đạt</span><input id="trPass" type="number" min="0" placeholder="VD: 10"></label>
          <label class="tool-field tool-field-full"><span>Ghi chú đo kiểm thực tế</span><input id="trNote" type="text" placeholder="VD: Đo dòng 1,2V đạt 21mA, kín nước IPX7 30 phút"></label>
        </div>
        <div class="tool-bar-actions" style="margin-bottom:12px">
          <button type="button" class="tool-toggle-btn primary" id="btn-add-trial">+ Ghi đợt thử</button>
          <label class="tool-toggle-btn" style="display:inline-flex;align-items:center;cursor:pointer">
            + Ảnh hiện trường
            <input type="file" id="inno-photo-input" accept="image/*" style="display:none">
          </label>
        </div>
        ${act.trials.length > 0 ? `
          <div class="ws-card" style="margin-bottom:10px">
            ${act.trials.map((t, i) => {
              const tot = Number(t.total) || 0;
              const pas = Number(t.pass) || 0;
              return `
              <div class="ws-row">
                <div class="ws-row-main">
                  <div class="ws-row-title">Đợt ${i + 1} (${esc(t.date)}): Đạt ${pas}/${tot} (${tot > 0 ? ((pas / tot) * 100).toFixed(1) : 0}%)</div>
                  <div class="ws-row-meta">${esc(t.note)}</div>
                </div>
                <button type="button" class="tool-toggle-btn" data-del-trial="${i}">×</button>
              </div>`;
            }).join('')}
          </div>
        ` : '<div class="inno-ref-dim" style="margin-bottom:8px">Chưa có đợt thử nghiệm nào được ghi nhận.</div>'}
        ${act.photos.filter(safePhotoSrc).length > 0 ? `
          <div class="inno-photo-grid">
            ${act.photos.map((src, i) => {
              const clean = safePhotoSrc(src);
              return clean ? `<div class="inno-photo-wrap"><img src="${clean}" alt="Ảnh hiện trường ${i + 1}" loading="lazy"><button type="button" class="inno-photo-del" data-del-photo="${i}" aria-label="Xóa ảnh">×</button></div>` : '';
            }).join('')}
          </div>
        ` : ''}
      </article>
      <div style="height:68px" aria-hidden="true"></div>
      <div class="inno-sticky-bar" id="inno-sticky-bar" role="region" aria-label="Thao tác nhanh sáng kiến">
        <button type="button" class="inno-sb-btn primary" id="btn-sticky-save">Lưu số đo & Điểm</button>
        <button type="button" class="inno-sb-btn" id="btn-sticky-word">Xuất Word (.doc)</button>
      </div>
    `;
  }

  function renderStatsPane() {
    const host = document.getElementById('ws-pane-stats');
    const TRUTH = global.KBN_M1_TRUTH;
    if (!host || !TRUTH) return;
    statsRendered = true;
    statsDirty = false;
    bindEvents();

    const all = getAllInno();
    const actMap = loadActualMap();
    const st = computeVerifiedStats(all, actMap);

    host.innerHTML = `
      <div class="ws-hero-card">
        <div class="ws-kicker">Quản trị dữ liệu thật · Không trộn số liệu ảo</div>
        <h1 class="ws-title">Thống Kê Thực Nghiệm &amp; Sao Lưu</h1>
        <p class="ws-sub">Các chỉ số hiệu quả dưới đây <strong>chỉ cộng từ các sáng kiến đã được bạn xác nhận số đo thực tế</strong>. Toàn bộ số liệu chữ mờ tham khảo từ bản v9 đều bị loại khỏi tổng.</p>
      </div>

      <article class="tool-card">
        <div class="tool-num">Tổng hợp dữ liệu đã xác thực</div>
        <div class="tool-res-grid" style="margin-top:8px">
          <div class="tool-kpi"><span>Sáng kiến đã xác thực</span><strong>${st.verifiedCount} / ${all.length}</strong></div>
          <div class="tool-kpi"><span>Đợt thử nghiệm đã ghi</span><strong>${st.totalTrials} đợt</strong></div>
          <div class="tool-kpi"><span>Giờ tiết kiệm thực đo</span><strong>${st.totalHoursMonth.toFixed(1)} giờ/tháng</strong></div>
          <div class="tool-kpi"><span>Chi phí triển khai thực</span><strong>${Math.round(st.totalCostK).toLocaleString('vi-VN')}k đ</strong></div>
        </div>
        <div class="tool-status ${st.verifiedCount > 0 ? 'ok' : 'warn'}">
          ${st.verifiedCount > 0
            ? ('Giá trị công tiết kiệm ước tính: ' + Math.round(st.totalMonthlyValueK).toLocaleString('vi-VN') + 'k đ/tháng' + (st.paybackMonths != null ? (' · Hoàn vốn ~' + st.paybackMonths.toFixed(1) + ' tháng') : ''))
            : 'Chưa có sáng kiến nào được xác nhận số đo thực tế. Hãy mở 1 sáng kiến ở tab Sáng kiến, nhập số liệu đo thật và bấm "Lưu & Xác nhận".'}
        </div>
      </article>

      <article class="tool-card">
        <div class="tool-num">An toàn dữ liệu ngoại tuyến (GitHub Pages / iPhone)</div>
        <h3 class="tool-h" style="margin-bottom:6px">Sao Lưu &amp; Khôi Phục Hồ Sơ (.json)</h3>
        <p class="tool-desc">Xuất toàn bộ số liệu thực đo, nhật ký thử nghiệm, ảnh hiện trường, sáng kiến và ca lỗi FMEA tự thêm ra 1 tệp JSON để sao lưu hoặc chuyển sang máy khác.</p>
        <div class="tool-bar-actions">
          <button type="button" class="tool-toggle-btn primary" id="btn-backup-json">Xuất bản sao lưu (.json)</button>
          <label class="tool-toggle-btn" style="display:inline-flex;align-items:center;cursor:pointer">
            Nhập bản sao lưu (.json)
            <input type="file" id="input-restore-json" accept="application/json,.json" style="display:none">
          </label>
        </div>
        <div id="backup-status-msg" class="inno-ref-dim" style="margin-top:8px"></div>
      </article>

      <div class="ws-section-title">Định hướng 2 phương án nâng cấp lõi (Luận chứng V2.0)</div>
      <div class="ws-card">
        ${[TRUTH.upgradePaths.pa1, TRUTH.upgradePaths.pa2].map((u) => `
          <div class="ws-row">
            <div class="ws-row-main">
              <div class="ws-row-title">${esc(u.code)} · ${esc(u.name)} (${esc(u.horizon)} · Rủi ro: ${esc(u.risk)})</div>
              <div class="ws-row-meta">${esc(u.summary)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function refreshStatsIfVisible() {
    statsDirty = true;
    const statsPane = document.getElementById('ws-pane-stats');
    if (statsRendered && statsPane && statsPane.classList.contains('active')) {
      renderStatsPane();
    }
  }

  function closeAddInnoModal() {
    const m = document.getElementById('inno-add-modal');
    if (m) {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
    }
  }

  function ensureInnoModal() {
    if (document.getElementById('inno-add-modal')) return;
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="fmea-modal" id="inno-add-modal" role="dialog" aria-modal="true" aria-hidden="true">
        <div class="fmea-modal-card">
          <div class="fmea-modal-head">
            <strong>Tạo sáng kiến cải tiến mới</strong>
            <button type="button" class="tool-toggle-btn" id="btn-close-add-inno">Đóng</button>
          </div>
          <div class="tool-grid">
            <label class="tool-field tool-field-full"><span>Tên sáng kiến</span><input id="newInnoTitle" type="text" placeholder="VD: Cải tiến mạch ổn dòng LED 650 nm giảm tiêu thụ pin AA"></label>
            <label class="tool-field">
              <span>Phân tầng</span>
              <select id="newInnoTier">
                <option value="1">Tầng 1: Thiết kế sản phẩm (PA1/PA2)</option>
                <option value="2">Tầng 2: Công nghệ &amp; Đồ gá phân xưởng</option>
              </select>
            </label>
            <label class="tool-field">
              <span>Lĩnh vực</span>
              <select id="newInnoDomain">${DOMAINS.slice(1).map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join('')}</select>
            </label>
            <label class="tool-field tool-field-full">
              <span>Chi tiết chính (3D)</span>
              <select id="newInnoPart">${((global.KBN_M1_TRUTH && global.KBN_M1_TRUTH.parts) || []).map((p) => `<option value="${esc(p.id)}">${esc(p.id.toUpperCase())} · ${esc(p.name)}</option>`).join('')}</select>
            </label>
            <label class="tool-field tool-field-full"><span>Hiện trạng / Điểm nghẽn</span><input id="newInnoProb" type="text" placeholder="Mô tả vấn đề đo được thực tế..."></label>
            <label class="tool-field tool-field-full"><span>Giải pháp cải tiến</span><input id="newInnoSol" type="text" placeholder="Mô tả giải pháp kỹ thuật đề xuất..."></label>
          </div>
          <div class="tool-bar-actions">
            <button type="button" class="tool-toggle-btn primary" id="btn-save-new-inno">Lưu sáng kiến mới</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
  }

  function bindEvents() {
    if (eventsBound) return;
    eventsBound = true;
    ensureInnoModal();
    const innoPane = document.getElementById('ws-pane-inno');
    const statsPane = document.getElementById('ws-pane-stats');

    if (innoPane) {
      innoPane.addEventListener('input', (e) => {
        if (e.target.id === 'inno-search-input') {
          searchQuery = e.target.value;
          clearTimeout(searchDebounceId);
          searchDebounceId = setTimeout(() => {
            const box = document.getElementById('inno-results-body');
            if (box) box.innerHTML = buildInnoListHtml(getAllInno(), loadActualMap(), searchQuery.trim().toLowerCase());
            else renderInnoPane();
          }, 90);
          return;
        }
        if (e.target.dataset.scoreKey && selectedId) {
          const targetId = selectedId;
          const key = e.target.dataset.scoreKey;
          const raw = e.target.value;
          let val = '';
          if (raw !== '') {
            const num = Number(raw);
            if (!Number.isFinite(num)) return;
            val = Math.min(10, Math.max(0, num));
          }
          const map = loadActualMap();
          const cur = getActual(targetId);
          cur.scores[key] = val;
          map[targetId] = cur;
          cachedActualMap = map;
          const sh = document.getElementById('inno-score-heading');
          if (sh) {
            const tot = SCORE_LABELS.reduce((acc, [k]) => acc + (Number(cur.scores[k]) || 0), 0);
            const has = SCORE_LABELS.some(([k]) => cur.scores[k] !== '' && cur.scores[k] != null);
            sh.textContent = '4 Mốc Triển Khai & Điểm Tiêu Chí (' + (has ? tot + '/50' : 'Chưa chấm') + ')';
          }
          clearTimeout(scoreSaveTimerId);
          scoreSaveTimerId = setTimeout(() => {
            saveActualMap(loadActualMap());
          }, 260);
        }
      });

      innoPane.addEventListener('change', (e) => {
        if (e.target.dataset.msIdx != null && selectedId) {
          const act = getActual(selectedId);
          act.milestones[Number(e.target.dataset.msIdx)] = !!e.target.checked;
          patchActual(selectedId, { milestones: act.milestones });
          refreshStatsIfVisible();
          return;
        }
        if (e.target.id === 'inno-photo-input' && selectedId && e.target.files && e.target.files[0]) {
          const file = e.target.files[0];
          const targetId = selectedId;
          e.target.value = '';
          compressPhoto(file, (dataUrl) => {
            const act = getActual(targetId);
            const exceeded = act.photos.length >= 6;
            act.photos.push(dataUrl);
            const res = patchActual(targetId, { photos: act.photos.slice(-6) });
            if (res._savedOk && exceeded && global.kbnShowToast) {
              global.kbnShowToast('Tối đa 6 ảnh/sáng kiến — đã thay thế ảnh cũ nhất');
            }
            if (selectedId === targetId) renderInnoPane();
          }, (errMsg) => {
            if (global.kbnShowToast) global.kbnShowToast(errMsg);
          });
        }
      });

      innoPane.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          const openRow = e.target.closest('[data-open-inno]');
          if (openRow && !e.target.closest('.kbn-part-btn')) {
            e.preventDefault();
            selectedId = openRow.dataset.openInno;
            renderInnoPane();
          }
        }
      });

      innoPane.addEventListener('click', (e) => {
        const tBtn = e.target.closest('[data-inno-tier]');
        if (tBtn) { activeTier = tBtn.dataset.innoTier; renderInnoPane(); return; }
        const dBtn = e.target.closest('[data-inno-domain]');
        if (dBtn) { activeDomain = dBtn.dataset.innoDomain; renderInnoPane(); return; }
        const delInnoBtn = e.target.closest('[data-del-inno]');
        if (delInnoBtn) {
          e.stopPropagation();
          const delId = delInnoBtn.dataset.delInno;
          saveCustomInno(loadCustomInno().filter((x) => x.id !== delId));
          const map = Object.assign({}, loadActualMap());
          if (map[delId]) { delete map[delId]; saveActualMap(map); }
          if (selectedId === delId) selectedId = null;
          if (global.kbnShowToast) global.kbnShowToast('Đã xóa sáng kiến tự thêm');
          renderInnoPane();
          refreshStatsIfVisible();
          return;
        }
        if (e.target.closest('.kbn-part-btn')) return;
        const openRow = e.target.closest('[data-open-inno]');
        if (openRow) { selectedId = openRow.dataset.openInno; renderInnoPane(); return; }
        if (e.target.id === 'btn-inno-back') { selectedId = null; renderInnoPane(); return; }
        if (e.target.id === 'btn-sticky-save') {
          const realBtn = document.getElementById('btn-save-actual-verify');
          if (realBtn) realBtn.click();
          return;
        }
        if (e.target.id === 'btn-sticky-word') {
          const realWord = document.getElementById('btn-export-word');
          if (realWord) realWord.click();
          return;
        }
        if (e.target.id === 'btn-add-inno') {
          const m = document.getElementById('inno-add-modal');
          if (m) { m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); }
          return;
        }
        if (e.target.id === 'btn-save-actual-verify' && selectedId) {
          const valOrNull = (id, minVal, maxVal) => {
            const el = document.getElementById(id);
            const v = el ? el.value.trim() : '';
            if (v === '') return null;
            const n = Number(v);
            if (!Number.isFinite(n)) return null;
            let clamped = minVal != null ? Math.max(minVal, n) : n;
            if (maxVal != null) clamped = Math.min(maxVal, clamped);
            return clamped;
          };
          const costK = valOrNull('actCostK', 0);
          const hourRateK = valOrNull('actRateK', 0);
          const freq = valOrNull('actFreq', 0);
          const mins = valOrNull('actMins', 0);
          const defectBefore = valOrNull('actDefBefore', 0, 100);
          const defectAfter = valOrNull('actDefAfter', 0, 100);
          if ([costK, hourRateK, freq, mins, defectBefore, defectAfter].every((x) => x == null)) {
            if (global.kbnShowToast) global.kbnShowToast('Vui lòng nhập ít nhất 1 chỉ số đo thực tế trước khi xác nhận');
            const firstInp = document.getElementById('actCostK');
            if (firstInp) firstInp.focus();
            return;
          }
          clearTimeout(scoreSaveTimerId);
          const saved = patchActual(selectedId, {
            verified: true,
            costK,
            hourRateK,
            freq,
            mins,
            defectBefore,
            defectAfter
          });
          if (saved && saved._savedOk !== false && global.kbnShowToast) {
            global.kbnShowToast('Đã lưu & xác nhận số liệu thực đo');
          }
          renderInnoPane();
          refreshStatsIfVisible();
          return;
        }
        if (e.target.id === 'btn-unverify-actual' && selectedId) {
          patchActual(selectedId, { verified: false });
          renderInnoPane();
          refreshStatsIfVisible();
          return;
        }
        if (e.target.id === 'btn-add-trial' && selectedId) {
          const totalEl = document.getElementById('trTotal');
          const rawTotal = Number(totalEl ? totalEl.value : '');
          if (!Number.isFinite(rawTotal) || rawTotal < 1) {
            if (global.kbnShowToast) global.kbnShowToast('Vui lòng nhập Số mẫu thử (≥ 1)');
            if (totalEl) totalEl.focus();
            return;
          }
          const total = Math.round(rawTotal);
          const rawPass = Number(document.getElementById('trPass').value);
          const pass = Math.min(total, Math.max(0, Number.isFinite(rawPass) ? Math.round(rawPass) : 0));
          const note = (document.getElementById('trNote').value || '').trim() || 'Đo kiểm tại phân xưởng';
          const act = getActual(selectedId);
          act.trials.push({ date: new Date().toLocaleDateString('vi-VN'), total, pass, note });
          patchActual(selectedId, { trials: act.trials });
          renderInnoPane();
          refreshStatsIfVisible();
          return;
        }
        const delTr = e.target.closest('[data-del-trial]');
        if (delTr && selectedId) {
          const act = getActual(selectedId);
          act.trials.splice(Number(delTr.dataset.delTrial), 1);
          patchActual(selectedId, { trials: act.trials });
          renderInnoPane();
          refreshStatsIfVisible();
          return;
        }
        const delPh = e.target.closest('[data-del-photo]');
        if (delPh && selectedId) {
          const act = getActual(selectedId);
          act.photos.splice(Number(delPh.dataset.delPhoto), 1);
          patchActual(selectedId, { photos: act.photos });
          renderInnoPane();
          return;
        }
        if (e.target.id === 'btn-export-word' && selectedId) {
          const item = getAllInno().find((x) => x.id === selectedId);
          if (!item) return;
          const htmlDoc = buildWordDocHtml(item, getActual(selectedId));
          downloadBlob('De_Cuong_Sang_Kien_' + item.id.toUpperCase() + '.doc', htmlDoc, 'application/msword;charset=utf-8');
          if (global.kbnShowToast) global.kbnShowToast('Đang xuất Đề cương Word (.doc)');
          return;
        }
        if (e.target.id === 'btn-copy-brief' && selectedId) {
          const btn = e.target;
          const item = getAllInno().find((x) => x.id === selectedId);
          if (!item) return;
          const act = getActual(selectedId);
          const txt = `[KBN-M1 · ${item.pathTag}] ${item.title}\n- Điểm nghẽn: ${item.problem}\n- Giải pháp: ${item.solution}\n- Trạng thái số liệu: ${act.verified ? 'Đã xác thực thực đo' : 'Chưa xác thực thực đo'}`;
          copyTextFallback(txt, (ok) => {
            if (ok) {
              btn.textContent = 'Đã chép!';
              setTimeout(() => { btn.textContent = 'Sao chép'; }, 1400);
            } else if (global.kbnShowToast) {
              global.kbnShowToast('Không thể sao chép trên trình duyệt này');
            }
          });
        }
      });
    }

    if (statsPane) {
      statsPane.addEventListener('click', (e) => {
        if (e.target.id === 'btn-backup-json') {
          const payload = {
            app: 'KBN-M1-Unified-Z181',
            exportedAt: new Date().toISOString(),
            actuals: loadActualMap(),
            customInno: loadCustomInno(),
            customFmea: (() => { try { const a = JSON.parse(localStorage.getItem(CUSTOM_FMEA_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } })()
          };
          downloadBlob('KBN_M1_Backup_' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
          const msg = document.getElementById('backup-status-msg');
          if (msg) msg.textContent = 'Đã xuất tệp sao lưu JSON thành công.';
        }
      });
      statsPane.addEventListener('change', (e) => {
        if (e.target.id === 'input-restore-json' && e.target.files && e.target.files[0]) {
          const reader = new FileReader();
          reader.onerror = () => {
            const msg = document.getElementById('backup-status-msg');
            if (msg) msg.textContent = 'Không thể đọc tệp sao lưu.';
          };
          reader.onload = () => {
            try {
              const obj = JSON.parse(reader.result);
              if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
                throw new Error('Invalid backup root');
              }
              if (obj.actuals && typeof obj.actuals === 'object' && !Array.isArray(obj.actuals)) {
                Object.keys(obj.actuals).forEach((k) => {
                  const rec = obj.actuals[k];
                  if (rec && Array.isArray(rec.photos)) {
                    rec.photos = rec.photos.filter(safePhotoSrc).slice(-6);
                  }
                });
                saveActualMap(obj.actuals);
              }
              if (Array.isArray(obj.customInno)) saveCustomInno(obj.customInno);
              if (Array.isArray(obj.customFmea)) {
                try { localStorage.setItem(CUSTOM_FMEA_KEY, JSON.stringify(obj.customFmea)); } catch (e) {}
              }
              invalidateCache();
              if (innoRendered) renderInnoPane();
              renderStatsPane();
              if (global.KBN_FMEA_ENGINE) {
                if (typeof global.KBN_FMEA_ENGINE.invalidateCache === 'function') global.KBN_FMEA_ENGINE.invalidateCache();
                global.KBN_FMEA_ENGINE.renderFmeaPane();
              }
              const msg = document.getElementById('backup-status-msg');
              if (msg) msg.textContent = 'Đã khôi phục dữ liệu từ bản sao lưu thành công!';
            } catch (err) {
              const msg = document.getElementById('backup-status-msg');
              if (msg) msg.textContent = 'Tệp JSON không hợp lệ.';
            }
          };
          const file = e.target.files[0];
          e.target.value = '';
          reader.readAsText(file);
        }
      });
    }

    window.addEventListener('pagehide', () => {
      if (scoreSaveTimerId) {
        clearTimeout(scoreSaveTimerId);
        scoreSaveTimerId = null;
        saveActualMap(loadActualMap());
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const m = document.getElementById('inno-add-modal');
        if (m && m.classList.contains('open')) closeAddInnoModal();
      }
    });

    document.addEventListener('click', (e) => {
      if (e.target.id === 'btn-close-add-inno' || e.target.id === 'inno-add-modal') {
        closeAddInnoModal();
      }
      if (e.target.id === 'btn-save-new-inno') {
        const titleInp = document.getElementById('newInnoTitle');
        const title = (titleInp ? titleInp.value : '').trim();
        if (!title) {
          if (global.kbnShowToast) global.kbnShowToast('Vui lòng nhập tên sáng kiến mới');
          if (titleInp) titleInp.focus();
          return;
        }
        const tier = Number(document.getElementById('newInnoTier').value) === 1 ? 1 : 2;
        const domain = document.getElementById('newInnoDomain').value;
        const partId = document.getElementById('newInnoPart').value;
        const problem = (document.getElementById('newInnoProb').value || '').trim() || 'Đang khảo sát hiện trạng tại xưởng.';
        const solution = (document.getElementById('newInnoSol').value || '').trim() || 'Đang hoàn thiện giải pháp chi tiết.';
        const list = loadCustomInno().slice();
        list.unshift({
          id: 'u_' + Date.now(),
          isCustom: true,
          tier,
          pathTag: tier === 1 ? 'Thiết kế tự đề xuất' : 'Đồ gá tự đề xuất',
          title,
          domain,
          partIds: [partId],
          problem,
          solution,
          risk: 'Đang đánh giá rủi ro.',
          fallback: 'Kiểm chứng trên mẫu thử trước khi áp dụng loạt.',
          refEstimate: null
        });
        saveCustomInno(list);
        document.getElementById('newInnoTitle').value = '';
        document.getElementById('newInnoProb').value = '';
        document.getElementById('newInnoSol').value = '';
        closeAddInnoModal();
        renderInnoPane();
        refreshStatsIfVisible();
      }
    });
  }

  function ensureInnoRendered() {
    if (!innoRendered) renderInnoPane();
  }

  function ensureStatsRendered() {
    if (!statsRendered || statsDirty) renderStatsPane();
  }

  function filterByPart(partId) {
    selectedId = null;
    activeTier = 'all';
    activeDomain = 'Tất cả';
    searchQuery = String(partId || '').toLowerCase();
    renderInnoPane();
  }

  global.KBN_INNO_ENGINE = {
    computeVerifiedStats,
    buildWordDocHtml,
    renderInnoPane,
    renderStatsPane,
    ensureInnoRendered,
    ensureStatsRendered,
    invalidateCache,
    filterByPart
  };

  if (typeof document !== 'undefined') {
    const init = () => {
      document.addEventListener('kbn:workspace-change', (ev) => {
        const d = ev && ev.detail;
        if (!d || d.workspace !== 'workshop') return;
        if (d.tab === 'inno') ensureInnoRendered();
        else if (d.tab === 'stats') ensureStatsRendered();
      });
      if (document.body.getAttribute('data-workspace') === 'workshop') {
        const innoPane = document.getElementById('ws-pane-inno');
        const statsPane = document.getElementById('ws-pane-stats');
        if (innoPane && innoPane.classList.contains('active')) renderInnoPane();
        if (statsPane && statsPane.classList.contains('active')) renderStatsPane();
      }
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
