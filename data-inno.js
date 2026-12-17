/**
 * KBN-M1 2-Tier Initiative Repository (6 Product Design PA1/PA2 + 50 Shop-Floor Frameworks) — Option A Upgraded
 * Phủ 100% 30/30 chi tiết Z181 (p01..p30); gắn nhãn needsGlueVerify cho các mục phụ thuộc keo chờ tháo mẫu.
 */
(function (global) {
  'use strict';
  global.KBN_INNO_DATA = [
  {
    "id": "d1",
    "tier": 1,
    "pathTag": "PA1 · KBN-M1A",
    "title": "Hợp nhất 5 bo mạch thành 1 PCB đơn dùng Boost siêu tiết kiệm TI TPS61299 (95 nA) / TPS61099x",
    "domain": "Điện tử & Nguồn LED",
    "partIds": [
      "p06",
      "p08",
      "p10"
    ],
    "problem": "KBN-M1 hiện tại tách rời 5 bo mạch nối dây, dùng mạch nâng áp dòng chờ cao khiến thời gian chạy liên tục mức 6 chỉ đạt ≥ 50 giờ và dòng rút pin AA dễ chạm ngưỡng 30 mA khi pin sụt về 1,2 VDC.",
    "solution": "Thiết kế lại thành 1 bo PCB tích hợp duy nhất, sử dụng IC Boost hiệu suất cao TI TPS61299 (Iq = 95 nA) hoặc TPS61099x (1 µA) kết hợp điều khiển độ sáng số, nâng thời gian chạy 1 pin AA lên ≥ 10.000 giờ (13.800–27.700 giờ) và giảm điểm hàn/dây nối dễ đứt khi bắn giật.",
    "risk": "Yêu cầu bố trí layout chống nhiễu EMI và kiểm chứng nguồn linh kiện ổn định trong nước/nhập khẩu.",
    "fallback": "Dự phòng phương án pin-compatible giữa dòng TPS61299 và TPS61099x trên cùng footprint PCB.",
    "refEstimate": null,
    "needsGlueVerify": false
  },
  {
    "id": "d2",
    "tier": 1,
    "pathTag": "PA1 · KBN-M1A",
    "title": "Lược bỏ Công tắc chuyển chế độ cơ khí (p09/p29), chuyển dấu ngắm đơn Micro-LED 2 MOA",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p09",
      "p29",
      "p07",
      "p24"
    ],
    "problem": "Công tắc cơ 4 chế độ (p09) và Nắp chuyển mạch (p29) tạo thêm lỗ xuyên thân dễ rò ẩm/nước IPX7, tăng khối lượng (~0,4 kg có pin) và tăng nguy cơ hỏng tiếp điểm cơ khí sau bắn rung giật.",
    "solution": "Bít kín lỗ công tắc trên Thân chính (p24), lược bỏ p09 & p29, chuyển sang 1 chấm Micro-LED 2 MOA sắc nét hiệu suất cao — giúp đơn giản hóa lắp ráp, nâng độ kín IPX7 và giảm khối lượng xuống ~300–330 g.",
    "risk": "Cần thống nhất yêu cầu tác chiến với đơn vị sử dụng về việc chuyển từ 4 kiểu dấu ngắm sang 1 chấm 2 MOA chuẩn hiện đại.",
    "fallback": "Giữ nguyên kết cấu hốc quang học gốc để có thể chuyển đổi linh hoạt giữa cấu hình 1 chấm và cấu hình cũ nếu có yêu cầu.",
    "refEstimate": null,
    "needsGlueVerify": false
  },
  {
    "id": "d3",
    "tier": 1,
    "pathTag": "PA1 · KBN-M1A",
    "title": "Mở rộng hành trình hiệu chỉnh Cụm 03 từ ±15 MOA lên ±35–40 MOA (bước 0,5 MOA/click)",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p12",
      "p15",
      "p16",
      "p17"
    ],
    "problem": "Phạm vi hiệu chỉnh ±15 MOA và bước < 0,7 MOA/click hiện tại khá hẹp khi gá trên nhiều loại súng (AK, STV-380, STV-215, STV-022) có dung sai ray Picatinny khác nhau, dễ chạm biên hành trình khi hiệu chỉnh súng.",
    "solution": "Tối ưu hành trình Con trượt hướng (p12) và Con trượt tầm 1–2 (p15, p16), chia lại bước răng Vòng răng (p17) về chuẩn 0,5 MOA/click (~14,5 mm @ 100 m) và mở biên hiệu chỉnh lên ±35–40 MOA.",
    "risk": "Mở rộng hành trình cần kiểm soát chặt độ rơ khe hở và lực hồi Lò xo tầm hướng (p14, p23) để không trôi điểm ngắm.",
    "fallback": "Thử nghiệm Box-Test lặp lại và thử rung 10–150 Hz trước khi phê duyệt loạt.",
    "refEstimate": null,
    "needsGlueVerify": false
  },
  {
    "id": "d4",
    "tier": 1,
    "pathTag": "PA2 · KBN-M2",
    "title": "Tái thiết kế Thân ống liền khối CNC hợp kim nhôm 7075-T6 (< 200 g) chống nước ≥ 25 m",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p24",
      "p25",
      "p27"
    ],
    "problem": "Thân vỏ ghép nhiều nắp rời (Nắp trên p27, Cụm nắp đáy p25, Nắp chuyển mạch p29) làm tăng khối lượng (~0,4 kg có pin) và tạo nhiều đường gioăng dễ suy giảm độ kín IPX7 theo thời gian.",
    "solution": "Chuyển sang kết cấu thân ống liền khối gia công CNC từ hợp kim nhôm hàng không 7075-T6 mạ anod cứng, giảm khối lượng toàn kính xuống < 200 g và nâng khả năng chịu áp suất nước lên ≥ 25 m.",
    "risk": "Đòi hỏi lập trình CNC 5 trục, đầu tư đồ gá gia công mới và kiểm soát chi phí loạt nhỏ (TRL cần nâng dần trong 18–24 tháng).",
    "fallback": "Chế tạo mẫu thử nghiệm cơ khí (prototype) xác nhận độ bền sốc 500 g trước khi đầu tư khuôn/đồ gá loạt.",
    "refEstimate": null,
    "needsGlueVerify": false
  },
  {
    "id": "d5",
    "tier": 1,
    "pathTag": "PA2 · KBN-M2",
    "title": "Thấu kính mặt cong đơn phủ màng Narrow-Notch tương thích kính nhìn đêm ÔNĐ-1M (700–900 nm)",
    "domain": "Quang học & Chuẩn trực",
    "partIds": [
      "p01",
      "p02",
      "p03"
    ],
    "problem": "Hệ quang đa phần tử hiện tại suy hao ánh sáng cận hồng ngoại khi ghép đồng bộ kính nhìn đêm ÔNĐ-1M (nhạy 600–900 nm) và còn lộ điểm đỏ phía trước ở khoảng cách 30 m (mức sáng 3).",
    "solution": "Tối giản thành thấu kính mặt cong đơn phủ màng giao thoa dải hẹp Narrow-Notch đạt R > 95% tại 650±15 nm và truyền qua T > 85–90% trên dải 700–900 nm cho ÔNĐ-1M, giảm lộ điểm đỏ phía trước xuống < 10–15 m.",
    "risk": "Công nghệ phủ màng đa lớp Narrow-Notch yêu cầu buồng mạ chân không kiểm soát chiều dày quang học chính xác cao.",
    "fallback": "Đo phổ truyền qua thực tế cụm quang hiện hữu làm đường chuẩn (baseline) rồi hợp tác gia công phủ thử từng lô nhỏ.",
    "refEstimate": null,
    "needsGlueVerify": false
  },
  {
    "id": "d6",
    "tier": 1,
    "pathTag": "PA2 · KBN-M2",
    "title": "Chuyển cơ cấu chỉnh sang cụm phát giá xoay (Pivoting Emitter) ±50 MOA chống sốc 500 g",
    "domain": "Quang học & Chuẩn trực",
    "partIds": [
      "p07",
      "p13",
      "p18",
      "p26"
    ],
    "problem": "Cơ cấu nhiều con trượt cơ khí (p12, p15, p16, p22) có nhiều bề mặt ma sát, nhạy cảm với rung động 10–150 Hz và xung giật dọc trục 500 g.",
    "solution": "Chuyển sang cơ cấu giá xoay trực tiếp cụm phát Micro-LED (pivoting emitter) với trục chỉnh kín kép 0,5 MOA/click, mở hành trình ±50 MOA và tối ưu chống tách tiếp điểm pin AA dọc trục.",
    "risk": "Yêu cầu độ chính xác cao ở khớp xoay không khe hở (zero-backlash) để bảo toàn thị sai ≤ 2 MOA.",
    "fallback": "Kiểm chứng độ lặp lại tâm ngắm sau 1.000 phát bắn thử trên AK và STV-380.",
    "refEstimate": null,
    "needsGlueVerify": false
  },
  {
    "id": "i1",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Đồ gá định vị 3 điểm chuẩn (Kinematic 3-Point Nest) lắp Lăng kính vào hốc Thân chính",
    "domain": "Lắp Lăng Kính",
    "partIds": [
      "p24",
      "p01"
    ],
    "problem": "Khi hạ Lăng kính khối vào hốc buồng quang của Thân chính bằng tay, góc xoay (roll/tilt) dễ sai lệch khiến ảnh bị bóng đôi (ghosting) hoặc vượt quá nửa hành trình hiệu chỉnh ±15 phút góc.",
    "solution": "Chế tạo đồ gá định vị 3 điểm tiếp xúc mềm (nhựa Delrin/PTFE) bám chuẩn theo mặt đáy và mặt chuẩn hốc Thân chính, khóa lặp lại tọa độ Lăng kính trước khi đóng rắn keo.",
    "risk": "Mặt tì nhựa có thể mòn nhẹ sau vài trăm chu kỳ sử dụng làm lệch dần góc đặt chuẩn.",
    "fallback": "Thiết kế chốt tì dạng tháo rời thay nhanh và kiểm định lại góc vuông đồ gá đầu mỗi tuần bằng mẫu chuẩn.",
    "refEstimate": {
      "costK": 1400,
      "freq": 50,
      "mins": 10,
      "hourRateK": 120,
      "defectBefore": 7.5,
      "defectAfter": 1.2,
      "scores": {
        "novelty": 8,
        "feasibility": 9,
        "efficiency": 9,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": true
  },
  {
    "id": "i2",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Gá kẹp đàn hồi kiểm soát lực ép đồng bộ Gioăng ép – Tấm ép lên Gương cầu & Lăng kính",
    "domain": "Lắp Lăng Kính",
    "partIds": [
      "p01",
      "p02",
      "p04",
      "p05",
      "p21",
      "p03"
    ],
    "problem": "Trên mẫu thực 1291 KBN, Tấm ép (p05) nằm ở cạnh bên trái (-Z) cố định bằng 2 vít cạnh trên gân giữa; siết lệch lực giữa 2 vít cạnh hoặc nén không đều Gioăng ép (p04) dưới Thấu kính sàn (p03) sẽ đẩy lệch phương ngang (yaw) Lăng kính (p01), gây thị sai > 2 MOA, lưỡng chiết ứng suất và tạo khe rò ẩm IPX7 qua lỗ ren cạnh.",
    "solution": "Thiết kế gá ép đàn hồi giới hạn lực kết hợp tô-vít lực đặt sẵn mô-men siết cân bằng 2 vít cạnh trái của Tấm ép (p05) kèm định lượng keo khóa/chống thấm ren IPX7, bảo đảm Lăng kính (p01) không lệch góc yaw và Gioăng ép (p04) nén đều không truyền ứng suất cục bộ.",
    "risk": "Lò xo trong gá đàn hồi có thể suy giảm lực sau thời gian dài chịu nhiệt trong lò sấy.",
    "fallback": "Chỉ dùng gá kẹp đàn hồi ở giai đoạn đính định vị và kiểm tra lực nén bằng cân lực mini định kỳ mỗi tháng.",
    "refEstimate": {
      "costK": 950,
      "freq": 50,
      "mins": 8,
      "hourRateK": 120,
      "defectBefore": 6.5,
      "defectAfter": 1,
      "scores": {
        "novelty": 8,
        "feasibility": 9,
        "efficiency": 9,
        "scalability": 8,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i3",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bơm định lượng keo vi lượng & buồng hút chân không mini khử bọt khí 90 giây cho Lăng kính",
    "domain": "Lắp Lăng Kính",
    "partIds": [
      "p01"
    ],
    "problem": "Khuấy keo 2 thành phần thủ công dễ cuốn bọt khí li ti và chấm keo không đều, gây tách lớp (delamination) mặt dán Lăng kính khi kính trải qua chu kỳ nhiệt -20°C đến 50°C.",
    "solution": "Kết hợp buồng hút chân không mini khử bọt mẻ keo trong 90 giây với bơm định lượng vi lượng (micro-dispenser), kiểm soát chính xác thể tích giọt keo ở mỗi vị trí.",
    "risk": "Hút chân không quá lâu làm giảm thời gian sống còn lại (pot-life) của mẻ keo.",
    "fallback": "Giới hạn chu kỳ hút đúng 90 giây và bấm đồng hồ Pot-Life ngay trong ứng dụng để chủ động thay mẻ khi còn 20% thời gian.",
    "refEstimate": {
      "costK": 1800,
      "freq": 55,
      "mins": 9,
      "hourRateK": 120,
      "defectBefore": 8,
      "defectAfter": 1.5,
      "scores": {
        "novelty": 8,
        "feasibility": 8,
        "efficiency": 9,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": true
  },
  {
    "id": "i4",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bộ cữ kiểm soát chiều dày màng keo (0,15 mm) & khay làm nguội chậm chống nứt Lăng kính (-20..50°C)",
    "domain": "Lắp Lăng Kính",
    "partIds": [
      "p01",
      "p24"
    ],
    "problem": "Chênh lệch hệ số giãn nở nhiệt giữa Thân chính hợp kim nhôm và Lăng kính thủy tinh dễ sinh ứng suất cắt gây nứt vỡ chậm khi màng keo quá mỏng (< 0,05 mm) hoặc làm nguội quá nhanh sau sấy.",
    "solution": "Đặt 3 cữ spacer 0,15 mm định chuẩn chiều dày màng keo đàn hồi kết hợp khay làm nguội chậm có kiểm soát tốc độ sau lò sấy để triệt tiêu ứng suất nhiệt dư.",
    "risk": "Nếu đặt cữ spacer lệch khỏi vùng mép, cữ có thể lọt vào vùng thông quang hữu ích của Lăng kính.",
    "fallback": "Khoét rãnh định vị vị trí đặt spacer trên dưỡng lắp sao cho luôn nằm ngoài khẩu độ thông quang ≥ 2 mm.",
    "refEstimate": {
      "costK": 650,
      "freq": 45,
      "mins": 7,
      "hourRateK": 120,
      "defectBefore": 5.5,
      "defectAfter": 0.8,
      "scores": {
        "novelty": 9,
        "feasibility": 9,
        "efficiency": 9,
        "scalability": 8,
        "safety": 10
      }
    },
    "needsGlueVerify": true
  },
  {
    "id": "i5",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Trạm soi nhanh bọt khí, keo lem (đèn nghiêng + UV 365 nm) & bàn phân cực kiểm ứng suất Cụm 01",
    "domain": "Lắp Lăng Kính",
    "partIds": [
      "p01",
      "p27"
    ],
    "problem": "Vết keo trong suốt lem sát mặt thông quang, bọt khí nhỏ hoặc ứng suất nội trong Lăng kính rất khó thấy dưới ánh sáng xưởng, thường chỉ lộ ra sau khi đã đóng kín Nắp trên gây tốn công tháo sửa.",
    "solution": "Tích hợp trạm kiểm tra 3 trong 1 tại bàn lắp Cụm 01: đèn LED chiếu nghiêng phát hiện bụi/bọt khi keo còn ướt, đèn UV 365 nm phát hiện keo lem huỳnh quang và tấm phân cực chéo kiểm ứng suất.",
    "risk": "Chiếu đèn UV 365 nm công suất cao trực tiếp lâu vào mắt thợ gây mỏi hoặc hại thị giác.",
    "fallback": "Lắp chụp che tia hướng xuống mặt bàn và trang bị kính bảo hộ lọc tia UV tiêu chuẩn tại trạm soi.",
    "refEstimate": {
      "costK": 1100,
      "freq": 60,
      "mins": 6,
      "hourRateK": 120,
      "defectBefore": 6,
      "defectAfter": 1,
      "scores": {
        "novelty": 8,
        "feasibility": 9,
        "efficiency": 9,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": true
  },
  {
    "id": "i6",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bút hút chân không đầu nghiêng 45° bọc silicon y tế hạ Lăng kính & Gương cầu vào hốc sâu",
    "domain": "Lắp Lăng Kính",
    "partIds": [
      "p01",
      "p02",
      "p24"
    ],
    "problem": "Gắp Lăng kính và Gương cầu bằng nhíp kim loại khi đưa vào hốc sâu của Thân chính rất dễ gây sứt mẻ cạnh vát (edge chipping) hoặc xước lớp phủ phản xạ 650±15 nm.",
    "solution": "Sử dụng bút hút chân không đầu nghiêng 45° bọc silicon y tế không để lại vết dầu, kết hợp kỹ thuật hạ nghiêng 15° để đẩy khí thoát hoàn toàn khỏi mặt dán.",
    "risk": "Đầu mút silicon bị bám bụi dầu lâu ngày có thể giảm lực hút và làm rơi phôi kính.",
    "fallback": "Định kỳ lau đầu silicon bằng IPA sạch đầu ca và kiểm tra lực giữ trên phôi thử trước khi lắp lô.",
    "refEstimate": {
      "costK": 450,
      "freq": 60,
      "mins": 5,
      "hourRateK": 120,
      "defectBefore": 4.5,
      "defectAfter": 0.5,
      "scores": {
        "novelty": 7,
        "feasibility": 10,
        "efficiency": 8,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i7",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Dưỡng kiểm tra độ vuông góc & độ sâu hốc lắp Cụm 01 trên Thân chính trước khi lắp quang học",
    "domain": "Lắp Lăng Kính",
    "partIds": [
      "p24",
      "p01"
    ],
    "problem": "Nếu đáy hoặc thành hốc lắp Lăng kính trên Thân chính bị nghiêng vượt dung sai gia công, công đoạn căn chỉnh sau đó sẽ bị hết hành trình hiệu chỉnh ±15 phút góc hoặc tạo hiệu ứng nêm keo.",
    "solution": "Chế tạo dưỡng khối Go/No-Go tích hợp vị trí gá đồng hồ so kiểm tra nhanh độ phẳng đáy, độ sâu và độ vuông góc hốc Cụm 01 ngay trước khi cấp phát lên bàn lắp.",
    "risk": "Đưa dưỡng kim loại cứng vào hốc nhôm Anodize mạnh tay có thể làm xước lớp mạ đen bên trong.",
    "fallback": "Chế tạo mặt tiếp xúc dưỡng bằng nhựa Delrin hoặc đồng thau đánh bóng mềm hơn lớp mạ cứng Anodize.",
    "refEstimate": {
      "costK": 850,
      "freq": 40,
      "mins": 6,
      "hourRateK": 120,
      "defectBefore": 5,
      "defectAfter": 0.8,
      "scores": {
        "novelty": 7,
        "feasibility": 9,
        "efficiency": 9,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": true
  },
  {
    "id": "i8",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Trạm kiểm tra nhanh bóng đôi (Ghosting) & góc lệch tia Lăng kính – Gương cầu ngay tại bàn lắp",
    "domain": "Lắp Lăng Kính",
    "partIds": [
      "p01",
      "p02"
    ],
    "problem": "Phát hiện bóng đôi hoặc xoay ảnh ở khâu KCS cuối cùng sau khi keo đã đóng rắn cứng buộc phải phá bỏ hoặc tách keo toàn bộ Cụm 01.",
    "solution": "Lắp nguồn chiếu chuẩn trực mini ngay tại bàn dán Lăng kính để kiểm tra bóng đôi và độ lệch góc tia ngay khi keo còn ướt (trước khi đưa vào sấy đóng rắn).",
    "risk": "Rung động từ bàn lắp lân cận có thể làm ảnh hưởng độ ổn định điểm chiếu chuẩn.",
    "fallback": "Đặt cụm nguồn chuẩn trực mini trên đế cao su cách ly rung chấn và kiểm tra lại điểm gốc bằng mẫu chuẩn đầu mỗi ca.",
    "refEstimate": {
      "costK": 1600,
      "freq": 50,
      "mins": 8,
      "hourRateK": 120,
      "defectBefore": 6.5,
      "defectAfter": 1.2,
      "scores": {
        "novelty": 8,
        "feasibility": 8,
        "efficiency": 9,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": true
  },
  {
    "id": "i9",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Khuôn che tạo nhám vi mô vùng dán & chai cấp IPA quang học 1 chiều chống ố lớp phủ AR",
    "domain": "Lắp Lăng Kính",
    "partIds": [
      "p24",
      "p01",
      "p03"
    ],
    "problem": "Bề mặt đáy hốc Thân chính sau mạ Anodize quá nhẵn dễ làm trượt dịch Lăng kính, trong khi vệ sinh bằng bình dung môi mở nắp dễ nhiễm bẩn ngược gây ố trắng lớp phủ AR trên Thấu kính/Lăng kính.",
    "solution": "Dùng khuôn che định vị tạo nhám vi mô đúng vùng tiếp xúc keo trong hốc nhôm để tăng bám cơ học, đồng thời cấp IPA quang học bằng chai bơm 1 chiều chống nhiễm bẩn ngược.",
    "risk": "Tạo nhám vượt ra ngoài khuôn che sẽ làm mất lớp mạ bảo vệ ở vùng lộ thiên dễ gây ăn mòn.",
    "fallback": "Thiết kế khuôn che khít biên dạng hốc nhôm bằng silicon chịu mài mòn và kiểm tra trực quan 100% sau tạo nhám.",
    "refEstimate": {
      "costK": 550,
      "freq": 50,
      "mins": 5,
      "hourRateK": 120,
      "defectBefore": 5,
      "defectAfter": 1,
      "scores": {
        "novelty": 8,
        "feasibility": 9,
        "efficiency": 8,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": true
  },
  {
    "id": "i10",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Trạm kiểm soát Pot-Life, cân điện tử 0,01g & mẫu thử kéo cắt chứng kiến mỗi mẻ keo Cụm 01",
    "domain": "Lắp Lăng Kính",
    "partIds": [
      "p01"
    ],
    "problem": "Pha sai tỷ lệ nhựa/chất đóng rắn hoặc dùng keo quá thời gian sống gây keo đóng rắn không hoàn toàn, sinh khí mù sương (outgassing) làm mờ mặt Lăng kính.",
    "solution": "Chuẩn hóa cân điện tử 0,01g kết hợp công cụ tính A/B + đồng hồ Pot-Life trên ứng dụng, kèm 01 mẫu thử kéo cắt chứng kiến (witness coupon) lưu kèm mỗi mẻ pha keo.",
    "risk": "Nhiệt độ phòng xưởng thay đổi giữa mùa hè và mùa đông làm biến thiên nhanh thời gian sống của keo.",
    "fallback": "Điều chỉnh thời gian Pot-Life cài đặt trên ứng dụng theo nhiệt độ thực tế của phòng lắp và bảo quản lọ keo ở tủ ổn nhiệt 25°C.",
    "refEstimate": {
      "costK": 450,
      "freq": 45,
      "mins": 5,
      "hourRateK": 120,
      "defectBefore": 4.5,
      "defectAfter": 0.7,
      "scores": {
        "novelty": 7,
        "feasibility": 10,
        "efficiency": 8,
        "scalability": 9,
        "safety": 9
      }
    },
    "needsGlueVerify": true
  },
  {
    "id": "i11",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bể ngâm tách keo kiểm soát nhiệt độ cứu hồi an toàn Lăng kính & Gương cầu từ cụm lỗi",
    "domain": "Lắp Lăng Kính",
    "partIds": [
      "p01",
      "p02"
    ],
    "problem": "Khi cụm quang lỗi bị loại sau đóng rắn, việc cạy tách cơ học thường làm vỡ hoặc sứt mẻ Lăng kính và Gương cầu, gây lãng phí vật tư quang học giá trị cao.",
    "solution": "Thiết kế bể ngâm dung môi tách keo chuyên dụng có nắp kín và bộ ổn nhiệt thấp kiểm soát an toàn, giúp làm mềm keo từ từ để thu hồi nguyên vẹn Lăng kính và Gương cầu.",
    "risk": "Dung môi tách keo có thể bay hơi độc hại hoặc làm ảnh hưởng lớp phủ cạnh nếu ngâm quá thời gian quy định.",
    "fallback": "Đặt bể trong tủ hút khí cục bộ, cài bộ hẹn giờ ngắt tự động và kiểm tra lại chất lượng lớp phủ 100% trước khi tái sử dụng.",
    "refEstimate": {
      "costK": 1200,
      "freq": 15,
      "mins": 25,
      "hourRateK": 120,
      "defectBefore": 4,
      "defectAfter": 1.5,
      "scores": {
        "novelty": 8,
        "feasibility": 8,
        "efficiency": 8,
        "scalability": 7,
        "safety": 9
      }
    },
    "needsGlueVerify": true
  },
  {
    "id": "i12",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Dưỡng kiểm tra độ rơ & độ song song lắp ghép Con trượt tầm 1 – Con trượt tầm 2 và Con trượt hướng",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p12",
      "p15",
      "p16",
      "p24",
      "p11"
    ],
    "problem": "Cụm 03 của KBN-M1 gồm nhiều chi tiết trượt lồng nhau (Bệ ngoài, Con trượt hướng, Con trượt tầm 1 & 2). Khe hở lắp ghép quá chặt gây kẹt cục bộ, còn quá lỏng gây trôi điểm ngắm khi bắn giật.",
    "solution": "Chế tạo bộ dưỡng kiểm nhanh kích thước rãnh Bệ ngoài và độ song song lắp trượt cặp Con trượt tầm 1–2 / Con trượt hướng ngay trước khi lắp vào Thân chính.",
    "risk": "Dưỡng đo có thể bị mòn bề mặt làm việc dẫn đến bỏ lọt chi tiết sát biên dung sai.",
    "fallback": "Nhiệt luyện bề mặt dưỡng và định kỳ hiệu chuẩn bằng thước cặp/panme chuẩn mỗi quý.",
    "refEstimate": {
      "costK": 1100,
      "freq": 50,
      "mins": 9,
      "hourRateK": 120,
      "defectBefore": 7,
      "defectAfter": 1.2,
      "scores": {
        "novelty": 8,
        "feasibility": 9,
        "efficiency": 9,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i13",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Đồ gá kiểm tra lực nấc & độ lặp lại Vòng răng – Ty đẩy – Lò xo ty đẩy (chuẩn < 0,7 phút góc)",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p20",
      "p17",
      "p19",
      "p18"
    ],
    "problem": "Độ sắc nét của nấc chỉnh trên 2 Vòng răng phẳng (P/L, X) phụ thuộc trực tiếp vào độ đồng đều của Ty đẩy, Lò xo ty đẩy và bước răng Vòng răng; lắp lỗi làm bước chỉnh vượt 0,7 phút góc hoặc trượt nấc.",
    "solution": "Chế tạo đồ gá quay thử gắn thước đo mô-men mini và đồng hồ so để kiểm tra lực nấc và bước dịch chuyển Trục tầm hướng đạt chuẩn < 0,7 phút góc trước khi lắp Cụm 03 vào vỏ.",
    "risk": "Sai số đọc đồng hồ so nếu không kẹp đồng tâm trục đo với Trục tầm hướng.",
    "fallback": "Tích hợp khối chữ V tự định tâm Bệ ngoài trên đồ gá để thao tác đo lặp lại đồng nhất giữa các ca.",
    "refEstimate": {
      "costK": 1200,
      "freq": 50,
      "mins": 8,
      "hourRateK": 120,
      "defectBefore": 6.5,
      "defectAfter": 1,
      "scores": {
        "novelty": 9,
        "feasibility": 8,
        "efficiency": 9,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i14",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Dưỡng kiểm tra độ phẳng, góc vuông & lực ép của Tấm ép chữ L và Bệ kính vạch",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p13",
      "p22",
      "p05"
    ],
    "problem": "Tấm ép chữ L bị vênh hoặc cong nhẹ sẽ tạo lực tì lệch lên cụm trượt tầm–hướng và Bệ kính vạch, gây kẹt hành trình hoặc dịch chuyển dấu ngắm sau thử rung xóc.",
    "solution": "Thiết kế dưỡng kiểm góc vuông 90° kèm khe Go/No-Go độ phẳng cho Tấm ép chữ L và kiểm tra đồng tâm lỗ lắp Bệ kính vạch trước khi tổ hợp Cụm 03.",
    "risk": "Chi tiết Tấm ép chữ L nhỏ và mỏng, dễ bị cong lại nếu bảo quản đổ đống chung khay.",
    "fallback": "Kết hợp khay xốp phân ngăn riêng cho Tấm ép chữ L và Bệ kính vạch ngay sau công đoạn kiểm dưỡng.",
    "refEstimate": {
      "costK": 750,
      "freq": 45,
      "mins": 7,
      "hourRateK": 120,
      "defectBefore": 5.5,
      "defectAfter": 1,
      "scores": {
        "novelty": 8,
        "feasibility": 9,
        "efficiency": 8,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i15",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Quy trình siết chéo 6 vít Nắp trên (bảo vệ p02), 2 vít cạnh Tấm ép & rãnh keo đáy IPX7",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p25",
      "p27",
      "p24",
      "p01",
      "p02",
      "p05"
    ],
    "problem": "Nắp trên (p27) bắt 6 vít lục giác chìm ngay phía trên Gương cầu mặt trên (p02), Cụm nắp đáy (p25) ép lên rãnh keo đen viền khoang đáy bằng 3 vít đáy và Tấm ép (p05) bắt 2 vít xuyên cạnh trái; siết sai thứ tự hoặc lệch mô-men làm vênh mặt ép, gây ứng suất méo/nứt gương p02, rò nước IPX7 hoặc trượt ren nhôm.",
    "solution": "Ban hành sơ đồ siết chéo đánh số trực quan tại bàn lắp: Nắp trên (p27) bắt buộc siết từ cặp vít giữa lan đều ra 4 góc bằng tô-vít lực phân màu để bảo vệ gương cầu p02; kiểm soát độ phủ liên tục của rãnh keo đen viền khoang đáy p24–p25 (3 vít đáy), bôi chống thấm ren 2 vít cạnh p05 và chấm mực chứng kiến (Torque Seal) 100%.",
    "risk": "Tô-vít lực sử dụng cường độ cao có thể trôi giá trị cài đặt sau thời gian dài.",
    "fallback": "Kiểm tra hiệu chuẩn nhanh mô-men tô-vít lực định kỳ đầu tuần và phân màu rõ từng cỡ vít chống cầm nhầm.",
    "refEstimate": {
      "costK": 900,
      "freq": 60,
      "mins": 6,
      "hourRateK": 120,
      "defectBefore": 6,
      "defectAfter": 0.9,
      "scores": {
        "novelty": 7,
        "feasibility": 10,
        "efficiency": 9,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i16",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Thiết bị thử kín khí khô vi sai sàng lọc IPX7 không cần nhúng nước trước khâu hoàn thiện",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p06",
      "p18",
      "p01",
      "p07",
      "p27",
      "p05",
      "p25"
    ],
    "problem": "Thử chống nước IPX7 trực tiếp bằng nhúng nước nếu sản phẩm bị hở tại Nắp trên (p27), 2 lỗ vít cạnh Tấm ép (p05), rãnh keo đen khoang đáy (p24–p25), Nắp pin hay Trục tầm hướng sẽ làm nước lọt vào hỏng Mạch điều khiển (p06), Mạch LED (p07) và làm mờ Cụm quang.",
    "solution": "Áp dụng thiết bị thử kín khí khô bằng phương pháp đo sụt áp vi sai áp suất thấp kết hợp danh mục khoanh vùng 6 điểm rò (viền p27, 2 lỗ vít cạnh p05, rãnh keo khoang đáy p24–p25, Nắp pin p28, Trục chỉnh p18, Bệ nút p30) để sàng lọc 100% trước khi thử ngâm nước IPX7.",
    "risk": "Chênh lệch nhiệt độ giữa sản phẩm mới sấy keo và phòng thử dễ gây báo rò giả.",
    "fallback": "Kết hợp bước cân bằng nhiệt 10 phút trước khi đo và kiểm chứng độ nhạy máy bằng mẫu rò chuẩn đầu ca.",
    "refEstimate": {
      "costK": 2800,
      "freq": 40,
      "mins": 12,
      "hourRateK": 120,
      "defectBefore": 5.5,
      "defectAfter": 0.5,
      "scores": {
        "novelty": 9,
        "feasibility": 7,
        "efficiency": 10,
        "scalability": 8,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i17",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bộ dưỡng kiểm rãnh Gioăng & nón trượt Delrin luồn Gioăng qua Trục tầm hướng, Nắp pin, Nắp chuyển mạch",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p21",
      "p29",
      "p18",
      "p28"
    ],
    "problem": "Luồn Gioăng O-ring bằng tay trực tiếp qua bước ren sắc của Nắp pin, Nắp chuyển mạch và Trục tầm hướng rất dễ làm xước cắt vi mô hoặc xoắn gioăng, gây rò ẩm ở môi trường 100% RH và IPX7.",
    "solution": "Chế tạo bộ nón trượt nhựa Delrin che kín bước ren khi luồn Gioăng, kết hợp dưỡng kiểm chiều sâu rãnh G (đối chiếu tỷ lệ nén 15–25% trên máy tính O-ring) và hộp bôi mỡ silicon sạch không bụi.",
    "risk": "Mỡ silicon bôi quá nhiều có thể dây sang tiếp điểm điện của Nắp pin hoặc làm bám bụi.",
    "fallback": "Dùng hộp lăn mỡ xốp kiểm soát lượng mỡ cực mỏng và chỉ bôi ở vùng rãnh Gioăng ngoài ren tiếp mass.",
    "refEstimate": {
      "costK": 550,
      "freq": 60,
      "mins": 5,
      "hourRateK": 120,
      "defectBefore": 5.5,
      "defectAfter": 0.6,
      "scores": {
        "novelty": 8,
        "feasibility": 10,
        "efficiency": 9,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i18",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Dưỡng Go/No-Go kiểm tra dung sai Cụm nắp đáy kẹp ray Picatinny (AK, STV-380, STV-215, STV-022)",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p25",
      "p24"
    ],
    "problem": "Sai lệch biên dạng rãnh kẹp của Cụm nắp đáy khiến kính ngắm lắp bị rơ hoặc lệch vuông góc trên ray Picatinny của các dòng súng AK, STV-380, STV-215, STV-022.",
    "solution": "Gia công thanh dưỡng Go/No-Go biên dạng ray Picatinny tiêu chuẩn kèm cữ kiểm độ phẳng mặt đáy để sàng lọc 100% Cụm nắp đáy trước khi tổ hợp vào Thân chính.",
    "risk": "Lớp mạ Anodize trên Cụm nắp đáy có thể thay đổi chiều dày giữa các lô làm sát biên dưỡng.",
    "fallback": "Đo kiểm sau công đoạn mạ Anodize hoàn thiện và cập nhật cảnh báo xu hướng kích thước cho tổ gia công cơ khí.",
    "refEstimate": {
      "costK": 900,
      "freq": 55,
      "mins": 6,
      "hourRateK": 120,
      "defectBefore": 4.5,
      "defectAfter": 0.4,
      "scores": {
        "novelty": 7,
        "feasibility": 10,
        "efficiency": 9,
        "scalability": 9,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i19",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bộ dụng cụ vặn Nắp pin & Nắp chuyển mạch đầu nhựa Delrin chống trầy mạ (bảo vệ chuẩn TCVN 5273:2007 (ISO 1458:2002))",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p29",
      "p28"
    ],
    "problem": "Dùng kìm hoặc dụng cụ kim loại vặn Nắp pin và Nắp chuyển mạch làm trầy xước lớp mạ Anodize hở phôi nhôm, dẫn đến ăn mòn cục bộ khi thử nghiệm theo TCVN 5273:2007 (ISO 1458:2002; bảng cũ in TCVN 5273:2007 (ISO 1458:2002)).",
    "solution": "Chế tạo bộ khóa vặn chuyên dụng có đầu tiếp xúc bằng nhựa kỹ thuật Delrin ôm khít khía Nắp pin và Nắp chuyển mạch, kèm khay rửa siêu âm phân ngăn tách riêng chi tiết nhôm và thép không gỉ.",
    "risk": "Đầu vặn nhựa Delrin mòn khía sau thời gian dài sử dụng.",
    "fallback": "Gia công sẵn đầu vặn dự phòng chi phí thấp để thay thế nhanh khi có dấu hiệu trượt khía.",
    "refEstimate": {
      "costK": 350,
      "freq": 65,
      "mins": 4,
      "hourRateK": 120,
      "defectBefore": 4,
      "defectAfter": 0.3,
      "scores": {
        "novelty": 7,
        "feasibility": 10,
        "efficiency": 8,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i20",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Đồ gá kẹp mềm ôm biên dạng Thân chính (Soft-Jaw Vise) chống biến dạng khoang quang",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p24",
      "p25",
      "p17",
      "p28"
    ],
    "problem": "Kẹp trực tiếp Thân chính nhôm thành mỏng lên ê-tô phẳng khi siết Cụm nắp đáy hoặc Nắp pin tạo lực ép cục bộ làm méo nhẹ biên dạng buồng quang và bó kẹt Cụm 03.",
    "solution": "Gia công cặp má kẹp mềm bằng nhựa POM/Delrin khoét đúng biên dạng ngoài Thân chính KBN-M1 (tránh các gân nổi và mặt Vòng răng) để phân bố đều lực kẹp.",
    "risk": "Bám mạt kim loại lên mặt má nhựa mềm có thể làm xước bề mặt mạ Thân chính.",
    "fallback": "Vệ sinh thổi sạch má kẹp trước mỗi lượt gá và lót thêm lớp đệm cao su kỹ thuật mỏng tại vùng tiếp xúc.",
    "refEstimate": {
      "costK": 750,
      "freq": 50,
      "mins": 5,
      "hourRateK": 120,
      "defectBefore": 4.5,
      "defectAfter": 0.5,
      "scores": {
        "novelty": 8,
        "feasibility": 10,
        "efficiency": 9,
        "scalability": 8,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i21",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Dưỡng kiểm tra độ đồng tâm Ống lót pin & độ trơn ren hốc Nắp pin trên Thân chính",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p26",
      "p24",
      "p28",
      "p29",
      "p10"
    ],
    "problem": "Nếu Ống lót pin lắp lệch hoặc bước ren đầu trong hốc Nắp pin có ba-via/dày mạ, Nắp pin dễ bị cháy ren nhôm–nhôm và viên pin AA bị cấn không tiếp xúc đều với Mạch cực dương.",
    "solution": "Chế tạo dưỡng trụ kiểm đồng tâm lòng Ống lót pin (kích thước pin AA chuẩn) tích hợp đầu dưỡng ren kiểm nhanh độ trơn ren Nắp pin và Nắp chuyển mạch trước khi lắp Cụm 02.",
    "risk": "Thao tác vặn dưỡng ren lệch tâm có thể làm hư bước ren đầu nếu không chú ý.",
    "fallback": "Vát côn dẫn hướng nhẹ ở đầu dưỡng và quy định chỉ vặn kiểm bằng lực ngón tay (không dùng tay đòn).",
    "refEstimate": {
      "costK": 450,
      "freq": 50,
      "mins": 5,
      "hourRateK": 120,
      "defectBefore": 4,
      "defectAfter": 0.5,
      "scores": {
        "novelty": 7,
        "feasibility": 9,
        "efficiency": 8,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i22",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bộ dưỡng kiểm tra lực đàn hồi Lò xo tầm & Lò xo tầm hướng trước khi lắp Cụm 03",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p23",
      "p14",
      "p12",
      "p15",
      "p20"
    ],
    "problem": "Lò xo tầm hoặc Lò xo tầm hướng bị yếu/lệch lực giữa các lô khiến lực hồi vị không đủ giữ chặt Con trượt hướng và Con trượt tầm 1–2 khi bắn giật mạnh.",
    "solution": "Chế tạo bộ dưỡng nén chuẩn hành trình kết hợp cân lực số mini (Go/No-Go lực đàn hồi) để phân loại 100% Lò xo tầm, Lò xo tầm hướng và Lò xo ty đẩy trước tổ hợp.",
    "risk": "Tốn thêm một bước kiểm tra đầu vào cho nhóm chi tiết lò xo.",
    "fallback": "Bố trí dưỡng dạng khay gạt nhanh (kiểm 10 giây/lò xo) thực hiện ngay ở khâu cấp phát bộ kitting.",
    "refEstimate": {
      "costK": 650,
      "freq": 45,
      "mins": 6,
      "hourRateK": 120,
      "defectBefore": 5,
      "defectAfter": 0.8,
      "scores": {
        "novelty": 8,
        "feasibility": 9,
        "efficiency": 8,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i23",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Chuẩn hóa kiểm tra ba-via, vát mép lỗ thông khoang & khay phân bộ linh kiện (Kitting Tray ESD)",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p06",
      "p25",
      "p27"
    ],
    "problem": "Mạt nhôm nhỏ hoặc ba-via sót lại tại các lỗ vít Nắp trên / Cụm nắp đáy dễ rơi vào khoang quang hoặc gây chạm chập Mạch điều khiển; cấp phát linh kiện rời dễ lẫn/thiếu chi tiết nhỏ Cụm 03.",
    "solution": "Áp dụng danh mục kiểm tra ba-via bằng đèn soi lỗ kết hợp khay phân khoang ESD định hình sẵn đúng 30 vị trí chi tiết của 4 cụm KBN-M1 cho từng sản phẩm.",
    "risk": "Cần không gian lưu trữ khay phân bộ theo từng lô sản xuất.",
    "fallback": "Thiết kế khay có thể xếp chồng gọn gàng, dán mã số cụm (01–04) trực quan giúp kiểm đủ linh kiện trong 5 giây.",
    "refEstimate": {
      "costK": 700,
      "freq": 60,
      "mins": 7,
      "hourRateK": 120,
      "defectBefore": 4.5,
      "defectAfter": 0.8,
      "scores": {
        "novelty": 7,
        "feasibility": 10,
        "efficiency": 8,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i24",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Cổng kiểm tra nhanh 30 giây (Pre-Sealing Gate) chặn lỗi sớm trước khi đóng Nắp trên & thử IPX7",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p27",
      "p09",
      "p10",
      "p02",
      "p21"
    ],
    "problem": "Nhiều lỗi nhỏ (lệch 1 chế độ dấu ngắm, thiếu mỡ Gioăng, bụi trên Gương cầu, lỏng dây Mạch cực dương) chỉ phát hiện sau khi đã đóng kín Nắp trên và thử IPX7, làm tốn gấp nhiều lần thời gian tháo sửa.",
    "solution": "Thiết lập trạm kiểm soát bắt buộc 30 giây ngay trước bước đóng Nắp trên: kiểm nhanh 4 chế độ dấu ngắm, 9 mức sáng, dòng ≤ 30 mA, độ sạch Cụm 01 và vị trí Gioăng.",
    "risk": "Nếu bảng kiểm quá dài sẽ gây ùn tắc nhịp dây chuyền lắp ráp.",
    "fallback": "Rút gọn đúng 5 hạng mục bắt buộc dùng bảng kiểm trực quan 1 trang đặt cố định ngay trước bàn đóng nắp.",
    "refEstimate": {
      "costK": 250,
      "freq": 60,
      "mins": 8,
      "hourRateK": 120,
      "defectBefore": 6.5,
      "defectAfter": 1.5,
      "scores": {
        "novelty": 7,
        "feasibility": 10,
        "efficiency": 9,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i25",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bộ test nhanh dòng cực đại (≤ 30 mA), dòng chờ & mô phỏng ≥ 50 giờ mức sáng 6 với nguồn AA 1,2–1,5 VDC",
    "domain": "Điện tử & Nguồn LED",
    "partIds": [
      "p06",
      "p24",
      "p07"
    ],
    "problem": "Lắp Mạch điều khiển và Mạch LED vào Thân chính trước khi đo kiểm đầy đủ dòng làm việc và dòng chờ dễ bỏ lọt mạch hao pin, khiến sản phẩm không đạt chuẩn ≤ 30 mA hoặc chạy liên tục < 50 giờ ở mức sáng 6.",
    "solution": "Chế tạo hộp test bàn dùng nguồn giả lập điều chỉnh chính xác 1,2–1,5 VDC tích hợp đồng hồ đo dòng độ phân giải 0,01 mA, kiểm tra tự động ngưỡng dòng chờ, mức sáng 6 và dòng cực đại mức sáng 9 (≤ 30 mA).",
    "risk": "Chân kim tiếp xúc (pogo-pin) trên bệ test bo mạch có thể mòn hoặc bẩn gây sai số đo dòng nhỏ.",
    "fallback": "Dùng chân pogo-pin mạ vàng tháo lắp nhanh và kiểm chứng bằng điện trở mẫu chuẩn đầu mỗi ca.",
    "refEstimate": {
      "costK": 950,
      "freq": 60,
      "mins": 7,
      "hourRateK": 120,
      "defectBefore": 6,
      "defectAfter": 0.8,
      "scores": {
        "novelty": 8,
        "feasibility": 9,
        "efficiency": 9,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i26",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Trạm thử xung lực dọc trục kiểm tra chống ngắt nguồn pin AA trong Ống lót pin (Battery Bounce Tester)",
    "domain": "Điện tử & Nguồn LED",
    "partIds": [
      "p26",
      "p10"
    ],
    "problem": "Pin AA 1,5V của KBN-M1 đặt nằm ngang song song phương giật nên rất nhạy cảm với hiện tượng tách tiếp điểm tức thời khỏi Mạch cực dương khi bắn loạt trên AK, STV-380, STV-215, STV-022.",
    "solution": "Chế tạo bệ gõ xung lực dọc trục có kiểm soát năng lượng kết hợp cảm biến photodiode bắt tín hiệu nháy tắt vi giây của dấu ngắm đỏ (mắt thường không kịp nhận ra) để sàng lọc lỗi tiếp xúc pin AA.",
    "risk": "Lực gõ quá mạnh không kiểm soát có thể làm ảnh hưởng cụm quang học nếu gá kẹp sai.",
    "fallback": "Giới hạn hành trình búa gõ bằng chốt cữ đàn hồi theo gia tốc tương đương xung giật súng trường và lót đệm nhựa bảo vệ vỏ.",
    "refEstimate": {
      "costK": 1400,
      "freq": 40,
      "mins": 8,
      "hourRateK": 120,
      "defectBefore": 5.5,
      "defectAfter": 0.6,
      "scores": {
        "novelty": 9,
        "feasibility": 8,
        "efficiency": 9,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i27",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bộ kiểm tra độ bền tiếp điểm Công tắc chuyển chế độ (4 kiểu) & lực nhấn Mạch nút bấm (9 mức)",
    "domain": "Điện tử & Nguồn LED",
    "partIds": [
      "p09",
      "p08"
    ],
    "problem": "Công tắc chuyển chế độ và Mạch nút bấm nếu bị dội tiếp điểm, oxy hóa hoặc sai lực nhấn sẽ gây mất 1 trong 4 kiểu dấu ngắm hoặc nhảy cóc mức sáng ngoài thực địa.",
    "solution": "Xây dựng bệ lấy mẫu kiểm tra độ bền đóng cắt (1.000 chu kỳ) cho Công tắc chuyển chế độ kết hợp dưỡng đo lực nhấn phím (tactile force gauge) và kiểm tra chống dội phím qua đủ 9 mức sáng.",
    "risk": "Kiểm tra độ bền 1.000 chu kỳ tốn thời gian nếu áp dụng 100% toàn lô.",
    "fallback": "Áp dụng 100% kiểm tra nhanh 4 chế độ + 9 mức sáng tại bàn lắp và lấy mẫu thống kê kiểm tra độ bền 1.000 chu kỳ theo từng lô nhập.",
    "refEstimate": {
      "costK": 1500,
      "freq": 35,
      "mins": 10,
      "hourRateK": 120,
      "defectBefore": 5,
      "defectAfter": 0.7,
      "scores": {
        "novelty": 8,
        "feasibility": 8,
        "efficiency": 8,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i28",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Đồ gá định vị hàn & bảo vệ phóng tĩnh điện (ESD) cho Mạch LED 650±15 nm chống lệch góc phát",
    "domain": "Điện tử & Nguồn LED",
    "partIds": [
      "p07"
    ],
    "problem": "Chip LED phát dấu ngắm kích thước siêu nhỏ, khi hàn thủ công dễ bị xoay lệch góc phát hoặc tổn thương ngầm do ESD và quá nhiệt đầu mỏ hàn (gây chết sớm sau chạy rà).",
    "solution": "Thiết kế đồ gá định vị giữ cố định Mạch LED (Micro-LED Alignment Nest) nối đất ESD chuẩn, kết hợp thẻ kiểm soát nhiệt độ đầu mỏ hàn và bộ hẹn giờ giới hạn thời gian tiếp xúc nhiệt ≤ 3 giây.",
    "risk": "Vật liệu đồ gá gần vùng hàn nếu dẫn nhiệt quá nhanh có thể làm mối hàn khó ngấu.",
    "fallback": "Chế tạo lòng định vị bằng vật liệu cách nhiệt chống tĩnh điện (FR4/ESD-PEEK) chỉ tiếp xúc mép bo mạch.",
    "refEstimate": {
      "costK": 850,
      "freq": 55,
      "mins": 6,
      "hourRateK": 120,
      "defectBefore": 5.5,
      "defectAfter": 0.8,
      "scores": {
        "novelty": 8,
        "feasibility": 9,
        "efficiency": 9,
        "scalability": 8,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i29",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bộ sàng lọc phân nhóm chip LED đầu vào theo bước sóng 650±15 nm và quang thông 9 mức sáng",
    "domain": "Điện tử & Nguồn LED",
    "partIds": [
      "p07"
    ],
    "problem": "Nếu bước sóng chip LED lệch ra sát biên 650±15 nm hoặc hiệu suất phát quang không đồng đều giữa các lô, độ tương phản ngoài trời nắng sẽ suy giảm mạnh dù dòng tiêu thụ đã chạm mức 30 mA.",
    "solution": "Chế tạo bệ kẹp sàng lọc nhanh (LED Binning Jig) phân nhóm Mạch LED theo độ sáng tại cùng dòng chuẩn ở mức sáng 3, mức 6 và mức 9 để ghép đồng bộ với đặc tính lớp phủ Cụm 01.",
    "risk": "Cần nguồn chuẩn ổn định dòng cao để kết quả phân nhóm không bị trôi.",
    "fallback": "Dùng mạch nguồn dòng chuẩn (constant-current source) và đối chiếu lại bằng 01 Mạch LED chuẩn (Golden LED) đầu mỗi ca.",
    "refEstimate": {
      "costK": 1100,
      "freq": 40,
      "mins": 8,
      "hourRateK": 120,
      "defectBefore": 5,
      "defectAfter": 0.7,
      "scores": {
        "novelty": 8,
        "feasibility": 8,
        "efficiency": 9,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i30",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Khuôn silicon che chắn & quy trình sấy tách ẩm bo Mạch điều khiển trước phủ keo chống ẩm (100% RH)",
    "domain": "Điện tử & Nguồn LED",
    "partIds": [
      "p06",
      "p09",
      "p08"
    ],
    "problem": "KBN-M1 làm việc ở độ ẩm tới 100% RH và dải nhiệt -20..50°C; nếu không sấy tách ẩm bo mạch trước khi phủ keo bảo vệ (conformal coating) hoặc để keo dính vào tiếp điểm nút bấm/chuyển mạch sẽ gây bong rộp hoặc mất tiếp xúc.",
    "solution": "Chuẩn hóa bước sấy tách ẩm bo mạch (PCB Pre-Bake) trước phủ, dùng khuôn chụp silicon tái sử dụng che kín vùng tiếp điểm Mạch nút bấm/Công tắc chuyển chế độ và soi đèn UV kiểm tra 100% độ phủ kín.",
    "risk": "Khuôn silicon bám lớp keo đóng rắn sau nhiều lần dùng có thể mất độ kín mép che.",
    "fallback": "Bóc sạch màng keo trên khuôn silicon cuối mỗi ca và chuẩn bị 2 bộ khuôn luân phiên.",
    "refEstimate": {
      "costK": 500,
      "freq": 50,
      "mins": 7,
      "hourRateK": 120,
      "defectBefore": 5,
      "defectAfter": 0.6,
      "scores": {
        "novelty": 8,
        "feasibility": 10,
        "efficiency": 9,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i31",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bộ đo điện trở tiếp xúc 4 dây cụm Nắp pin – Lò xo – Ống lót pin – Mạch cực dương",
    "domain": "Điện tử & Nguồn LED",
    "partIds": [
      "p10",
      "p26",
      "p28"
    ],
    "problem": "Với điện áp làm việc thấp (1,2–1,5 VDC), chỉ cần điện trở tiếp xúc tại lò xo Nắp pin, ren tiếp mass hoặc Mạch cực dương tăng thêm vài trăm milliohm là gây sụt áp rõ rệt khi bật mức sáng cao.",
    "solution": "Áp dụng bộ đo điện trở tiếp xúc 4 dây (4-Wire Milliohm Check) kiểm tra toàn bộ vòng tiếp xúc nguồn pin AA, kết hợp hộp bảo quản lò xo Nắp pin và Mạch cực dương có giấy chống oxy hóa.",
    "risk": "Đầu kẹp đo 4 dây cần tiếp xúc ổn định trên mặt tròn nhỏ của Mạch cực dương.",
    "fallback": "Chế tạo đầu dò dạng pin AA giả tích hợp sẵn 4 dây đo Kelvin để đưa thẳng vào Ống lót pin đo trong 5 giây.",
    "refEstimate": {
      "costK": 1200,
      "freq": 45,
      "mins": 5,
      "hourRateK": 120,
      "defectBefore": 4.5,
      "defectAfter": 0.6,
      "scores": {
        "novelty": 9,
        "feasibility": 8,
        "efficiency": 8,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i32",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bệ test phát hiện nhấp nháy PWM tần số thấp ở mức sáng 1–3 & kiểm chống nhiễu ESD Mạch nút bấm",
    "domain": "Điện tử & Nguồn LED",
    "partIds": [
      "p08",
      "p24"
    ],
    "problem": "Ở các mức sáng thấp (đặc biệt mức sáng 1–3), tần số PWM thấp gây hiện tượng vệt chấm đứt đoạn khi lia nhanh súng, đồng thời Mạch nút bấm dễ bị nhiễu tĩnh điện gây tự bật hoặc nhảy nấc sáng.",
    "solution": "Tích hợp cảm biến photodiode kiểm tần số PWM tự động ở mức sáng 1–3 cùng bài test kiểm chứng khả năng chống tự kích hoạt phím khi xả tĩnh điện mô phỏng lên vỏ Thân chính.",
    "risk": "Nhiễu ánh sáng đèn huỳnh quang/LED xưởng có thể lọt vào cảm biến photodiode làm sai kết quả đo tần số.",
    "fallback": "Đặt cảm biến trong ống chụp tối bọc nỉ đen ôm sát mặt quang học khi đo.",
    "refEstimate": {
      "costK": 1300,
      "freq": 35,
      "mins": 7,
      "hourRateK": 120,
      "defectBefore": 4,
      "defectAfter": 0.5,
      "scores": {
        "novelty": 8,
        "feasibility": 8,
        "efficiency": 8,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i33",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Dưỡng định hình dây dẫn, cố định gốc dây RTV trung tính & dưỡng chiều cao mối hàn chống chạm vỏ",
    "domain": "Điện tử & Nguồn LED",
    "partIds": [
      "p09",
      "p06",
      "p10",
      "p24",
      "p07"
    ],
    "problem": "Khoang điện tử bên trong Thân chính nhôm chật hẹp; dây nối giữa Mạch cực dương, Mạch điều khiển, Công tắc chuyển chế độ và Mạch LED nếu cắt dài/ngắn không đều hoặc mối hàn nhọn rất dễ cấn chạm vỏ hoặc đứt gốc dây khi rung giật.",
    "solution": "Chế tạo dưỡng cắt–tuốt–uốn định hình sẵn bộ dây theo đúng biên dạng khoang vỏ, chấm cố định gốc dây bằng keo silicon trung tính (Neutral-Cure RTV) và kiểm chiều cao mối hàn bằng dưỡng Go/No-Go.",
    "risk": "Dùng nhầm keo silicon gốc axit (acetoxy) sẽ ăn mòn chân đồng linh kiện và làm mờ quang học.",
    "fallback": "Niêm yết mã keo RTV trung tính duy nhất được phép dùng tại bàn điện tử và tách riêng khỏi vật tư cơ khí.",
    "refEstimate": {
      "costK": 350,
      "freq": 55,
      "mins": 5,
      "hourRateK": 120,
      "defectBefore": 4.5,
      "defectAfter": 0.6,
      "scores": {
        "novelty": 7,
        "feasibility": 10,
        "efficiency": 8,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i34",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Khay chạy rà nhiệt (-20°C đến 50°C) đồng thời 20 bo Mạch điều khiển & Mạch LED trước lắp vỏ",
    "domain": "Điện tử & Nguồn LED",
    "partIds": [
      "p06",
      "p07",
      "p24"
    ],
    "problem": "Linh kiện điện tử lỗi tiềm ẩn hoặc chip LED suy giảm quang thông theo nhiệt nếu chỉ phát hiện sau khi đã lắp hoàn chỉnh vào Thân chính sẽ phải tháo bỏ cả cụm làm kín IPX7.",
    "solution": "Thiết kế khay kẹp cấp nguồn chung 1,5 VDC cho 20 bộ Mạch điều khiển + Mạch LED chạy rà đồng thời qua ngưỡng nhiệt -20°C và +50°C để loại sớm linh kiện yếu trước khi đưa lên dây chuyền lắp vỏ.",
    "risk": "Nếu 1 bo trên khay bị chập nguồn có thể kéo sụt áp toàn bộ 19 bo còn lại.",
    "fallback": "Lắp cầu chì tự phục hồi (PTC) hoặc điện trở hạn dòng độc lập kèm đèn báo lỗi cho từng vị trí bo trên khay.",
    "refEstimate": {
      "costK": 1500,
      "freq": 30,
      "mins": 15,
      "hourRateK": 120,
      "defectBefore": 5.5,
      "defectAfter": 0.9,
      "scores": {
        "novelty": 8,
        "feasibility": 9,
        "efficiency": 9,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i35",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Trạm kiểm tra nhanh chỉ tiêu chống lộ điểm đỏ phía trước ở khoảng cách 30 m (mức sáng 3)",
    "domain": "Quang học & Chuẩn trực",
    "partIds": [
      "p01",
      "p02"
    ],
    "problem": "Mục 14 bảng tính năng kỹ chiến thuật KBN-M1 yêu cầu không phát hiện được điểm đỏ phía trước kính ngắm ở khoảng cách 30 m tại mức sáng 3, nhưng hiện khó kiểm tra định lượng ngay trong không gian xưởng lắp ráp.",
    "solution": "Xây dựng hộp tối mô phỏng suy hao quang học tương đương khoảng cách 30 m (dùng bộ lọc mật độ trung tính ND chuẩn hóa kết hợp cảm biến/mẫu chuẩn Golden Sample) để kiểm tra 100% chỉ tiêu này ngay tại bàn KCS.",
    "risk": "Hệ số lọc ND nếu không hiệu chuẩn đối chiếu với khoảng cách thực 30 m ngoài trời đêm sẽ gây sai lệch chuẩn Đạt/Lỗi.",
    "fallback": "Thực hiện hiệu chuẩn đối chiếu thực địa 30 m ban đêm với 03 mẫu chuẩn (Đạt / Sát biên / Lỗi) trước khi khóa ngưỡng cho hộp kiểm.",
    "refEstimate": {
      "costK": 800,
      "freq": 50,
      "mins": 6,
      "hourRateK": 120,
      "defectBefore": 5,
      "defectAfter": 0.5,
      "scores": {
        "novelty": 10,
        "feasibility": 9,
        "efficiency": 9,
        "scalability": 8,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i36",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Đồ gá kiểm tra độ đồng tâm giữa 4 chế độ dấu ngắm (Chấm tròn / Chữ thập / Vòng đứt đoạn / Kết hợp)",
    "domain": "Quang học & Chuẩn trực",
    "partIds": [
      "p09"
    ],
    "problem": "KBN-M1 có 4 chế độ dấu ngắm chuyển đổi qua Công tắc chuyển chế độ; nếu các phân đoạn dấu ngắm không đồng tâm, xạ thủ chuyển chế độ trong chiến đấu sẽ bị lệch điểm chạm ở cự ly 100 m.",
    "solution": "Bổ sung vạch chia đồng tâm tham chiếu trên trạm chuẩn trực (hoặc camera phóng đại) để kiểm tra nhanh 100% độ trùng tâm khi xoay đủ 4 chế độ trong chưa đầy 15 giây/sản phẩm.",
    "risk": "Mắt người đánh giá lệch tâm nhỏ dễ mệt và khác nhau giữa các nhân viên KCS.",
    "fallback": "Gắn camera phóng đại hiển thị tâm lưới điện tử lên màn hình để đọc độ lệch trực tiếp bằng vạch chia số.",
    "refEstimate": {
      "costK": 650,
      "freq": 55,
      "mins": 5,
      "hourRateK": 120,
      "defectBefore": 5,
      "defectAfter": 0.6,
      "scores": {
        "novelty": 9,
        "feasibility": 9,
        "efficiency": 9,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i37",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Chốt cữ bậc kiểm soát chuỗi dung sai tiêu cự trục đứng Y (p07/p13 → p03/p04 → p02) triệt tiêu thị sai (< 2′)",
    "domain": "Quang học & Chuẩn trực",
    "partIds": [
      "p13",
      "p02",
      "p07",
      "p03",
      "p04"
    ],
    "problem": "Theo cấu trúc quang dọc trục đứng Y thực tế (Mạch LED p07 đổ keo epoxy hướng lên → Thấu kính sàn nằm ngang p03 & Gioăng p04 → Gương cầu p02 ở mặt trên → Lăng kính p01 45°), sai lệch chiều cao đổ keo p07/p13 hoặc độ nén không đồng phẳng của p03/p04 khiến chỉnh tiêu cự dò tay mất nhiều thời gian và dễ để sót thị sai vượt ngưỡng < 2 phút góc.",
    "solution": "Chế tạo bộ chốt cữ bậc trục đứng Y (Step-Pin Vertical Focus Gauge) kiểm soát đồng thời chiều cao mặt phát keo epoxy p07/p13, độ đồng phẳng thấu kính sàn p03–p04 và bộ đệm căn quang học phân màu (0,05 / 0,10 / 0,15 / 0,20 mm) đưa cụm phát về đúng tiêu điểm Gương cầu mặt trên (p02).",
    "risk": "Dung sai bán kính cong giữa các lô Gương cầu khác nhau có thể làm dịch tiêu điểm danh định.",
    "fallback": "Đo xác định tiêu cự trung bình của từng lô Gương cầu đầu vào rồi chọn sẵn mã độ dày đệm căn tương ứng cho cả lô.",
    "refEstimate": {
      "costK": 750,
      "freq": 50,
      "mins": 8,
      "hourRateK": 120,
      "defectBefore": 6,
      "defectAfter": 1,
      "scores": {
        "novelty": 8,
        "feasibility": 9,
        "efficiency": 9,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i38",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Chuẩn hóa bước đặt tâm cơ khí (Mechanical Zeroing) Cụm 03 trước khi lắp Cụm 01 (bảo toàn ±15 phút góc)",
    "domain": "Quang học & Chuẩn trực",
    "partIds": [
      "p12",
      "p15",
      "p17"
    ],
    "problem": "Nếu Cụm hướng và Cụm tầm đang bị lệch về một phía trước khi lắp cụm quang, sản phẩm hoàn thiện sẽ bị mất đối xứng hành trình hiệu chỉnh, không đạt đủ phạm vi ±15 phút góc về cả hai phía.",
    "solution": "Bắt buộc bước đưa Con trượt hướng và Con trượt tầm 1–2 về chính giữa hành trình bằng dưỡng cơ khí chuẩn và đánh dấu vị trí Vòng răng trước khi gá lắp Cụm 01.",
    "risk": "Thợ có thể quên bước đặt tâm cơ khí khi tăng tốc sản xuất cuối ca.",
    "fallback": "Đưa kiểm tra vị trí tâm cơ khí thành điểm dừng bắt buộc trên phiếu theo dõi công đoạn và kiểm lại ở bước KCS chuẩn trực.",
    "refEstimate": {
      "costK": 150,
      "freq": 60,
      "mins": 5,
      "hourRateK": 120,
      "defectBefore": 5.5,
      "defectAfter": 0.5,
      "scores": {
        "novelty": 7,
        "feasibility": 10,
        "efficiency": 9,
        "scalability": 10,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i39",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Hệ thống hỗ trợ căn chỉnh chuẩn trực bằng camera phóng đại (Digital Collimator) kiểm độ phóng đại 1±0,05x",
    "domain": "Quang học & Chuẩn trực",
    "partIds": [
      "p01",
      "p02"
    ],
    "problem": "Soi mắt trực tiếp qua ống chuẩn trực suốt ca làm việc gây mỏi thị giác nghiêm trọng và khó kiểm tra đồng thời cả thị sai (< 2 phút góc) lẫn độ phóng đại (1±0,05 lần).",
    "solution": "Gắn camera công nghiệp phóng đại sau cụm quang học Cụm 01 ống chuẩn trực chiếu lên màn hình có lưới chia vạch quy chuẩn, kết hợp bảng lưới kẻ ô (Distortion Grid) kiểm nhanh độ phóng đại 1±0,05x và méo biên.",
    "risk": "Chi phí đầu tư ban đầu cao hơn đồ gá cơ khí thông thường và cần cố định chắc chắn tránh rung bàn.",
    "fallback": "Lắp đặt thí điểm 01 trạm cho bàn căn chỉnh chính trước khi nhân rộng, đặt trên đế cao su cách ly rung chấn.",
    "refEstimate": {
      "costK": 3200,
      "freq": 50,
      "mins": 9,
      "hourRateK": 120,
      "defectBefore": 6,
      "defectAfter": 1,
      "scores": {
        "novelty": 9,
        "feasibility": 7,
        "efficiency": 10,
        "scalability": 8,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i40",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bộ đo nhanh tỷ lệ truyền qua & phản xạ tại dải 650±15 nm sàng lọc lớp phủ Gương cầu và Lăng kính",
    "domain": "Quang học & Chuẩn trực",
    "partIds": [
      "p01",
      "p02"
    ],
    "problem": "Lô Gương cầu hoặc Lăng kính có lớp phủ phản xạ lệch khỏi bước sóng 650±15 nm hoặc lắp nhầm chiều mặt phủ sẽ gây đồng thời 2 lỗi nặng: mờ ngoài trời nắng và lộ điểm đỏ phía trước ở 30 m.",
    "solution": "Chế tạo bộ đo nhanh dùng nguồn LED chuẩn 650 nm + đầu thu quang đo đồng thời tỷ lệ phản xạ và truyền qua để phân loại 100% phôi Cụm 01 đầu vào và đánh dấu chiều mặt phủ.",
    "risk": "Cường độ nguồn LED chuẩn trong thiết bị đo có thể giảm nhẹ theo thời gian.",
    "fallback": "Chuẩn hóa phép đo theo tỷ lệ so sánh với mẫu kính chuẩn (Golden Prism/Mirror) đặt sẵn trong hộp thiết bị mỗi đầu ca.",
    "refEstimate": {
      "costK": 1700,
      "freq": 35,
      "mins": 7,
      "hourRateK": 120,
      "defectBefore": 5,
      "defectAfter": 0.6,
      "scores": {
        "novelty": 9,
        "feasibility": 8,
        "efficiency": 9,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i41",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Ống bẫy ánh sáng tối & bảng tra quy đổi trực tiếp góc lệch chuẩn trực sang số nấc < 0,7 phút góc",
    "domain": "Quang học & Chuẩn trực",
    "partIds": [
      "p17"
    ],
    "problem": "Ánh sáng đèn xưởng chiếu ngược vào ống chuẩn trực làm giảm độ tương phản khi chỉnh dấu ngắm; đồng thời thợ phải tính nhẩm quy đổi độ lệch sang số nấc xoay Vòng răng dễ gây nhầm số click.",
    "solution": "Lắp ống bẫy ánh sáng phủ nỉ đen mờ trước bệ chuẩn trực kết hợp bảng tra quy đổi in trực quan theo bước chuẩn < 0,7 phút góc của KBN-M1 (đồng bộ với Máy tính Click trên ứng dụng).",
    "risk": "Nỉ đen bên trong ống bẫy ánh sáng có thể bám bụi sau thời gian dài sử dụng.",
    "fallback": "Thiết kế ống bẫy tháo lắp nhanh bằng khớp gài để thổi bụi vệ sinh hàng tuần.",
    "refEstimate": {
      "costK": 250,
      "freq": 60,
      "mins": 4,
      "hourRateK": 120,
      "defectBefore": 3.5,
      "defectAfter": 0.5,
      "scores": {
        "novelty": 7,
        "feasibility": 10,
        "efficiency": 8,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i42",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Đồ gá kẹp ray Picatinny định vị nhanh & chống cộng hưởng phụ trên bệ chuẩn trực / bàn rung xóc",
    "domain": "Kiểm định & KCS",
    "partIds": [
      "p25"
    ],
    "problem": "Kẹp Cụm nắp đáy lên bệ chuẩn trực bằng tay nhiều lần làm tăng thời gian kiểm định và giảm độ lặp lại; trên bàn thử rung xóc, đồ gá mỏng dễ phát sinh cộng hưởng phụ làm nhiễu kết quả thử nghiệm.",
    "solution": "Thiết kế đồ gá kẹp nhanh ray Picatinny khối nguyên khối có độ cứng vững cao (tần số riêng vượt xa dải thử rung), má tì thép tôi cứng định vị lặp lại trục quang chỉ trong 1 thao tác.",
    "risk": "Đồ gá nguyên khối nặng hơn, cần kiểm tra tải trọng cho phép của bàn rung khi gá nhiều mẫu cùng lúc.",
    "fallback": "Tính toán tối ưu khối lượng bằng khoét gân tăng cứng và xác nhận phổ gia tốc không cộng hưởng bằng cảm biến gia tốc tham chiếu.",
    "refEstimate": {
      "costK": 1800,
      "freq": 60,
      "mins": 8,
      "hourRateK": 120,
      "defectBefore": 5.5,
      "defectAfter": 0.9,
      "scores": {
        "novelty": 8,
        "feasibility": 8,
        "efficiency": 10,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i43",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bảng mục tiêu Box-Test chia vạch trực tiếp theo bước < 0,7 phút góc & phạm vi ±15 phút góc @ 100 m",
    "domain": "Kiểm định & KCS",
    "partIds": [
      "p24",
      "p25"
    ],
    "problem": "Khi thực hiện phép thử Box-Test kiểm tra độ lặp lại của Cụm hướng và Cụm tầm ở cự ly hiệu quả 100 m (hoặc quy đổi tương đương), phải đo thước và tính nhẩm thủ công từng bước rất dễ nhầm.",
    "solution": "Thiết kế in sẵn bảng mục tiêu chia lưới trực tiếp theo bội số bước < 0,7 phút góc (~20,4 mm @ 100 m) và khung giới hạn ±15 phút góc, giúp KCS đọc ngay đạt/lỗi bằng mắt thường.",
    "risk": "Nếu khoảng cách đặt bảng mục tiêu thực tế bị sai lệch so với cự ly thiết kế sẽ làm sai tỷ lệ vạch chia.",
    "fallback": "In sẵn 2 phiên bản tỷ lệ chuẩn (50 m và 100 m) và đánh dấu cố định vị trí đặt chân bảng mục tiêu tại bãi/phòng thử.",
    "refEstimate": {
      "costK": 300,
      "freq": 45,
      "mins": 7,
      "hourRateK": 120,
      "defectBefore": 4.5,
      "defectAfter": 0.6,
      "scores": {
        "novelty": 8,
        "feasibility": 10,
        "efficiency": 9,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i44",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Bảng kiểm 17 chỉ tiêu kỹ chiến thuật KBN-M1 (Pre-Firing Audit) & cân kiểm khối lượng (< 0,35 / < 0,4 kg)",
    "domain": "Kiểm định & KCS",
    "partIds": [
      "p09"
    ],
    "problem": "Nếu thiếu bước kiểm soát tổng hợp đủ 17 chỉ tiêu kỹ chiến thuật trước khi chuyển lô đi bắn thử nghiệm trên AK, STV-380, STV-215, STV-022, các lỗi cơ bản (khối lượng, 4 chế độ, 9 mức sáng, 30 m) dễ bị sót gây tốn đạn và thời gian trường bắn.",
    "solution": "Chuẩn hóa phiếu kiểm tổng hợp 17 chỉ tiêu KBN-M1 kèm cân điện tử kiểm khối lượng (< 0,35 kg không pin; < 0,4 kg có pin, sai số 5%) ngay trước khi xuất lô sang thử bắn.",
    "risk": "Tăng nhẹ thời gian kiểm cuối nếu thực hiện rời rạc từng bước.",
    "fallback": "Sắp xếp thứ tự 17 hạng mục theo luồng thao tác tự nhiên (ngoại quan → cân → điện → quang → cơ khí) giúp hoàn tất trong < 3 phút/chiếc.",
    "refEstimate": {
      "costK": 250,
      "freq": 55,
      "mins": 6,
      "hourRateK": 120,
      "defectBefore": 5,
      "defectAfter": 0.5,
      "scores": {
        "novelty": 7,
        "feasibility": 10,
        "efficiency": 9,
        "scalability": 10,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i45",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Khung gá thử chu kỳ nhiệt ẩm (-20..50°C / 100% RH) & kiểm chứng IPX7 đồng thời 10 sản phẩm",
    "domain": "Kiểm định & KCS",
    "partIds": [
      "p25"
    ],
    "problem": "Thử nghiệm môi trường làm việc (-20 đến 50°C, độ ẩm 100% RH) và ngâm nước IPX7 từng chiếc lẻ rất tốn thời gian chu kỳ tủ môi trường và khó đảm bảo điều kiện đồng nhất cho cả lô.",
    "solution": "Chế tạo khung gá inox chuẩn ray Picatinny giữ cố định đồng thời 10 kính KBN-M1 (không cản trở luồng khí đối lưu và dễ chuyển thẳng từ tủ nhiệt sang bể thử IPX7), kèm biểu mẫu ghi nhật ký tự động.",
    "risk": "Khung gá kim loại dày giữ nhiệt lâu có thể làm chậm tốc độ ổn định nhiệt ở các vị trí giữa khung.",
    "fallback": "Thiết kế khung dạng thanh thoáng tối giản tiết diện và đặt đầu dò nhiệt độ tham chiếu ngay tại vị trí trung tâm khung.",
    "refEstimate": {
      "costK": 2200,
      "freq": 25,
      "mins": 18,
      "hourRateK": 120,
      "defectBefore": 5,
      "defectAfter": 0.8,
      "scores": {
        "novelty": 8,
        "feasibility": 9,
        "efficiency": 9,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i46",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Trạm quạt đối lưu cân bằng nhiệt 10 phút & mẫu rò chuẩn chống báo rò giả trên máy thử kín khí",
    "domain": "Kiểm định & KCS",
    "partIds": [
      "p24",
      "p25"
    ],
    "problem": "Sản phẩm vừa qua sấy keo hoặc cầm tay lâu còn ấm hơn không khí phòng sẽ co thể tích khí bên trong khi đo kín khí khô, gây báo rò giả (false reject) làm tắc dây chuyền KCS.",
    "solution": "Bố trí trạm quạt đối lưu cân bằng nhiệt 10 phút trước máy thử kín kết hợp bộ mẫu rò chuẩn (Calibrated Leak Master) kiểm chứng độ nhạy máy đầu mỗi ca.",
    "risk": "Quạt đối lưu đặt ở khu vực nhiều bụi có thể thổi bụi bám lên mặt kính ngắm.",
    "fallback": "Lắp lưới lọc bụi mịn ở cửa hút quạt và đậy nắp bảo vệ mặt quang trong suốt 10 phút cân bằng nhiệt.",
    "refEstimate": {
      "costK": 1400,
      "freq": 45,
      "mins": 7,
      "hourRateK": 120,
      "defectBefore": 5.5,
      "defectAfter": 0.5,
      "scores": {
        "novelty": 8,
        "feasibility": 9,
        "efficiency": 8,
        "scalability": 8,
        "safety": 9
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i47",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Hộp mẫu chuẩn Đạt / Lỗi (Golden & Red-Rabbit Sample Kit) & đối chiếu chéo bệ chuẩn trực đầu tuần",
    "domain": "Kiểm định & KCS",
    "partIds": [
      "p09"
    ],
    "problem": "Đánh giá chất lượng điểm sáng, mức độ bóng đôi, độ đồng tâm 4 chế độ và kết quả giữa các bệ chuẩn trực dễ sai lệch giữa 2 ca KCS nếu thiếu mẫu chuẩn vật lý để đối chiếu chung.",
    "solution": "Lưu giữ 01 hộp mẫu chuẩn KBN-M1 gồm 01 mẫu chuẩn Đạt (Golden Sample) và bộ mẫu Lỗi điển hình (Red-Rabbit: mờ nhẹ, lệch thị sai > 2', lộ đỏ 30 m) để thực hiện đối chiếu chéo đầu tuần (Gage R&R).",
    "risk": "Mẫu chuẩn vật lý có thể bị trôi chuẩn nếu bị đánh rơi hoặc để cạn pin chảy nước bên trong.",
    "fallback": "Tháo pin AA khi lưu kho hộp mẫu, cất hộp xốp chống sốc có niêm phong và kiểm định lại mẫu chuẩn mỗi 6 tháng.",
    "refEstimate": {
      "costK": 400,
      "freq": 35,
      "mins": 8,
      "hourRateK": 120,
      "defectBefore": 5,
      "defectAfter": 0.7,
      "scores": {
        "novelty": 8,
        "feasibility": 10,
        "efficiency": 9,
        "scalability": 9,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i48",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Hệ thống truy xuất nguồn gốc theo mã seri thân kính (như VVK-2302) & phân tích Pareto lỗi theo 4 cụm",
    "domain": "Kiểm định & KCS",
    "partIds": [
      "p01",
      "p17"
    ],
    "problem": "Khi phát sinh lỗi lặp lại trên lô (ví dụ rơ Vòng răng Cụm 03 hay mờ Lăng kính Cụm 01), việc ghi chép giấy rời rạc khiến mất nhiều giờ khoanh vùng lô linh kiện và khó chứng minh hiệu quả cải tiến trước Hội đồng.",
    "solution": "Gắn mã seri khắc trên thân KBN-M1 (ví dụ VVK-2302) vào phiếu lô QR/nhật ký số theo đúng 4 cụm (01–04), tự động tổng hợp biểu đồ Pareto lỗi và chi phí sửa lại (Rework Cost) theo từng công đoạn.",
    "risk": "Nếu thao tác nhập mã seri phức tạp, công nhân sẽ ngại ghi nhận đủ dữ liệu.",
    "fallback": "Dùng đầu quét mã vạch/QR đơn giản hoặc mẫu chọn nhanh ngay trên máy tính bảng/điện thoại offline tại trạm KCS cuối.",
    "refEstimate": {
      "costK": 200,
      "freq": 50,
      "mins": 10,
      "hourRateK": 120,
      "defectBefore": 6,
      "defectAfter": 1.5,
      "scores": {
        "novelty": 8,
        "feasibility": 10,
        "efficiency": 9,
        "scalability": 10,
        "safety": 10
      }
    },
    "needsGlueVerify": false
  },
  {
    "id": "i49",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Dưỡng kiểm đồng tâm Bệ ngoài (p11) – Bệ kính vạch (p13) & bộ kiểm lực mỏi Lò xo tầm (p14) mô phỏng xung giật",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p11",
      "p13",
      "p14"
    ],
    "problem": "Ba chi tiết lõi của Cụm 03 là Bệ ngoài (p11), Bệ kính vạch (p13) và Lò xo tầm (p14) chưa có dưỡng sàng lọc đồng tâm và lực hồi vị đầu vào, dễ gây sượng chỉnh hoặc trôi điểm ngắm sau thử xung giật 500 g.",
    "solution": "Chế tạo dưỡng trục chuẩn Go/No-Go kiểm độ đồng tâm p11–p13 và cân đo lực nén chuẩn hóa Lò xo tầm (p14) ở hành trình biên ±15 MOA trước khi lắp tổ hợp Cụm 03.",
    "risk": "Dưỡng trục thép có thể mòn nhẹ nếu không tôi cứng bề mặt.",
    "fallback": "Tôi cứng dưỡng chuẩn và kiểm định lại bằng panme định kỳ hàng tháng.",
    "refEstimate": null,
    "needsGlueVerify": false
  },
  {
    "id": "i50",
    "tier": 2,
    "pathTag": "Quy trình & Đồ gá",
    "title": "Dưỡng căn đồng tâm & đồ gá thử kín IPX7 / độ bền nhấn màng cao su cho Bệ nút bấm (p30) – Mạch nút bấm (p08)",
    "domain": "Cơ khí & Làm kín",
    "partIds": [
      "p30",
      "p08",
      "p24"
    ],
    "problem": "Cụm Bệ nút bấm (p30) bên hông trái thường xuyên chịu thao tác tay và tiếp xúc trực tiếp môi trường ẩm/mưa; nếu lắp lệch tâm với Mạch nút bấm (p08) sẽ gây kẹt phím hoặc rò ẩm IPX7.",
    "solution": "Chế tạo dưỡng định vị đồng tâm khi lắp bo p08 vào hốc Thân chính (p24) và bộ ép kiểm kín cục bộ vùng Bệ nút bấm (p30) kết hợp kiểm tra phản hồi lực nhấn 9 mức sáng.",
    "risk": "Lực ép thử quá mạnh có thể làm biến dạng màng cao su p30.",
    "fallback": "Giới hạn áp suất thử cục bộ đúng tương đương cột nước IPX7 (1 m / 30 phút).",
    "refEstimate": null,
    "needsGlueVerify": false
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
