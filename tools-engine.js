/**
 * KBN-M1 Offline Engineering Calculators & Shop Floor Engine (Phase 2 — Calibrated Physics)
 * Hiệu chuẩn 100% theo dữ liệu thực Z181 (window.KBN_M1_TRUTH)
 */
(function (global) {
  'use strict';

  let potTimerId = null;
  let potRemainSec = 30 * 60;
  let potEndAt = null; // Wall-clock timestamp (ms) to prevent iOS Safari background drift
  let potAlerted5m = false;

  // === Pure Physics Calculation Functions (Exported for Automated Boundary Testing) ===
  function calcEpoxyMix(ratioA, ratioB, totalG) {
    const rA = Math.max(0.01, Number(ratioA) || 100);
    const rB = Math.max(0.01, Number(ratioB) || 35);
    const tot = Math.max(0.1, Number(totalG) || 10);
    const gA = (tot * rA) / (rA + rB);
    const gB = tot - gA;
    return { gA, gB };
  }

  /**
   * Giãn nở nhiệt CTE vỏ Nhôm – Thủy tinh
   * @param {number} lenMm Chiều dài đặc trưng L0 (mm)
   * @param {number} dT Độ lệch nhiệt từ nhiệt độ đóng rắn |T - T_cure| (°C) — VD: 22°C -> -20°C = 42°C
   * @param {number} alphaAl CTE vỏ nhôm (ppm/°C)
   * @param {number} alphaGlass CTE thủy tinh (ppm/°C)
   * @param {string} [adhesiveType='epoxy_rigid'] 'epoxy_rigid' (giới hạn trượt 4%) | 'silicone_pu' (15%)
   * @param {string} [mountSym='symmetric'] 'symmetric' (đối xứng 2 biên: ΔL/2) | 'one_side' (neo 1 đầu: ΔL)
   */
  function calcCte(lenMm, dT, alphaAl, alphaGlass, adhesiveType, mountSym) {
    const L0 = Math.max(1, Number(lenMm) || 22);
    const dt = Math.max(1, Number(dT) || 42);
    const aAl = Number.isFinite(Number(alphaAl)) ? Number(alphaAl) : 23.1;
    const aGl = Number.isFinite(Number(alphaGlass)) ? Number(alphaGlass) : 7.1;
    const dLTotalUm = L0 * Math.abs(aAl - aGl) * dt * 0.001;
    const isOneSide = mountSym === 'one_side';
    const dLJointUm = isOneSide ? dLTotalUm : (dLTotalUm / 2);
    const strainLimit = adhesiveType === 'silicone_pu' ? 0.15 : 0.04;
    const tMinMm = Math.max(0.10, (dLJointUm / 1000) / strainLimit);
    return {
      dL_um: dLTotalUm,
      dLJointUm,
      strainLimitPct: strainLimit * 100,
      tMinMm
    };
  }

  /**
   * Quy đổi độ lệch tâm -> MOA, mrad, số nấc Vòng răng và kiểm tra biên theo đúng cấu hình
   */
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

    let status = 'ok';
    let message = 'Trong phạm vi hiệu chỉnh chuẩn KBN-M1 (±15 MOA).';

    if (stepCode === '0.5_moa') {
      if (moa > 50) {
        status = 'error';
        message = 'VƯỢT phạm vi hiệu chỉnh PA2 (±50 MOA)! Kiểm tra đồng trục ray Picatinny / thân vỏ CNC.';
      } else if (moa > 35) {
        status = 'warn';
        message = 'Vượt biên PA1 (±35 MOA) nhưng vẫn trong dải PA2 (±50 MOA). Kiểm tra độ lệch ray STV-380.';
      } else {
        status = 'ok';
        message = 'Trong phạm vi hiệu chỉnh nâng cấp PA1 (±35–40 MOA) & PA2 (±50 MOA).';
      }
    } else {
      if (moa > 15) {
        status = 'error';
        message = 'VƯỢT phạm vi hiệu chỉnh KBN-M1 (±15 MOA)! Kiểm tra góc lắp Cụm 01 / Cụm kẹp ray (p25) hoặc cân nhắc nâng cấp PA1 (±35–40 MOA).';
      } else if (moa > 12) {
        status = 'warn';
        message = 'Sát biên phạm vi hiệu chỉnh KBN-M1 (±15 MOA) — kiểm tra lại tâm cơ khí Cụm 03 trước khi siết chốt.';
      }
    }
    return { mrad, moa, clicks, status, message };
  }

  /**
   * Kiểm tra tỷ lệ nén O-Ring (phân biệt Tĩnh vs. Động xoay) và tỷ lệ điền đầy rãnh (Gland Fill)
   */
  function calcORing(csMm, grooveMm, sealMode, grooveWidthMm) {
    const cs = Math.max(0.1, Number(csMm) || 1.5);
    const dep = Math.max(0.05, Number(grooveMm) || 1.2);
    const width = Math.max(0.1, Number(grooveWidthMm) || (cs * 1.35));
    const mode = sealMode === 'dynamic' ? 'dynamic' : 'static';

    const pct = ((cs - dep) / cs) * 100;
    const fillPct = ((Math.PI * 0.25 * cs * cs) / (width * dep)) * 100;

    let status = 'ok';
    let message = '';

    if (mode === 'dynamic') {
      if (pct < 8) {
        status = 'error';
        message = 'Quá lỏng (< 8% — nguy cơ rò nước trục xoay p18)';
      } else if (pct < 10) {
        status = 'warn';
        message = 'Hơi lỏng (8–10% — sát biên dưới làm kín động)';
      } else if (pct <= 15) {
        status = 'ok';
        message = 'Đạt tối ưu động xoay Trục tầm hướng (10–15%)';
      } else if (pct <= 18) {
        status = 'warn';
        message = 'Hơi chặt cho trục xoay (15–18% — tăng lực vặn & mài mòn)';
      } else {
        status = 'error';
        message = 'Quá chặt (> 18% — dễ kẹt/xoắn gioăng trục p18)';
      }
    } else {
      if (pct < 12) {
        status = 'error';
        message = 'Quá lỏng (< 12% — nguy cơ rò nước IPX7)';
      } else if (pct < 15) {
        status = 'warn';
        message = 'Hơi lỏng (12–15% — sát biên dưới IPX7)';
      } else if (pct <= 25) {
        status = 'ok';
        message = 'Đạt tối ưu tĩnh IPX7 (15–25%)';
      } else if (pct <= 28) {
        status = 'warn';
        message = 'Hơi chặt (25–28% — kiểm tra lực ép lắp)';
      } else {
        status = 'error';
        message = 'Quá chặt (> 28% — dễ rách/cắt gioăng khi lắp)';
      }
    }

    if (fillPct > 85) {
      status = 'error';
      message += ' • ĐẦY RÃNH > 85% (nguy cơ kẹt/đùn gioăng ở +50°C)';
    } else if (fillPct > 80) {
      if (status === 'ok') status = 'warn';
      message += ' • Điền đầy rãnh sát ngưỡng (80–85%)';
    }

    return { pct, fillPct, mode, status, message };
  }

  /**
   * Kiểm chuẩn nguồn 1 pin AA có tính đến mạch Boost Converter (tải công suất không đổi theo Wh)
   * và dải điện áp thực của Alkaline / NiMH / Lithium AA.
   */
  function calcAaBoost(opts) {
    const mode = opts.mode === 'led_load' ? 'led_load' : 'pin_direct';
    const chem = opts.chem === 'nimh' ? 'nimh' : (opts.chem === 'lithium' ? 'lithium' : 'alkaline');
    const vNomMap = { alkaline: 1.25, nimh: 1.20, lithium: 1.50 };
    const vNom = vNomMap[chem];

    const vPin = Math.max(0.5, Number(opts.vPin) || 1.45);
    const capMah = Math.max(100, Number(opts.capMah) || 2200);
    const vfLed = Math.max(1.5, Number(opts.vfLed) || 2.0);
    const eta = Math.min(0.98, Math.max(0.40, (Number(opts.etaPct) || 80) / 100));
    const iqUa = Math.max(0, Number.isFinite(Number(opts.iqUa)) ? Number(opts.iqUa) : 50);
    const iqMa = iqUa / 1000;

    let iPinMa = 0;
    let iLedMa = 0;
    if (mode === 'led_load') {
      iLedMa = Math.max(0.001, Number(opts.iInputMa) || 10);
      iPinMa = (vfLed * iLedMa) / (eta * vPin) + iqMa;
    } else {
      iPinMa = Math.max(0.001, Number(opts.iInputMa) || 20);
      iLedMa = Math.max(0, ((iPinMa - iqMa) * eta * vPin) / vfLed);
    }

    // Năng lượng khả dụng (mWh) & Công suất rút trung bình tại V_nom (mW)
    const energyMwh = vNom * capMah;
    const pLedMw = vfLed * iLedMa;
    const pInAvgMw = (pLedMw / eta) + (vNom * iqMa);
    const estHours = pInAvgMw > 0 ? (energyMwh / pInAvgMw) : 0;

    // Dòng rút tại ngưỡng pin yếu 1,2V
    const iPinAt12V = (vfLed * iLedMa) / (eta * 1.2) + iqMa;

    // Đối chiếu PA1 (TPS61299 Iq=95nA, tải đầu ra 30–60 µA @ 2,5V -> P_out=75..150 µW, η=80% -> P_in ~ 0.14 mW trung bình)
    const pa1PInMw = 0.14; // ~0.14 mW (~45 µA @ 2.5V qua boost 80%)
    const pa1Hours = energyMwh / pa1PInMw;

    const errs = [];
    const warns = [];
    if (vPin < 1.1 || vPin > 1.8) errs.push('Áp pin ngoài dải 1,10–1,80 VDC (Alkaline/NiMH/Lithium)');
    else if (vPin < 1.2) warns.push('Áp pin thấp (< 1,20 V — pin sắp cạn)');
    if (iPinMa > 30) errs.push('Dòng rút pin > 30 mA (vượt chuẩn Z181)');
    if (estHours < 50) errs.push('Thời gian chạy < 50 giờ (không đạt mức 6)');
    if (chem === 'alkaline' && estHours > 17500) {
      warns.push('Chạy > 2 năm nên dùng pin AA Lithium 1,5V để tránh rò điện giải Alkaline');
    }

    const status = errs.length > 0 ? 'error' : (warns.length > 0 ? 'warn' : 'ok');
    const message = errs.length > 0
      ? ('KHÔNG ĐẠT: ' + errs.join(' • '))
      : (warns.length > 0 ? ('ĐẠT (Lưu ý): ' + warns.join(' • ')) : 'ĐẠT chuẩn nguồn KBN-M1 (Z181)');

    return {
      iPinMa,
      iLedMa,
      iPinAt12V,
      energyWh: energyMwh / 1000,
      pInAvgMw,
      estHours,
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
      setTimeout(() => { osc.stop(); ctx.close(); }, durMs || 180);
    } catch (e) {}
  }

  function formatMmSs(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    const r = String(s % 60).padStart(2, '0');
    return m + ':' + r;
  }

  function syncPotLifeTick() {
    if (!potEndAt) return;
    const rem = Math.max(0, Math.ceil((potEndAt - Date.now()) / 1000));
    potRemainSec = rem;
    const c = document.getElementById('resPotClock');
    if (c) c.textContent = formatMmSs(potRemainSec);
    if (potRemainSec <= 300 && potRemainSec > 0 && !potAlerted5m) {
      potAlerted5m = true;
      playBeep(660, 200);
      if (global.kbnShowToast) global.kbnShowToast('Cảnh báo Pot-Life: Còn dưới 5 phút!');
    }
    if (potRemainSec === 0) {
      if (potTimerId) { clearInterval(potTimerId); potTimerId = null; }
      potEndAt = null;
      const startBtn = document.getElementById('btnPotStart');
      if (startBtn) startBtn.textContent = 'Hết Pot-Life!';
      playBeep(980, 450);
      if (global.kbnShowToast) global.kbnShowToast('HẾT POT-LIFE! Không dùng mẻ keo đã quá hạn.');
    }
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && potEndAt) {
        syncPotLifeTick();
      }
    });
  }

  function renderToolsPane() {
    const host = document.getElementById('ws-pane-tools');
    const TRUTH = global.KBN_M1_TRUTH;
    if (!host || !TRUTH) return;

    host.innerHTML = `
      <div class="ws-hero-card">
        <div class="ws-kicker">Tính toán ngoại tuyến · Chuẩn Z181</div>
        <h1 class="ws-title">6 Công Cụ Đo Kiểm Phân Xưởng</h1>
        <p class="ws-sub">Hiệu chuẩn theo vật lý thực nghiệm KBN-M1 (pin AA qua mạch Boost tính theo Wh, bước chỉnh theo đúng cấu hình M1/PA1/PA2, gioăng tĩnh/động kèm điền đầy rãnh, CTE theo loại keo).</p>
        <div class="tool-bar-actions">
          <button type="button" class="tool-toggle-btn" id="btn-shop-mode" aria-pressed="false">Chế độ Xưởng</button>
          <button type="button" class="tool-toggle-btn" id="btn-wake-lock" aria-pressed="false">Giữ sáng màn hình</button>
        </div>
      </div>

      <!-- Tool 1: AA Boost (Wh Energy Model) -->
      <article class="tool-card">
        <div class="tool-head">
          <div>
            <div class="tool-num">Công cụ 1 · Cụm 02 Điện tử</div>
            <h2 class="tool-h">Kiểm Chuẩn Nguồn Pin AA &amp; Mạch Boost 650 nm (Theo Wh)</h2>
          </div>
          <button type="button" class="ws-3d-chip" data-open-3d-part="p06">Xem Mạch 3D</button>
        </div>
        <p class="tool-desc">Mạch Boost là tải công suất không đổi nên dòng rút pin tăng dần khi áp xả tụt. Thời lượng được tính theo năng lượng thực dụng <strong>Wh / P<sub>in,tb</sub></strong>.</p>
        <div class="tool-grid">
          <label class="tool-field">
            <span>Chế độ nhập dòng</span>
            <select id="tAaMode">
              <option value="pin_direct">Đo trực tiếp dòng rút pin AA (mA)</option>
              <option value="led_load">Tính từ dòng tải LED qua Boost (mA)</option>
            </select>
          </label>
          <label class="tool-field">
            <span>Loại pin AA (V<sub>tb</sub> xả)</span>
            <select id="tAaChem">
              <option value="alkaline">AA Alkaline (Vtb ≈ 1,25 V)</option>
              <option value="nimh">AA NiMH sạc (Vtb ≈ 1,20 V)</option>
              <option value="lithium">AA Lithium Li-FeS₂ (Vtb ≈ 1,50 V)</option>
            </select>
          </label>
          <label class="tool-field">
            <span>Áp pin AA đo được (VDC)</span>
            <input id="tAaVolt" type="number" step="0.05" value="1.45" min="0.8" max="1.9">
          </label>
          <label class="tool-field">
            <span id="tAaCurrLabel">Dòng rút pin AA đo được (mA)</span>
            <input id="tAaCurr" type="number" step="0.5" value="20" min="0.01" max="100">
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
          <label class="tool-field">
            <span>Dòng tĩnh hệ thống I<sub>q</sub> (µA)</span>
            <input id="tAaIq" type="number" step="5" value="50" min="0" max="5000">
          </label>
        </div>
        <div class="tool-res-grid">
          <div class="tool-kpi"><span>Dòng rút pin (tại V đo)</span><strong id="resAaPinI">20.0 mA</strong></div>
          <div class="tool-kpi"><span>Dòng pin khi sụt 1,2 V</span><strong id="resAaPin12">24.2 mA</strong></div>
          <div class="tool-kpi"><span>Thời gian chạy (theo Wh)</span><strong id="resAaHours">94.8 giờ</strong></div>
          <div class="tool-kpi"><span>Tham chiếu PA1 (TPS61299)</span><strong id="resAaPa1">~19.643 giờ</strong></div>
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
        <p class="tool-desc">Quy đổi độ lệch trên bia sang MOA, mrad và số nấc xoay kèm kiểm tra ngưỡng biên tự động theo từng cấu hình (KBN-M1 ±15 MOA; PA1 ±35–40 MOA; PA2 ±50 MOA).</p>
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
              <option value="0.7_moa">0,7 MOA / nấc (~20,4 mm @ 100m) — Chuẩn KBN-M1 (±15 MOA)</option>
              <option value="0.5_moa">0,5 MOA / nấc (~14,5 mm @ 100m) — Nâng cấp PA1 (±35) / PA2 (±50 MOA)</option>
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

      <!-- Tool 3: O-Ring IPX7 (Static vs Dynamic + Gland Fill) -->
      <article class="tool-card">
        <div class="tool-head">
          <div>
            <div class="tool-num">Công cụ 3 · Cụm 03 &amp; 04 Làm kín</div>
            <h2 class="tool-h">Tỷ Lệ Nén &amp; Điền Đầy Rãnh Gioăng O-Ring (IPX7)</h2>
          </div>
          <button type="button" class="ws-3d-chip" data-open-3d-part="p21">Xem Gioăng 3D</button>
        </div>
        <p class="tool-desc">Phân tách tiêu chuẩn nén <strong>Tĩnh (15–25%)</strong> cho Nắp pin/Gioăng ép và <strong>Động xoay (10–15%)</strong> cho Trục tầm hướng (p18/p21), kèm kiểm tra độ đầy rãnh (&le; 80–85%).</p>
        <div class="tool-grid">
          <label class="tool-field tool-field-full">
            <span>Vị trí &amp; Chế độ làm kín</span>
            <select id="tOrMode">
              <option value="static">Làm kín tĩnh (15–25%) — Nắp pin (p28), Gioăng ép (p04), Nắp trên (p27)</option>
              <option value="dynamic">Làm kín động xoay (10–15%) — Trục tầm hướng (p18 / p21)</option>
            </select>
          </label>
          <label class="tool-field">
            <span>Đường kính dây gioăng CS (mm)</span>
            <input id="tOrCs" type="number" step="0.05" value="1.50" min="0.5" max="10">
          </label>
          <label class="tool-field">
            <span>Chiều sâu rãnh lắp G (mm)</span>
            <input id="tOrDepth" type="number" step="0.05" value="1.20" min="0.2" max="9">
          </label>
          <label class="tool-field tool-field-full">
            <span>Bề rộng rãnh lắp W (mm) — kiểm tra điền đầy rãnh</span>
            <input id="tOrWidth" type="number" step="0.05" value="2.00" min="0.5" max="15">
          </label>
        </div>
        <div class="tool-res-grid three">
          <div class="tool-kpi"><span>Tỷ lệ nén (Squeeze)</span><strong id="resOrPct">20.0%</strong></div>
          <div class="tool-kpi"><span>Điền đầy rãnh (Fill)</span><strong id="resOrFill">73.6%</strong></div>
          <div class="tool-kpi"><span>Đánh giá</span><strong id="resOrStat">Đạt tối ưu</strong></div>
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

      <!-- Tool 5: CTE (Adhesive Strain Limit & Symmetry) -->
      <article class="tool-card">
        <div class="tool-head">
          <div>
            <div class="tool-num">Công cụ 5 · Nhiệt môi trường (-20..+50°C)</div>
            <h2 class="tool-h">Giãn Nở Nhiệt (CTE) Vỏ Nhôm – Thủy Tinh</h2>
          </div>
        </div>
        <div class="tool-caution">Mặc định tính từ nhiệt độ đóng rắn +22°C xuống -20°C (|ΔT| = 42°C) và α thủy tinh BK7 (7,1 ppm/°C). Cập nhật theo phôi kính &amp; keo thực tế khi tháo mẫu kiểm chứng.</div>
        <div class="tool-grid">
          <label class="tool-field">
            <span>Loại keo / Đệm đàn hồi</span>
            <select id="tCteAdh">
              <option value="epoxy_rigid">Epoxy quang học cứng (giới hạn trượt 4%)</option>
              <option value="silicone_pu">Silicone RTV / PU đàn hồi (giới hạn trượt 15%)</option>
            </select>
          </label>
          <label class="tool-field">
            <span>Kiểu cố định</span>
            <select id="tCteSym">
              <option value="symmetric">Đối xứng 2 biên / đồng tâm (ΔL/2 mỗi bên)</option>
              <option value="one_side">Neo 1 đầu / bất đối xứng (toàn phần ΔL)</option>
            </select>
          </label>
          <label class="tool-field">
            <span>Chiều dài đặc trưng L<sub>0</sub> (mm)</span>
            <input id="tCteLen" type="number" step="1" value="22" min="1" max="150">
          </label>
          <label class="tool-field">
            <span>Độ lệch nhiệt |ΔT| từ T<sub>đóng rắn</sub> (°C)</span>
            <input id="tCteDt" type="number" step="1" value="42" min="5" max="120">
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
        <div class="tool-res-grid three">
          <div class="tool-kpi"><span>Tổng chênh lệch ΔL</span><strong id="resCteDl">14.8 µm</strong></div>
          <div class="tool-kpi"><span>Dịch chuyển tại mối dán</span><strong id="resCteJoint">7.4 µm</strong></div>
          <div class="tool-kpi"><span>Bề dày keo tối thiểu</span><strong id="resCteThick">0.18 mm</strong></div>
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
    if (global.kbnSyncShopAndWakeUI) global.kbnSyncShopAndWakeUI();
  }

  function renderSpecFilterTable(activeGroup) {
    const TRUTH = global.KBN_M1_TRUTH;
    const fHost = document.getElementById('tSpecFilters');
    const tHost = document.getElementById('tSpecTable');
    if (!fHost || !tHost || !TRUTH) return;
    const groups = ['all', 'Quang học', 'Điện tử', 'Cơ khí', 'Chiến thuật', 'Môi trường'];
    fHost.innerHTML = groups.map((g) =>
      '<button type="button" class="ws-filter-btn' + (g === activeGroup ? ' active' : '') + '" data-spec-group="' + g + '">' +
      (g === 'all' ? 'Tất cả (17)' : g) + '</button>'
    ).join('');

    const list = activeGroup === 'all' ? TRUTH.specs : TRUTH.specs.filter((s) => s.group === activeGroup);
    tHost.innerHTML = list.map((sp) =>
      '<div class="ws-row">' +
        '<div class="ws-row-main">' +
          '<div class="ws-row-title">' + sp.label + ': <span style="color:var(--blue)">' + sp.value + '</span></div>' +
          '<div class="ws-row-meta">' + (sp.note ? sp.note : ('Nhóm: ' + sp.group)) + '</div>' +
        '</div>' +
        '<span class="ws-pill verified">Z181</span>' +
      '</div>'
    ).join('');
  }

  function updateAllTools() {
    // 1. AA Boost
    const modeEl = document.getElementById('tAaMode');
    if (modeEl) {
      const mode = modeEl.value;
      const lbl = document.getElementById('tAaCurrLabel');
      if (lbl) lbl.textContent = mode === 'led_load' ? 'Dòng tải LED (mA)' : 'Dòng rút pin AA đo được (mA)';
      const r = calcAaBoost({
        mode,
        chem: document.getElementById('tAaChem').value,
        vPin: document.getElementById('tAaVolt').value,
        iInputMa: document.getElementById('tAaCurr').value,
        capMah: document.getElementById('tAaCap').value,
        vfLed: document.getElementById('tAaVf').value,
        etaPct: document.getElementById('tAaEta').value,
        iqUa: document.getElementById('tAaIq').value
      });
      document.getElementById('resAaPinI').textContent = r.iPinMa.toFixed(2) + ' mA';
      document.getElementById('resAaPin12').textContent = r.iPinAt12V.toFixed(2) + ' mA';
      document.getElementById('resAaHours').textContent = r.estHours >= 1000
        ? (Math.round(r.estHours).toLocaleString('vi-VN') + ' giờ')
        : (r.estHours.toFixed(1) + ' giờ');
      document.getElementById('resAaPa1').textContent = '~' + Math.round(r.pa1Hours).toLocaleString('vi-VN') + ' giờ';
      const st = document.getElementById('resAaStatus');
      st.textContent = r.message;
      st.className = 'tool-status ' + r.status;
    }

    // 2. Clicks
    const devEl = document.getElementById('tClkDev');
    if (devEl) {
      const r = calcClicks(devEl.value, document.getElementById('tClkDist').value, document.getElementById('tClkStep').value);
      document.getElementById('resClkMoa').textContent = r.moa.toFixed(2);
      document.getElementById('resClkMrad').textContent = r.mrad.toFixed(2);
      document.getElementById('resClkNum').textContent = r.clicks.toFixed(1) + ' nấc';
      const st = document.getElementById('resClkStatus');
      st.textContent = r.message;
      st.className = 'tool-status ' + r.status;
    }

    // 3. O-Ring
    const csEl = document.getElementById('tOrCs');
    if (csEl) {
      const r = calcORing(
        csEl.value,
        document.getElementById('tOrDepth').value,
        document.getElementById('tOrMode').value,
        document.getElementById('tOrWidth').value
      );
      const pEl = document.getElementById('resOrPct');
      const fEl = document.getElementById('resOrFill');
      const sEl = document.getElementById('resOrStat');
      pEl.textContent = r.pct.toFixed(1) + '%';
      if (fEl) {
        fEl.textContent = r.fillPct.toFixed(1) + '%';
        fEl.className = 'status-val ' + (r.fillPct > 85 ? 'error' : (r.fillPct > 80 ? 'warn' : 'ok'));
      }
      sEl.textContent = r.message;
      pEl.className = 'status-val ' + r.status;
      sEl.className = 'status-val ' + r.status;
    }

    // 4. Epoxy Mix
    const mA = document.getElementById('tMixA');
    if (mA) {
      const r = calcEpoxyMix(mA.value, document.getElementById('tMixB').value, document.getElementById('tMixTot').value);
      document.getElementById('resMixA').textContent = r.gA.toFixed(2) + ' g';
      document.getElementById('resMixB').textContent = r.gB.toFixed(2) + ' g';
    }

    // 5. CTE
    const cL = document.getElementById('tCteLen');
    if (cL) {
      const r = calcCte(
        cL.value,
        document.getElementById('tCteDt').value,
        document.getElementById('tCteAl').value,
        document.getElementById('tCteGl').value,
        document.getElementById('tCteAdh').value,
        document.getElementById('tCteSym').value
      );
      document.getElementById('resCteDl').textContent = r.dL_um.toFixed(1) + ' µm';
      const jEl = document.getElementById('resCteJoint');
      if (jEl) jEl.textContent = r.dLJointUm.toFixed(1) + ' µm';
      document.getElementById('resCteThick').textContent = r.tMinMm.toFixed(2) + ' mm';
    }
  }

  function bindToolEvents() {
    const pane = document.getElementById('ws-pane-tools');
    if (!pane) return;

    pane.addEventListener('input', (e) => {
      if (e.target.id === 'tPotMins' && !potTimerId) {
        potRemainSec = Math.max(1, Number(e.target.value) || 30) * 60;
        const c = document.getElementById('resPotClock');
        if (c) c.textContent = formatMmSs(potRemainSec);
      }
      updateAllTools();
    });
    pane.addEventListener('change', updateAllTools);

    pane.addEventListener('click', (e) => {
      const specBtn = e.target.closest('[data-spec-group]');
      if (specBtn) {
        renderSpecFilterTable(specBtn.dataset.specGroup);
        return;
      }
      if (e.target.id === 'btn-shop-mode') {
        if (global.kbnSetShopMode) global.kbnSetShopMode(!document.body.classList.contains('shop-mode'));
        return;
      }
      if (e.target.id === 'btn-wake-lock') {
        if (global.kbnToggleWakeLock) global.kbnToggleWakeLock();
        return;
      }
      if (e.target.id === 'btnPotStart') {
        const btn = e.target;
        if (potTimerId) {
          syncPotLifeTick();
          clearInterval(potTimerId);
          potTimerId = null;
          potEndAt = null;
          btn.textContent = 'Tiếp tục';
        } else {
          if (potRemainSec <= 0) {
            const mins = Number(document.getElementById('tPotMins').value) || 30;
            potRemainSec = Math.max(1, mins) * 60;
            potAlerted5m = false;
          }
          potEndAt = Date.now() + potRemainSec * 1000;
          btn.textContent = 'Tạm dừng';
          syncPotLifeTick();
          potTimerId = setInterval(syncPotLifeTick, 500);
        }
        return;
      }
      if (e.target.id === 'btnPotReset') {
        if (potTimerId) { clearInterval(potTimerId); potTimerId = null; }
        potEndAt = null;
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

  global.KBN_TOOLS_ENGINE = {
    calcEpoxyMix,
    calcCte,
    calcClicks,
    calcORing,
    calcAaBoost,
    renderToolsPane
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', renderToolsPane);
    } else {
      renderToolsPane();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
