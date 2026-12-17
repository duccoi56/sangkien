/**
 * KBN-M1 Single Source of Truth (Nhà máy Z181 — Tổng cục CNQP)
 * Mọi tab Luận chứng, Mô hình 3D, FMEA, Công cụ và Xưởng Sáng kiến đều đối chiếu từ tệp này.
 * Quy ước: Tách biệt tuyệt đối [verified: Đã xác minh Z181] và [needs_test: Cần thực nghiệm].
 */
(function (global) {
  'use strict';

  const KBN_M1_TRUTH = Object.freeze({
    version: '2.2-unified-hw1291',
    updatedAt: '2026-12-18',
    policy: Object.freeze({
      unverifiedDefaultMode: 'dimmed_reference',
      excludeUnverifiedFromRoi: true,
      note: 'Số liệu ước tính cũ từ bản v9 chỉ hiển thị dạng chữ mờ tham khảo, bị khóa không cộng vào tổng ROI cho tới khi người dùng nhập số đo thực tế.'
    }),
    meta: Object.freeze({
      product: 'KBN-M1',
      fullName: 'Kính ngắm bắn nhanh KBN-M1',
      manufacturer: 'Nhà máy Z181 (Công ty TNHH MTV Điện tử Sao Mai) — Tổng cục Công nghiệp Quốc phòng',
      platforms: Object.freeze(['AK', 'STV-380', 'STV-215', 'STV-022']),
      railStandard: 'Ray Picatinny MIL-STD-1913',
      nightVisionPair: Object.freeze({
        model: 'ÔNĐ-1M',
        spectralBandNm: '600–900 nm',
        note: 'KBN-M1 sử dụng đồng bộ cùng kính nhìn đêm ÔNĐ-1M; yêu cầu truyền qua tốt ở vùng cận hồng ngoại và hạn chế lộ điểm đỏ phía trước.'
      })
    }),

    // 17 Thông số kỹ chiến thuật đã xác minh từ tài liệu Z181
    specs: Object.freeze([
      { id: 'mag', label: 'Độ phóng đại', value: '1 ± 0,05×', status: 'verified', group: 'Quang học' },
      { id: 'reticles', label: 'Hình dạng dấu ngắm', value: '4 kiểu', note: 'Chấm tròn / Chữ thập / Vòng đứt đoạn / Kết hợp', status: 'verified', group: 'Quang học' },
      { id: 'parallax', label: 'Thị sai (Parallax)', value: '≤ 2 MOA', status: 'verified', group: 'Quang học' },
      { id: 'eye_relief', label: 'Cự ly đặt mắt', value: '10–1000 mm', note: 'Một bảng cấu tạo tóm tắt ghi 10–100 mm; cần thống nhất khi hiệu chỉnh tài liệu', status: 'verified', group: 'Quang học' },
      { id: 'adj_range', label: 'Phạm vi hiệu chỉnh', value: '±15 MOA', status: 'verified', group: 'Cơ khí' },
      { id: 'click_val', label: 'Bước hiệu chỉnh (Click)', value: '< 0,7 MOA/nấc', note: 'Tương đương < 20,4 mm ở cự ly 100 m', status: 'verified', group: 'Cơ khí' },
      { id: 'range_eff', label: 'Cự ly bắn nhanh hiệu quả', value: '~100 m', status: 'verified', group: 'Chiến thuật' },
      { id: 'brightness', label: 'Số mức sáng dấu ngắm', value: '9 mức', status: 'verified', group: 'Điện tử' },
      { id: 'wavelength', label: 'Bước sóng phản xạ LED', value: '650 ± 15 nm', note: 'Vf ≈ 1,8–2,2 V (> 1,5 VDC pin AA, bắt buộc có mạch nâng áp Boost)', status: 'verified', group: 'Điện tử' },
      { id: 'battery', label: 'Nguồn điện', value: '01 pin AA (1,2–1,5 VDC)', status: 'verified', group: 'Điện tử' },
      { id: 'max_curr', label: 'Dòng tiêu thụ cực đại', value: '≤ 30 mA', status: 'verified', group: 'Điện tử' },
      { id: 'runtime', label: 'Thời gian chạy liên tục (mức 6)', value: '≥ 50 giờ (> 50 giờ)', status: 'verified', group: 'Điện tử' },
      { id: 'front_sig', label: 'Không lộ điểm đỏ phía trước (mức 3)', value: '30 m', status: 'verified', group: 'Quang học' },
      { id: 'weight', label: 'Khối lượng', value: '~0,35 kg (không pin) / ~0,4 kg ±5% (có pin)', status: 'verified', group: 'Cơ khí' },
      { id: 'mount', label: 'Kiểu gá lắp & Vũ khí', value: 'Ray Picatinny (AK, STV-380, STV-215, STV-022)', status: 'verified', group: 'Cơ khí' },
      { id: 'env_temp', label: 'Môi trường làm việc', value: '-20 đến +50°C; < 100% RH', status: 'verified', group: 'Môi trường' },
      { id: 'ip_corr', label: 'Chống nước & Chống ăn mòn', value: 'IPX7; TCVN 5273:2007 (ISO 1458:2002)', note: 'Một bảng cũ in nhầm TCVN 5023:2007; chuẩn Việt Nam tương đương ISO 1458:2002 (mạ niken) là TCVN 5273:2007', status: 'verified', group: 'Môi trường' }
    ]),

    // 4 Khoảng trống cần đo thực nghiệm trước khi chốt thiết kế cải tiến
    experimentalGaps: Object.freeze([
      { id: 'gap_shock', label: 'Chịu xung giật dọc trục X', target: '500 g', status: 'needs_test', detail: 'Cần đo gia tốc giật thực tế trên AK/STV và kiểm chứng hiện tượng tách tiếp điểm pin AA (battery bounce) trong Ống lót pin (p26).' },
      { id: 'gap_vib', label: 'Thử nghiệm rung cơ học', target: '10–150 Hz', status: 'needs_test', detail: 'Chưa có phổ cộng hưởng thực đo của Cụm cơ khí (Con trượt tầm/hướng p12–p16) và mối kẹp Ray Picatinny (p25).' },
      { id: 'gap_ond1m', label: 'Phổ truyền qua thực tế với ÔNĐ-1M', target: '600–900 nm', status: 'needs_test', detail: 'Cần đo quang phổ kế tỷ lệ truyền qua T(%) và phản xạ R(%) của Lăng kính (p01) & Gương cầu (p02) khi ghép kính nhìn đêm ÔNĐ-1M.' },
      { id: 'gap_teardown', label: 'Bố trí quang–cơ nội bộ & phôi kính', target: 'p01, p03, p13', status: 'needs_test', detail: 'Đã xác minh hình học nội bộ trên mẫu thực 1291 KBN: Gương cầu (p02) nằm ở mặt trên (+Y) dưới Nắp trên (p27, 6 vít), Thấu kính (p03) nằm ngang trên sàn quang học cùng Gioăng (p04), Tấm ép (p05) ép cạnh trái (-Z) bằng 2 vít cạnh, Mạch LED/Bệ kính vạch (p07/p13) đổ keo epoxy hướng lên trên. Còn cần đo thực nghiệm bán kính cong p02, thông số lớp phủ và vật liệu phôi thủy tinh.' }
    ]),

    // 4 Cụm chức năng chuẩn Z181
    subsystems: Object.freeze([
      { id: 's1', code: '01', name: 'Cụm quang học', count: 5, role: 'Thu nhận, xử lý và hiển thị dấu ngắm quang học' },
      { id: 's2', code: '02', name: 'Cụm điện tử', count: 5, role: 'Điều khiển và xử lý tín hiệu của thiết bị' },
      { id: 's3', code: '03', name: 'Cụm cơ khí', count: 13, role: 'Định vị liên kết và cố định các cụm chi tiết' },
      { id: 's4', code: '04', name: 'Vỏ – Thân & nắp', count: 7, role: 'Bảo vệ các cụm chức năng và tạo hình sản phẩm' }
    ]),

    // 30 Chi tiết chuẩn khớp 1-1 với ID mô hình 3D (p01..p30)
    parts: Object.freeze([
      { id: 'p01', name: 'Lăng kính', sub: 's1', pa1: 'Giữ nguyên (tối ưu lớp phủ)', pa2: 'Thay thế bằng thấu kính mặt cong đơn Narrow-Notch' },
      { id: 'p02', name: 'Gương cầu', sub: 's1', pa1: 'Giữ nguyên vị trí mặt trên dưới p27 (kiểm soát lớp phủ 650 nm & ứng suất nắp p27)', pa2: 'Tích hợp vào thấu kính phản xạ đơn (T > 85–90% @ 700–900 nm)' },
      { id: 'p03', name: 'Thấu kính', sub: 's1', pa1: 'Giữ nguyên bố trí nằm ngang trên sàn quang (kiểm soát đồng phẳng cùng p04)', pa2: 'Tối giản hệ quang 1 tầng' },
      { id: 'p04', name: 'Gioăng ép', sub: 's1', pa1: 'Nâng cấp vật liệu EPDM/FKM', pa2: 'Gioăng đúc liền rãnh chống nước ≥ 25 m' },
      { id: 'p05', name: 'Tấm ép', sub: 's1', pa1: 'Chuẩn hóa lực siết cân bằng 2 vít cạnh trái (-Z) & chống thấm ren IPX7', pa2: 'Lược giảm theo kết cấu thân ống' },
      { id: 'p06', name: 'Mạch điều khiển', sub: 's2', pa1: 'Hợp nhất 1 bo PCB + Boost TI TPS61299 (95 nA) / TPS61099x', pa2: 'Bo điều khiển đơn tích hợp cảm biến rung tự ngủ/đánh thức' },
      { id: 'p07', name: 'Mạch LED', sub: 's2', pa1: 'Chuyển Micro-LED 2 MOA đơn sắc hiệu suất cao', pa2: 'Cụm phát Micro-LED gắn trên giá xoay (pivoting emitter)' },
      { id: 'p08', name: 'Mạch nút bấm', sub: 's2', pa1: 'Tích hợp trực tiếp lên bo chính (giảm dây nối)', pa2: 'Phím màng kín nước tích hợp thân liền khối' },
      { id: 'p09', name: 'Công tắc chuyển chế độ', sub: 's2', pa1: 'Lược bỏ (triệt điểm rò nước & hỏng cơ khí)', pa2: 'Lược bỏ hoàn toàn' },
      { id: 'p10', name: 'Mạch cực dương', sub: 's2', pa1: 'Tích hợp lò xo kép chống tách tiếp điểm khi bắn giật', pa2: 'Tiếp điểm kép chống xung giật 500 g' },
      { id: 'p11', name: 'Bệ ngoài', sub: 's3', pa1: 'Giữ nguyên', pa2: 'Tích hợp vào thân CNC 7075-T6' },
      { id: 'p12', name: 'Con trượt hướng', sub: 's3', pa1: 'Mở rộng hành trình ±35–40 MOA', pa2: 'Chuyển cơ cấu giá xoay (pivoting) ±50 MOA' },
      { id: 'p13', name: 'Bệ kính vạch', sub: 's3', pa1: 'Tinh gọn theo dấu ngắm 2 MOA đơn', pa2: 'Thay bằng cụm phát tích hợp' },
      { id: 'p14', name: 'Lò xo tầm', sub: 's3', pa1: 'Chuẩn hóa độ cứng chống trôi điểm ngắm', pa2: 'Lò xo lá / thanh xoắn chống cộng hưởng' },
      { id: 'p15', name: 'Con trượt tầm 1', sub: 's3', pa1: 'Mở rộng hành trình & giảm khe hở', pa2: 'Lược giảm theo cơ cấu giá xoay' },
      { id: 'p16', name: 'Con trượt tầm 2', sub: 's3', pa1: 'Mở rộng hành trình & giảm khe hở', pa2: 'Lược giảm theo cơ cấu giá xoay' },
      { id: 'p17', name: 'Vòng răng', sub: 's3', pa1: 'Chuẩn hóa bước 0,5 MOA/click', pa2: 'Vít chỉnh vi cấp 0,5 MOA/click kín nước' },
      { id: 'p18', name: 'Trục tầm hướng', sub: 's3', pa1: 'Gia công chính xác + 2 rãnh gioăng O-ring', pa2: 'Trục chỉnh kín kép chịu áp suất ≥ 25 m' },
      { id: 'p19', name: 'Ty đẩy', sub: 's3', pa1: 'Giữ nguyên (kiểm soát độ đồng tâm)', pa2: 'Tối giản hóa' },
      { id: 'p20', name: 'Lò xo ty đẩy', sub: 's3', pa1: 'Chuẩn hóa lực nấc click', pa2: 'Chuẩn hóa lực nấc click' },
      { id: 'p21', name: 'Gioăng', sub: 's3', pa1: 'Chuẩn hóa tỷ lệ nén 15–25%', pa2: 'Gioăng FKM kép chống nước ≥ 25 m' },
      { id: 'p22', name: 'Tấm ép chữ L', sub: 's3', pa1: 'Giữ nguyên (kiểm soát độ phẳng)', pa2: 'Lược bỏ' },
      { id: 'p23', name: 'Lò xo tầm hướng', sub: 's3', pa1: 'Nâng ổn định lực hồi', pa2: 'Thay bằng kết cấu chống rơ không khe hở' },
      { id: 'p24', name: 'Thân chính', sub: 's4', pa1: 'Giữ thân gốc, bít kín lỗ công tắc chuyển chế độ', pa2: 'Thân ống liền khối CNC hợp kim nhôm 7075-T6 (< 200 g)' },
      { id: 'p25', name: 'Cụm kẹp ray', sub: 's4', pa1: 'Siết chuẩn dung sai MIL-STD-1913 (AK/STV) & kiểm soát rãnh keo kín đáy p24–p25 (3 vít đáy)', pa2: 'Đế kẹp nhanh tháo lắp lặp lại điểm ngắm (QD)' },
      { id: 'p26', name: 'Ống lót pin', sub: 's4', pa1: 'Giữ 1 pin AA, bổ sung chống rung dọc trục', pa2: 'Khoang pin tích hợp thân ống kín nước' },
      { id: 'p27', name: 'Nắp trên', sub: 's4', pa1: 'Chuẩn hóa mô-men siết chéo 6 vít (từ cặp giữa ra 4 góc) bảo vệ gương p02 & IPX7', pa2: 'Lược bỏ (thân ống kín nguyên khối)' },
      { id: 'p28', name: 'Nắp pin', sub: 's4', pa1: 'Gioăng kín cải tiến & ren chống kẹt', pa2: 'Nắp pin kín áp suất cao' },
      { id: 'p29', name: 'Nắp chuyển mạch', sub: 's4', pa1: 'Lược bỏ cùng công tắc chuyển chế độ (p09)', pa2: 'Lược bỏ hoàn toàn' },
      { id: 'p30', name: 'Bệ nút bấm', sub: 's4', pa1: 'Tối ưu độ kín phím bấm 9 mức sáng', pa2: 'Tích hợp liền thân ống' }
    ]),

    // 2 Phương án nâng cấp từ Luận chứng V2.0
    upgradePaths: Object.freeze({
      pa1: Object.freeze({
        code: 'PA1',
        name: 'KBN-M1A',
        horizon: '6–12 tháng',
        risk: 'Thấp',
        summary: 'Giữ nguyên thân chính & hệ quang, hợp nhất 5 bo thành 1 PCB dùng Boost TI TPS61299 (95 nA) / TPS61099x (1 µA), nâng thời gian chạy ≥ 10.000 giờ (13.800–27.700 giờ/1 pin AA), lược công tắc cơ 4 chế độ (p09/p29), dùng 1 chấm Micro-LED 2 MOA, mở hành trình ±35–40 MOA (0,5 MOA/click), giảm khối lượng xuống ~300–330 g.'
      }),
      pa2: Object.freeze({
        code: 'PA2',
        name: 'KBN-M2',
        horizon: '18–24 tháng',
        risk: 'Trung bình–Cao (Thế hệ mới)',
        summary: 'Tái thiết kế thân ống liền khối CNC 7075-T6 (< 200 g), thấu kính mặt cong đơn phủ Narrow-Notch (R > 95% @ 650 nm, T > 85–90% @ 700–900 nm tối ưu cho ÔNĐ-1M), cơ cấu giá xoay 0,5 MOA/click (±50 MOA), chống nước ≥ 25 m, giảm lộ điểm đỏ phía trước xuống < 10–15 m.'
      })
    })
  });

  global.KBN_M1_TRUTH = KBN_M1_TRUTH;
})(window);
