/**
 * KBN-M1 Offline Engineering Calculators & Shop Floor Engine (Phase 2 — Optimized)
 * Hiệu chuẩn 100% theo dữ liệu thực Z181 (window.KBN_M1_TRUTH)
 */
(function (global) {
  'use strict';

  const SHOP_KEY = 'kbn_m1_shop_mode';
  let wakeLockObj = null;
  let potTimerId = null;
  let potEndTime = null;
  let potRemainSec = 30 * 60;
  let potAlerted5m = false;
  let rendered = false;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // === Pure Physics Calculation Functions (Exported for Automated Boundary Testing) ===
  function calcEpoxyMix(ratioA, ratioB, totalG) {
    const rA = Math.max(0.01, Number(ratioA) || 100);
    const rB = Math.max(0.01, Number(ratioB) || 35);
    const tot = Math.max(0.1, Number(totalG) || 10);
    const gA = (tot * rA) / (rA + rB);
    const gB = tot - gA;
    return { gA, gB };
  }

  function calcCte(lenMm, dT, alphaAl, alphaGlass) {
    const parseNum = (v, def) => {
      if (v === '' || v == null) return def;
      const n = Number(v);
      return Number.isFinite(n) ? n : def;
    };
    const L0 = Math.max(1, parseNum(lenMm, 22));
    const dt = Math.max(1, parseNum(dT, 70));
    const aAl = parseNum(alphaAl, 23.1);
    const aGl = parseNum(alphaGlass, 7.1);
    const dL_um = L0 * Math.abs(aAl - aGl) * dt * 0.001;
    // Giữ biến dạng trượt màng keo <= 15%, tối thiểu 0.10 mm
    const tMinMm = Math.max(0.10, (dL_um / 1000) / 0.15);
    return { dL_um, tMinMm };
  }

  function calcClicks(devMm, distM, stepCode) {
    const dev = Math.max(0, Number(devMm) || 0);
    const dist = Math.max(1, Number(distM) || 100);
    const mrad = dev / dist;
    const moa = mrad * 3.43774677;
    let clicks = 0;
    if (stepCode === '0.7_moa') clicks = moa / 0.7;
    else if (stepCode === '0.5_moa') clicks = moa / 0.5;
    else if (stepCode === '1.0_moa') clicks = moa / 1.0;
    else if (stepCode === '0.2_mrad') clicks = mrad / 0.2;
    else clicks = mrad / 0.1;

    const isUpgraded = stepCode === '0.5_moa';
    const limitMoa = isUpgraded ? 35 : 15;
    const warnMoa = isUpgraded ? 30 : 12;
    let status = 'ok';
    let message = isUpgraded
      ? 'Trong phạm vi hiệu chỉnh mục tiêu PA1/PA2 (±35–50 MOA).'
      : 'Trong phạm vi hiệu chỉnh chuẩn KBN-M1 (±15 MOA).';
    if (moa > limitMoa) {
      status = 'error';
      message = isUpgraded
        ? 'VƯỢT biên dưới PA1 (±35 MOA) — kiểm tra góc lắp ray Picatinny (p25) hoặc đối chiếu hành trình PA2 (±50 MOA).'
        : 'VƯỢT phạm vi hiệu chỉnh KBN-M1 (±15 MOA)! Kiểm tra góc lắp Cụm 01 / Cụm kẹp ray (p25) hoặc cân nhắc nâng cấp PA1 (±35–40 MOA).';
    } else if (moa > warnMoa) {
      status = 'warn';
      message = isUpgraded
        ? 'Sát biên hành trình PA1 (±35–40 MOA) — kiểm tra lại tâm cơ khí trước khi siết chốt.'
        : 'Sát biên phạm vi hiệu chỉnh KBN-M1 (±15 MOA) — kiểm tra lại tâm cơ khí Cụm 03 trước khi siết chốt.';
    }
    return { mrad, moa, clicks, status, message };
  }

  function calcORing(csMm, grooveMm) {
    const cs = Math.max(0.1, Number(csMm) || 1.5);
    const dep = Math.max(0.05, Number(grooveMm) || 1.2);
    const pct = ((cs - dep) / cs) * 100;
    let status = 'ok';
    let message = 'Đạt tối ưu tĩnh IPX7 (15–25%)';
    if (pct <= 0) {
      status = 'error';
      message = 'Hở rãnh (≤ 0% — gioăng không bị nén, rò nước IPX7)';
    } else if (pct < 12) {
      status = 'error';
      message = 'Quá lỏng (< 12% — nguy cơ rò nước IPX7)';
    } else if (pct < 15) {
      status = 'warn';
      message = 'Hơi lỏng (12–15% — sát biên dưới IPX7)';
    } else if (pct <= 25) {
      status = 'ok';
      message = 'Đạt tối ưu tĩnh IPX7 (15–25%)';
    } else if (pct <= 26) {
      status = 'warn';
      message = 'Hơi chặt (25–26% — kiểm tra lực ép lắp)';
    } else {
      status = 'error';
      message = 'Quá chặt (> 26% — dễ xoắn/rách gioăng)';
    }
    return { pct, status, message };
  }

  /**
   * Kiểm chuẩn nguồn 1 pin AA (1,2–1,5 VDC) có tính đến mạch nâng áp Boost Converter
   * cho LED 650±15 nm (Vf ~ 1,8–2,2 V > Vpin)
   */
  function calcAaBoost(opts) {
    const mode = opts.mode === 'led_load' ? 'led_load' : 'pin_direct';
    const vPin = Math.max(0.5, Number(opts.vPin) || 1.45);
    const capMah = Math.max(100, Number(opts.capMah) || 2200);
    const vfLed = Math.max(1.5, Number(opts.vfLed) || 2.0);
    const eta = Math.min(0.98, Math.max(0.40, (Number(opts.etaPct) || 80) / 100));
    const rawIq = opts.iqMa === '' || opts.iqMa == null ? 0.05 : Number(opts.iqMa);
    const iqMa = Number.isFinite(rawIq) ? Math.max(0, rawIq) : 0.05;

    let iPinMa = 0;
    let iLedMa = 0;
    if (mode === 'led_load') {
      iLedMa = Math.max(0.01, Number(opts.iInputMa) || 10);
      iPinMa = (vfLed * iLedMa) / (eta * vPin) + iqMa;
    } else {
      iPinMa = Math.max(0.01, Number(opts.iInputMa) || 20);
      iLedMa = Math.max(0, ((iPinMa - iqMa) * eta * vPin) / vfLed);
    }

    const estHours = capMah / iPinMa;
    // Dòng rút tại điện áp xả trung bình 1.3V và cuối chu kỳ pin 1.2V
    const iPinAt13V = mode === 'led_load'
      ? (vfLed * iLedMa) / (eta * 1.3) + iqMa
      : iPinMa * (vPin / 1.3);
    const estHoursAvg = capMah / iPinAt13V;
    const iPinAt12V = mode === 'led_load'
      ? (vfLed * iLedMa) / (eta * 1.2) + iqMa
      : iPinMa * (vPin / 1.2);

    const errs = [];
    const warns = [];
    if (vPin < 1.2 || vPin > 1.65) errs.push('Áp pin ngoài dải hoạt động 1,2–1,65 VDC');
    if (iPinMa > 30) errs.push('Dòng rút pin > 30 mA (vượt chuẩn Z181)');
    else if (iPinAt12V > 30) warns.push('Dòng khi pin sụt 1,2 V đạt ' + iPinAt12V.toFixed(1) + ' mA (> 30 mA)');
    if (estHours < 50) errs.push('Thời gian chạy < 50 giờ (không đạt mức 6)');

    // Đối chiếu nhanh PA1 (TPS61299 Iq=95nA, Micro-LED trung bình 0.12 mA quy đổi về pin)
    const pa1Hours = capMah / 0.12;
    const status = errs.length > 0 ? 'error' : (warns.length > 0 ? 'warn' : 'ok');
    const message = errs.length > 0
      ? 'KHÔNG ĐẠT: ' + errs.join(' • ')
      : (warns.length > 0 ? 'CẢNH BÁO CUỐI CHU KỲ PIN: ' + warns.join(' • ') : 'ĐẠT chuẩn nguồn KBN-M1 (Z181)');

    return {
      iPinMa,
      iLedMa,
      iPinAt12V,
      estHours,
      estHoursAvg,
      pa1Hours,
      status,
      message
    };
  }

  function playBeep(freq, durMs) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq || 880;
      gain.gain.value = 0.12;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => {
        try { osc.stop(); } catch (e) {}
        try {
          const p = ctx.close();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch (e) {}
      }, durMs || 180);
    } catch (e) {}
  }

  function formatMmSs(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    const r = String(s % 60).padStart(2, '0');
    return m + ':' + r;
  }

  function tickPotClock() {
    if (!potEndTime) return;
    const left = Math.max(0, Math.ceil((potEndTime - Date.now()) / 1000));
    potRemainSec = left;
    const c = document.getElementById('resPotClock');
    if (c) c.textContent = formatMmSs(potRemainSec);
    if (potRemainSec <= 300 && potRemainSec > 0 && !potAlerted5m) {
      potAlerted5m = true;
      playBeep(660, 200);
    }
    if (potRemainSec === 0) {
      clearInterval(potTimerId);
      potTimerId = null;
      potEndTime = null;
      const startBtn = document.getElementById('btnPotStart');
      if (startBtn) startBtn.textContent = 'Hết Pot-Life!';
      playBeep(980, 450);
    }
  }

  function applyShopMode(enabled) {
    document.body.classList.toggle('shop-mode', !!enabled);
    const btn = document.getElementById('btn-shop-mode');
    if (btn) {
      btn.classList.toggle('active', !!enabled);
      btn.setAttribute('aria-pressed', String(!!enabled));
      btn.textContent = enabled ? 'Chế độ Xưởng: BẬT' : 'Chế độ Xưởng';
    }
    try { localStorage.setItem(SHOP_KEY, enabled ? '1' : '0'); } catch (e) {}
  }

  async function toggleWakeLock() {
    const btn = document.getElementById('btn-wake-lock');
    if (!('wakeLock' in navigator)) {
      if (btn) btn.textContent = 'Giữ sáng: Không hỗ trợ';
      return;
    }
    try {
      if (wakeLockObj) {
        await wakeLockObj.release();
        wakeLockObj = null;
        if (btn) {
          btn.classList.remove('active');
          btn.setAttribute('aria-pressed', 'false');
          btn.textContent = 'Giữ sáng màn hình';
        }
      } else {
        wakeLockObj = await navigator.wakeLock.request('screen');
        wakeLockObj.addEventListener('release', () => {
          wakeLockObj = null;
          if (btn) {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
            btn.textContent = 'Giữ sáng màn hình';
          }
        });
        if (btn) {
          btn.classList.add('active');
          btn.setAttribute('aria-pressed', 'true');
          btn.textContent = 'Giữ sáng: BẬT';
        }
      }
    } catch (e) {
      if (btn) btn.textContent = 'Giữ sáng: Chờ thao tác';
    }
  }

  function renderToolsPane() {
    const host = document.getElementById('ws-pane-tools');
    const TRUTH = global.KBN_M1_TRUTH;
    if (!host || !TRUTH) return;
    rendered = true;

    const shopOn = document.body.classList.contains('shop-mode');
    host.innerHTML = `
      <div class="ws-hero-card">
        <div class="ws-kicker">Tính toán ngoại tuyến · Chuẩn Z181</div>
        <h1 class="ws-title">6 Công Cụ Đo Kiểm Phân Xưởng</h1>
        <p class="ws-sub">Hiệu chuẩn theo thông số thực KBN-M1 (pin AA 1,2–1,5 VDC qua mạch Boost 650 nm, bước chỉnh &lt; 0,7 MOA, phạm vi ±15 MOA, kín nước IPX7).</p>
        <div class="tool-bar-actions">
          <button type="button" class="tool-toggle-btn${shopOn ? ' active' : ''}" id="btn-shop-mode" aria-pressed="${shopOn}">${shopOn ? 'Chế độ Xưởng: BẬT' : 'Chế độ Xưởng'}</button>
          <button type="button" class="tool-toggle-btn" id="btn-wake-lock" aria-pressed="false">Giữ sáng màn hình</button>
        </div>
      </div>

      <!-- Tool 1 (Ưu tiên lên đầu vì liên quan trực tiếp điểm nghẽn điện tử PA1) -->
      <article class="tool-card">
        <div class="tool-head">
          <div>
            <div class="tool-num">Công cụ 1 · Cụm 02 Điện tử</div>
            <h2 class="tool-h">Kiểm Chuẩn Nguồn Pin AA (1,2–1,5 VDC) &amp; Mạch Boost 650 nm</h2>
          </div>
          <button type="button" class="ws-3d-chip" data-open-3d-part="p06">Xem Mạch 3D</button>
        </div>
        <p class="tool-desc">LED đỏ 650±15 nm có điện áp thuận V<sub>f</sub> ≈ 1,8–2,2 V &gt; 1,5 V pin AA nên bắt buộc qua mạch nâng áp (Boost Converter). Dòng rút từ pin tăng khi áp pin sụt về 1,2 V.</p>
        <div class="tool-grid">
          <label class="tool-field">
            <span>Chế độ nhập dòng</span>
            <select id="tAaMode">
              <option value="pin_direct">Đo trực tiếp dòng rút pin AA (mA)</option>
              <option value="led_load">Tính từ dòng tải LED qua Boost (mA)</option>
            </select>
          </label>
          <label class="tool-field">
            <span>Áp pin AA đo được (VDC)</span>
            <input id="tAaVolt" type="number" step="0.05" value="1.45" min="0.8" max="1.7">
          </label>
          <label class="tool-field">
            <span id="tAaCurrLabel">Dòng rút pin AA đo được (mA)</span>
            <input id="tAaCurr" type="number" step="0.5" value="20" min="0.05" max="100">
          </label>
          <label class="tool-field">
            <span>Dung lượng pin AA (mAh)</span>
            <input id="tAaCap" type="number" step="100" value="2200" min="500" max="3500">
          </label>
          <label class="tool-field">
            <span>Áp thuận LED V<sub>f</sub> (V)</span>
            <input id="tAaVf" type="number" step="0.05" value="2.0" min="1.6" max="2.5">
          </label>
          <label class="tool-field">
            <span>Hiệu suất Boost η (%)</span>
            <input id="tAaEta" type="number" step="1" value="80" min="50" max="96">
          </label>
        </div>
        <div class="tool-res-grid">
          <div class="tool-kpi"><span>Dòng rút pin (tại V đo)</span><strong id="resAaPinI">20.0 mA</strong></div>
          <div class="tool-kpi"><span>Dòng pin khi sụt 1,2 V</span><strong id="resAaPin12">24.2 mA</strong></div>
          <div class="tool-kpi"><span>Dòng tải LED qua Boost</span><strong id="resAaLedI">11.6 mA</strong></div>
          <div class="tool-kpi"><span>Thời gian chạy / PA1</span><strong id="resAaHours">110.0 giờ</strong><div id="resAaPa1" style="font-size:11px;color:var(--text-sec);margin-top:2px">PA1: ~18.333 giờ</div></div>
        </div>
        <div class="tool-status" id="resAaStatus">ĐẠT chuẩn nguồn KBN-M1 (Z181)</div>
      </article>

      <!-- Tool 2: Clicks -->
      <article class="tool-card">
        <div class="tool-head">
          <div>
            <div class="tool-num">Công cụ 2 · Cụm 03 Cơ khí</div>
            <h2 class="tool-h">Quy Đổi Độ Lệch Tâm → Số Nấc Vòng Răng KBN-M1</h2>
          </div>
          <button type="button" class="ws-3d-chip" data-open-3d-part="p17">Xem Vòng răng</button>
        </div>
        <p class="tool-desc">Quy đổi độ lệch trên bia sang MOA, mrad và số nấc xoay theo bước chuẩn KBN-M1 (&lt; 0,7 MOA/nấc) kèm kiểm tra ngưỡng biên ±15 MOA.</p>
        <div class="tool-grid">
          <label class="tool-field">
            <span>Độ lệch đo được (mm)</span>
            <input id="tClkDev" type="number" step="1" value="20" min="0" max="2000">
          </label>
          <label class="tool-field">
            <span>Cự ly bia chuẩn (m)</span>
            <input id="tClkDist" type="number" step="5" value="100" min="5" max="500">
          </label>
          <label class="tool-field tool-field-full">
            <span>Giá trị 1 nấc xoay Vòng răng</span>
            <select id="tClkStep">
              <option value="0.7_moa">0,7 MOA / nấc (~20,4 mm @ 100m) — Chuẩn KBN-M1</option>
              <option value="0.5_moa">0,5 MOA / nấc (~14,5 mm @ 100m) — Chuẩn nâng cấp PA1 / PA2</option>
              <option value="1.0_moa">1,0 MOA / nấc (~29,1 mm @ 100m)</option>
              <option value="0.2_mrad">0,2 mrad / nấc (20 mm @ 100m)</option>
              <option value="0.1_mrad">0,1 mrad / nấc (10 mm @ 100m)</option>
            </select>
          </label>
        </div>
        <div class="tool-res-grid three">
          <div class="tool-kpi"><span>Góc lệch (MOA)</span><strong id="resClkMoa">0.69</strong></div>
          <div class="tool-kpi"><span>Góc lệch (mrad)</span><strong id="resClkMrad">0.20</strong></div>
          <div class="tool-kpi"><span>Số nấc xoay</span><strong id="resClkNum">1.0 nấc</strong></div>
        </div>
        <div class="tool-status" id="resClkStatus">Trong phạm vi hiệu chỉnh chuẩn KBN-M1 (±15 MOA).</div>
      </article>

      <!-- Tool 3: O-Ring IPX7 -->
      <article class="tool-card">
        <div class="tool-head">
          <div>
            <div class="tool-num">Công cụ 3 · Cụm 03 &amp; 04 Làm kín</div>
            <h2 class="tool-h">Tỷ Lệ Nén Gioăng Làm Kín IPX7 (O-Ring)</h2>
          </div>
          <button type="button" class="ws-3d-chip" data-open-3d-part="p21">Xem Gioăng 3D</button>
        </div>
        <p class="tool-desc">Kiểm tra tỷ lệ nén tĩnh tối ưu (15–25%) cho Trục tầm hướng (p18/p21), Nắp pin (p28) và Gioăng ép Cụm 01 (p04).</p>
        <div class="tool-grid">
          <label class="tool-field">
            <span>Đường kính dây gioăng CS (mm)</span>
            <input id="tOrCs" type="number" step="0.05" value="1.50" min="0.5" max="10">
          </label>
          <label class="tool-field">
            <span>Chiều sâu rãnh lắp G (mm)</span>
            <input id="tOrDepth" type="number" step="0.05" value="1.20" min="0.2" max="9">
          </label>
        </div>
        <div class="tool-res-grid two">
          <div class="tool-kpi"><span>Tỷ lệ nén (Squeeze)</span><strong id="resOrPct">20.0%</strong></div>
          <div class="tool-kpi"><span>Đánh giá IPX7</span><strong id="resOrStat">Đạt tối ưu (15–25%)</strong></div>
        </div>
      </article>

      <!-- Tool 4: Epoxy + Pot-Life -->
      <article class="tool-card">
        <div class="tool-head">
          <div>
            <div class="tool-num">Công cụ 4 · Cụm 01 (Tùy quy trình)</div>
            <h2 class="tool-h">Pha Keo 2 Thành Phần &amp; Đếm Ngược Pot-Life</h2>
          </div>
          <button type="button" class="ws-3d-chip" data-open-3d-part="p01">Xem Lăng kính</button>
        </div>
        <div class="tool-caution">Lưu ý kiểm chứng: Cụm 01 Z181 có kết cấu kẹp cơ khí bằng Gioăng ép (p04) &amp; Tấm ép (p05). Chỉ sử dụng công cụ này tại các công đoạn có chỉ định dán keo 2 thành phần.</div>
        <div class="tool-grid">
          <label class="tool-field">
            <span>Tỷ lệ phần A (Nhựa)</span>
            <input id="tMixA" type="number" step="1" value="100" min="1">
          </label>
          <label class="tool-field">
            <span>Tỷ lệ phần B (Đóng rắn)</span>
            <input id="tMixB" type="number" step="1" value="35" min="1">
          </label>
          <label class="tool-field">
            <span>Tổng mẻ cần pha (g)</span>
            <input id="tMixTot" type="number" step="0.5" value="10" min="0.5">
          </label>
          <label class="tool-field">
            <span>Pot-Life (phút)</span>
            <input id="tPotMins" type="number" step="1" value="30" min="1" max="240">
          </label>
        </div>
        <div class="tool-res-grid three">
          <div class="tool-kpi"><span>Cân phần A</span><strong id="resMixA">7.41 g</strong></div>
          <div class="tool-kpi"><span>Cân phần B</span><strong id="resMixB">2.59 g</strong></div>
          <div class="tool-kpi"><span>Đếm ngược Pot-Life</span><strong id="resPotClock">30:00</strong></div>
        </div>
        <div class="tool-bar-actions">
          <button type="button" class="tool-toggle-btn primary" id="btnPotStart">Bắt đầu</button>
          <button type="button" class="tool-toggle-btn" id="btnPotReset">Đặt lại</button>
        </div>
      </article>

      <!-- Tool 5: CTE -->
      <article class="tool-card">
        <div class="tool-head">
          <div>
            <div class="tool-num">Công cụ 5 · Nhiệt môi trường (-20..+50°C)</div>
            <h2 class="tool-h">Giãn Nở Nhiệt (CTE) Vỏ Nhôm – Thủy Tinh</h2>
          </div>
        </div>
        <div class="tool-caution">Tham số giả định cần thực đo: Hệ số α thủy tinh (mặc định 7,1 ppm/°C của BK7) và L<sub>0</sub> = 22 mm cần cập nhật theo vật liệu &amp; kích thước phôi kính thực tế khi tháo mẫu kiểm chứng.</div>
        <div class="tool-grid">
          <label class="tool-field">
            <span>Chiều dài tiếp xúc L<sub>0</sub> (mm)</span>
            <input id="tCteLen" type="number" step="1" value="22" min="1" max="150">
          </label>
          <label class="tool-field">
            <span>Biên độ nhiệt ΔT (°C)</span>
            <input id="tCteDt" type="number" step="5" value="70" min="5" max="120">
          </label>
          <label class="tool-field">
            <span>α vỏ Nhôm (ppm/°C)</span>
            <input id="tCteAl" type="number" step="0.1" value="23.1">
          </label>
          <label class="tool-field">
            <span>α thủy tinh (ppm/°C)</span>
            <input id="tCteGl" type="number" step="0.1" value="7.1">
          </label>
        </div>
        <div class="tool-res-grid two">
          <div class="tool-kpi"><span>Chênh lệch giãn nở ΔL</span><strong id="resCteDl">24.6 µm</strong></div>
          <div class="tool-kpi"><span>Khe đàn hồi / màng keo min</span><strong id="resCteThick">0.16 mm</strong></div>
        </div>
      </article>

      <!-- Tool 6: Live Verified Z181 Spec Reference Table -->
      <article class="tool-card">
        <div class="tool-head">
          <div>
            <div class="tool-num">Công cụ 6 · Dữ liệu gốc Z181</div>
            <h2 class="tool-h">Bảng Tra Cứu 17 Thông Số Chuẩn KBN-M1</h2>
          </div>
          <span class="ws-pill verified">100% Z181</span>
        </div>
        <div class="ws-sub-filter" id="tSpecFilters"></div>
        <div class="ws-card" id="tSpecTable" style="margin-bottom:0"></div>
      </article>
    `;

    bindToolEvents();
    updateAllTools();
    renderSpecFilterTable('all');
    if (typeof global.kbnSyncWakeLock === 'function' && shopOn) {
      global.kbnSyncWakeLock(true);
    }
  }

  function renderSpecFilterTable(activeGroup) {
    const TRUTH = global.KBN_M1_TRUTH;
    const fHost = document.getElementById('tSpecFilters');
    const tHost = document.getElementById('tSpecTable');
    if (!fHost || !tHost || !TRUTH) return;
    const groups = ['all', 'Quang học', 'Điện tử', 'Cơ khí', 'Chiến thuật', 'Môi trường'];
    fHost.innerHTML = groups.map((g) =>
      '<button type="button" class="ws-filter-btn' + (g === activeGroup ? ' active' : '') + '" data-spec-group="' + esc(g) + '">' +
      (g === 'all' ? 'Tất cả (' + TRUTH.specs.length + ')' : esc(g)) + '</button>'
    ).join('');

    const list = activeGroup === 'all' ? TRUTH.specs : TRUTH.specs.filter((s) => s.group === activeGroup);
    tHost.innerHTML = list.map((sp) =>
      '<div class="ws-row">' +
        '<div class="ws-row-main">' +
          '<div class="ws-row-title">' + esc(sp.label) + ': <span style="color:var(--blue)">' + esc(sp.value) + '</span></div>' +
          '<div class="ws-row-meta">' + esc(sp.note ? sp.note : ('Nhóm: ' + sp.group)) + '</div>' +
        '</div>' +
        '<span class="ws-pill verified">Z181</span>' +
      '</div>'
    ).join('');
  }

  function updateAaBoost() {
    const modeEl = document.getElementById('tAaMode');
    if (!modeEl) return;
    const mode = modeEl.value;
    const lbl = document.getElementById('tAaCurrLabel');
    if (lbl) lbl.textContent = mode === 'led_load' ? 'Dòng tải LED (mA)' : 'Dòng rút pin AA đo được (mA)';
    const r = calcAaBoost({
      mode,
      vPin: document.getElementById('tAaVolt').value,
      iInputMa: document.getElementById('tAaCurr').value,
      capMah: document.getElementById('tAaCap').value,
      vfLed: document.getElementById('tAaVf').value,
      etaPct: document.getElementById('tAaEta').value
    });
    document.getElementById('resAaPinI').textContent = r.iPinMa.toFixed(1) + ' mA';
    document.getElementById('resAaPin12').textContent = r.iPinAt12V.toFixed(1) + ' mA';
    const ledEl = document.getElementById('resAaLedI');
    if (ledEl) ledEl.textContent = r.iLedMa.toFixed(1) + ' mA';
    document.getElementById('resAaHours').textContent = r.estHours.toFixed(1) + ' giờ';
    document.getElementById('resAaPa1').textContent = 'TB 1,3V: ~' + r.estHoursAvg.toFixed(1) + 'h · PA1: ~' + Math.round(r.pa1Hours).toLocaleString('vi-VN') + 'h';
    const st = document.getElementById('resAaStatus');
    st.textContent = r.message;
    st.className = 'tool-status ' + r.status;
  }

  function updateClicks() {
    const devEl = document.getElementById('tClkDev');
    if (!devEl) return;
    const r = calcClicks(devEl.value, document.getElementById('tClkDist').value, document.getElementById('tClkStep').value);
    document.getElementById('resClkMoa').textContent = r.moa.toFixed(2);
    document.getElementById('resClkMrad').textContent = r.mrad.toFixed(2);
    document.getElementById('resClkNum').textContent = r.clicks.toFixed(1) + ' nấc';
    const st = document.getElementById('resClkStatus');
    st.textContent = r.message;
    st.className = 'tool-status ' + r.status;
  }

  function updateORing() {
    const csEl = document.getElementById('tOrCs');
    if (!csEl) return;
    const r = calcORing(csEl.value, document.getElementById('tOrDepth').value);
    const pEl = document.getElementById('resOrPct');
    const sEl = document.getElementById('resOrStat');
    pEl.textContent = r.pct.toFixed(1) + '%';
    sEl.textContent = r.message;
    pEl.className = 'status-val ' + r.status;
    sEl.className = 'status-val ' + r.status;
  }

  function updateEpoxy() {
    const mA = document.getElementById('tMixA');
    if (!mA) return;
    const r = calcEpoxyMix(mA.value, document.getElementById('tMixB').value, document.getElementById('tMixTot').value);
    document.getElementById('resMixA').textContent = r.gA.toFixed(2) + ' g';
    document.getElementById('resMixB').textContent = r.gB.toFixed(2) + ' g';
  }

  function updateCte() {
    const cL = document.getElementById('tCteLen');
    if (!cL) return;
    const r = calcCte(cL.value, document.getElementById('tCteDt').value, document.getElementById('tCteAl').value, document.getElementById('tCteGl').value);
    document.getElementById('resCteDl').textContent = r.dL_um.toFixed(1) + ' µm';
    document.getElementById('resCteThick').textContent = r.tMinMm.toFixed(2) + ' mm';
  }

  function updateAllTools() {
    updateAaBoost();
    updateClicks();
    updateORing();
    updateEpoxy();
    updateCte();
  }

  function updateByInputId(id) {
    if (!id) { updateAllTools(); return; }
    if (id.startsWith('tAa')) updateAaBoost();
    else if (id.startsWith('tClk')) updateClicks();
    else if (id.startsWith('tOr')) updateORing();
    else if (id.startsWith('tMix')) updateEpoxy();
    else if (id.startsWith('tCte')) updateCte();
  }

  function bindToolEvents() {
    const pane = document.getElementById('ws-pane-tools');
    if (!pane || pane.dataset.toolsBound === '1') return;
    pane.dataset.toolsBound = '1';

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && potEndTime) tickPotClock();
    });

    pane.addEventListener('input', (e) => {
      const id = e.target && e.target.id;
      if (id === 'tPotMins' && !potTimerId) {
        potAlerted5m = false;
        potRemainSec = Math.max(1, Number(e.target.value) || 30) * 60;
        const c = document.getElementById('resPotClock');
        if (c) c.textContent = formatMmSs(potRemainSec);
        const startBtn = document.getElementById('btnPotStart');
        if (startBtn) startBtn.textContent = 'Bắt đầu';
        return;
      }
      updateByInputId(id);
    });

    pane.addEventListener('change', (e) => {
      updateByInputId(e.target && e.target.id);
    });

    pane.addEventListener('click', (e) => {
      const specBtn = e.target.closest('[data-spec-group]');
      if (specBtn) {
        renderSpecFilterTable(specBtn.dataset.specGroup);
        return;
      }
      if (e.target.id === 'btn-shop-mode') {
        if (typeof global.kbnSetShopMode === 'function') {
          global.kbnSetShopMode(!document.body.classList.contains('shop-mode'));
        } else {
          applyShopMode(!document.body.classList.contains('shop-mode'));
        }
        return;
      }
      if (e.target.id === 'btn-wake-lock') {
        if (typeof global.kbnToggleWakeLock === 'function') global.kbnToggleWakeLock();
        else toggleWakeLock();
        return;
      }
      if (e.target.id === 'btnPotStart') {
        const btn = e.target;
        if (potTimerId) {
          tickPotClock();
          clearInterval(potTimerId);
          potTimerId = null;
          potEndTime = null;
          btn.textContent = 'Tiếp tục';
        } else {
          if (potRemainSec <= 0) {
            potAlerted5m = false;
            const mins = Number(document.getElementById('tPotMins').value) || 30;
            potRemainSec = Math.max(1, mins) * 60;
            const c0 = document.getElementById('resPotClock');
            if (c0) c0.textContent = formatMmSs(potRemainSec);
          }
          potEndTime = Date.now() + potRemainSec * 1000;
          btn.textContent = 'Tạm dừng';
          potTimerId = setInterval(tickPotClock, 500);
        }
        return;
      }
      if (e.target.id === 'btnPotReset') {
        if (potTimerId) { clearInterval(potTimerId); potTimerId = null; }
        potEndTime = null;
        potAlerted5m = false;
        const mins = Number(document.getElementById('tPotMins').value) || 30;
        potRemainSec = Math.max(1, mins) * 60;
        const c = document.getElementById('resPotClock');
        if (c) c.textContent = formatMmSs(potRemainSec);
        const startBtn = document.getElementById('btnPotStart');
        if (startBtn) startBtn.textContent = 'Bắt đầu';
      }
    });
  }

  function ensureRendered() {
    if (!rendered) renderToolsPane();
  }

  global.KBN_TOOLS_ENGINE = {
    calcEpoxyMix,
    calcCte,
    calcClicks,
    calcORing,
    calcAaBoost,
    renderToolsPane,
    ensureRendered
  };

  if (typeof document !== 'undefined') {
    const init = () => {
      document.addEventListener('kbn:workspace-change', (ev) => {
        const d = ev && ev.detail;
        if (d && d.workspace === 'workshop' && d.tab === 'tools') ensureRendered();
      });
      const inTools = document.body.getAttribute('data-workspace') === 'workshop' &&
        document.getElementById('ws-pane-tools') &&
        document.getElementById('ws-pane-tools').classList.contains('active');
      if (inTools) renderToolsPane();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
