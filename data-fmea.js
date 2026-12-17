/**
 * KBN-M1 Normalized FMEA (44 trees) & Science Library (19 SVGs) — Option A Upgraded
 * Phủ 100% 30/30 chi tiết Z181 (p01..p30), bổ sung ÔNĐ-1M, p30, p11–p14 và 5 bo mạch rời.
 */
(function (global) {
  'use strict';
  global.KBN_FMEA_DATA = {
  "fmea": [
    {
      "id": "k1",
      "title": "Dấu ngắm (4 kiểu) bị nhòe, kéo đuôi hoặc mờ bất thường ở 9 mức sáng",
      "domain": "Quang học & Chuẩn trực",
      "symptom": "Quan sát qua Cụm 01 thấy một hoặc cả 4 kiểu dấu ngắm (chấm tròn, chữ thập, vòng tròn đứt đoạn, kết hợp) bị nhòe, kéo tia hoặc sáng yếu bất thường trên dải 9 mức sáng.",
      "s": 8,
      "o": 6,
      "d": 4,
      "rootCause": "Bề mặt Gương cầu / Lăng kính / Thấu kính bám bụi hoặc dầu tay; vị trí Mạch LED (650±15 nm) và Bệ kính vạch lệch tiêu cự; hoặc nguồn pin AA 1,2–1,5 VDC sụt áp qua Mạch cực dương.",
      "prevent": "Soi sạch Gương cầu, Lăng kính, Thấu kính dưới đèn chiếu nghiêng trước khi ép Gioăng ép & Tấm ép; kiểm tra tiêu cự Bệ kính vạch và đo áp pin AA đạt 1,2–1,5 VDC trước đóng Nắp trên.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra nguồn AA 1,5V & Mạch điều khiển: Thay pin AA mới (1,45–1,5 VDC), kiểm tra dòng ≤ 30 mA qua cả 9 mức sáng, dấu ngắm có hết mờ/nhòe không?",
          "noResult": "Lỗi tại Cụm 02: Kiểm tra tiếp xúc Mạch cực dương, lò xo Nắp pin trong Ống lót pin và mạch ổn dòng của Mạch điều khiển.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra độ sạch Cụm 01: Soi nghiêng mặt Gương cầu, Lăng kính và Thấu kính có thấy vết mờ dầu, bụi sợi hoặc keo lem quanh Gioăng ép không?",
          "yesResult": "Lỗi nhiễm bẩn Cụm 01: Vệ sinh bằng cồn IPA quang học 1 chiều, thay Gioăng ép nếu dính dầu rồi lắp lại theo đúng lực Tấm ép.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra tiêu cự Mạch LED & Bệ kính vạch: Thử dịch vi chỉnh cụm phát/Bệ kính vạch trên bệ chuẩn trực, dấu ngắm có sắc nét trở lại không?",
          "yesResult": "Lỗi sai tiêu cự lắp ráp: Căn chỉnh lại vị trí Mạch LED / Bệ kính vạch bằng cữ chuẩn và kiểm tra lại cả 4 kiểu dấu ngắm.",
          "noResult": "Khuyết tật phôi quang học: Kiểm tra nứt vi mô hoặc lỗi lớp phủ phản xạ trên Gương cầu / Lăng kính để thay thế."
        }
      ],
      "partIds": [
        "p01",
        "p02",
        "p07",
        "p13",
        "p06"
      ],
      "mechKey": "kbn_boost_650nm",
      "needsGlueVerify": false
    },
    {
      "id": "k2",
      "title": "Sai lệch thị sai (Parallax) vượt ngưỡng 2 phút góc trên ống chuẩn trực",
      "domain": "Quang học & Chuẩn trực",
      "symptom": "Khi dịch chuyển mắt trong vùng cự ly đặt mắt trước kính ngắm, dấu ngắm trượt lệch so với mục tiêu chuẩn vượt giới hạn cho phép (< 2 phút góc).",
      "s": 9,
      "o": 5,
      "d": 5,
      "rootCause": "Lệch chuỗi dung sai tiêu cự theo trục đứng Y (chiều cao đổ keo epoxy Mạch LED p07 / Bệ kính vạch p13 → độ đồng phẳng Thấu kính sàn p03 & Gioăng p04 → Gương cầu mặt trên p02); hoặc lệch góc ngang (yaw) / biến dạng quang học do siết không cân bằng 2 vít cạnh trái Tấm ép (p05) hoặc 6 vít Nắp trên (p27).",
      "prevent": "Dùng chốt cữ bậc kiểm soát chuỗi tiêu cự trục đứng Y (p07/p13 → p03/p04 → p02) trước khi cố định; siết cân bằng 2 vít cạnh trái Tấm ép (p05) và siết chéo 6 vít Nắp trên (p27) từ cặp giữa ra 4 góc đúng mô-men.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra gá kẹp & bệ chuẩn trực: Tháo lắp lại Cụm nắp đáy lên bệ chuẩn trực ray Picatinny, giá trị thị sai có còn vượt 2 phút góc không?",
          "noResult": "Lỗi do gá kẹp thử nghiệm: Rà soát độ rơ kẹp ray Picatinny và hiệu chuẩn lại ống chuẩn trực.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra lực ép cạnh p05 & nắp trên p27: Nới đều 2 vít cạnh trái Tấm ép (p05) hoặc 6 vít Nắp trên (p27) (kết hợp soi phân cực Lăng kính p01), độ lệch thị sai có thay đổi rõ rệt không?",
          "yesResult": "Lệch yaw hoặc biến dạng quang do ép lệch lực: Kiểm tra độ phẳng bệ tựa trong Thân chính, thay Gioăng ép (p04) đạt chuẩn, siết cân bằng 2 vít cạnh Tấm ép (p05) và siết chéo 6 vít Nắp trên (p27) từ cặp giữa ra 4 góc đúng mô-men.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra chuỗi tiêu cự trục đứng Y (p07/p13 → p03/p04 → p02): Kiểm tra độ đồng phẳng Thấu kính sàn p03/p04 và chêm căn vi lượng chiều cao dọc trục Y, thị sai có giảm xuống dưới 2 phút góc không?",
          "yesResult": "Lệch chuỗi tiêu cự trục đứng Y: Hiệu chỉnh lại chiều cao đổ keo/định vị Bệ kính vạch (p13) – Mạch LED (p07) và độ phẳng sàn Thấu kính (p03) theo chốt cữ bậc chuẩn.",
          "noResult": "Sai dung sai bán kính cong Gương cầu hoặc góc Lăng kính: Tách lô quang học đầu vào để kiểm tra thay thế."
        }
      ],
      "partIds": [
        "p02",
        "p01",
        "p03",
        "p13",
        "p04",
        "p05",
        "p07",
        "p27"
      ],
      "mechKey": "kbn_optics_30m",
      "needsGlueVerify": false
    },
    {
      "id": "k3",
      "title": "Trôi điểm ngắm hoặc lệch Bệ kính vạch sau thử rung xóc trên AK, STV-380, STV-215, STV-022",
      "domain": "Cơ khí & Làm kín",
      "symptom": "Sau thử rung xóc cơ học hoặc bắn thử nghiệm thực tế, điểm ngắm dịch chuyển khỏi tâm ban đầu vượt sai số cho phép trên cự ly hiệu quả 100 m.",
      "s": 9,
      "o": 5,
      "d": 6,
      "rootCause": "Độ rơ giữa Con trượt hướng, Con trượt tầm 1–2 và Bệ ngoài; lực hồi vị của Lò xo tầm / Lò xo tầm hướng yếu; biến dạng Tấm ép chữ L; hoặc Cụm nắp đáy chưa khóa chặt trên ray Picatinny.",
      "prevent": "Kiểm tra lực đàn hồi Lò xo tầm / Lò xo tầm hướng 100% trước lắp Cụm 03; rà khít Con trượt tầm 1–2 trong Bệ ngoài; đánh dấu mực chứng kiến vít Cụm nắp đáy.",
      "steps": [
        {
          "q": "Bước 1 — Loại trừ lỗi gá Cụm nắp đáy: Kiểm tra dấu mực chứng kiến và độ chặt núm kẹp ray Picatinny của Cụm nắp đáy, có bị lỏng hoặc trượt chốt không?",
          "yesResult": "Lỗi lắp đặt Cụm nắp đáy: Tẩy dầu IPA bề mặt tiếp xúc, siết đúng mô-men và kiểm tra dung sai rãnh ray Picatinny.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra độ rơ Cụm 03 (Hướng & Tầm): Xoay thử Vòng răng 5 nấc thuận rồi 5 nấc ngược (Box-Test theo bước < 0,7 phút góc), điểm ngắm có hồi về đúng vị trí ban đầu không?",
          "noResult": "Lỗi độ rơ cơ cấu Cụm 03: Tháo kiểm tra Lò xo tầm, Lò xo tầm hướng, độ mòn Trục tầm hướng và độ rơ giữa Con trượt tầm 1 – Con trượt tầm 2.",
          "yesNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra cố định Bệ kính vạch & Cụm 01: Lắc/gõ kiểm tra nhẹ thân kính dưới ống chuẩn trực, điểm ngắm có bị nhảy bước đột ngột không?",
          "yesResult": "Lỏng liên kết Bệ kính vạch hoặc Tấm ép chữ L / Tấm ép Cụm 01: Kiểm tra lại mối ghép cố định Bệ kính vạch và lực ép của Tấm ép chữ L.",
          "noResult": "Kiểm tra lại màng keo dán Lăng kính xem có hiện tượng tách lớp cục bộ trong hốc Thân chính."
        }
      ],
      "partIds": [
        "p13",
        "p25",
        "p12",
        "p15",
        "p23"
      ],
      "mechKey": "kbn_mech_sliders",
      "needsGlueVerify": false
    },
    {
      "id": "k4",
      "title": "Đọng sương nội bộ trong khoang Cụm 01 hoặc lọt ẩm sau thử IPX7 / 100% RH",
      "domain": "Cơ khí & Làm kín",
      "symptom": "Xuất hiện hơi sương mờ bên trong mặt Lăng kính / Gương cầu khi chuyển nhanh từ nhiệt cao về -20°C hoặc sau bài thử chống nước IPX7 và độ ẩm 100% RH.",
      "s": 8,
      "o": 4,
      "d": 6,
      "rootCause": "Độ ẩm không khí trong khoang Thân chính trước khi đóng Nắp trên (p27) vượt ngưỡng; hở làm kín tại 2 lỗ vít cạnh trái Tấm ép (p05), rãnh keo đen viền khoang đáy (p24–p25), hoặc Gioăng tại Nắp pin (p28), Nắp chuyển mạch (p29), Trục tầm hướng (p18), Gioăng ép (p04) bị xoắn, xước.",
      "prevent": "Đóng kín Nắp trên (p27) theo trình tự siết chéo 6 vít trong môi trường độ ẩm thấp; bôi keo chống thấm ren 2 vít cạnh Tấm ép (p05), kiểm tra kín liên tục rãnh keo đen khoang đáy (p24–p25) và thử kín khí khô vi sai trước khi nhúng nước IPX7.",
      "steps": [
        {
          "q": "Bước 1 — Phân biệt đọng ẩm sẵn hay lọt nước ngoài: Đưa kính vào buồng lạnh -20°C không nhúng nước, mặt trong Lăng kính đã xuất hiện sương mờ chưa?",
          "yesResult": "Ẩm bị nhốt sẵn bên trong khoang Thân chính: Sấy tách ẩm linh kiện và đóng Nắp trên trong môi trường khô kiểm soát điểm sương.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Xác định vị trí rò IPX7 trên vỏ Cụm 04 & vít cạnh: Thử áp suất dương khô nhẹ (hoặc kín khí vi sai), áp suất có sụt tại viền Nắp trên (p27), 2 lỗ vít cạnh trái Tấm ép (p05), rãnh keo khoang đáy (p24–p25), Nắp pin hay Nắp chuyển mạch không?",
          "yesResult": "Hở làm kín vỏ/vít xuyên thân: Kiểm tra độ phẳng & siết chéo 6 vít Nắp trên (p27) từ cặp giữa ra 4 góc, bôi chống thấm ren 2 vít cạnh p05, xử lý lại rãnh keo đen viền khoang đáy p24–p25 và thay Gioăng Nắp pin / Nắp chuyển mạch.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra kín Trục tầm hướng & Gioăng ép: Soi kiểm tra Gioăng trục Cụm 03 và Gioăng ép Cụm 01, có vết xước, xoắn hoặc thiếu mỡ silicon không?",
          "yesResult": "Rò ẩm qua Cụm 03 / Cụm 01: Dùng nón trượt Delrin lắp lại Gioăng mới và bôi màng mỡ silicon mỏng đồng đều.",
          "noResult": "Kiểm tra lỗ rỗ vi mô trên phôi đúc/gia công Thân chính và mặt lắp Cụm nắp đáy."
        }
      ],
      "partIds": [
        "p01",
        "p04",
        "p21",
        "p27",
        "p28",
        "p05",
        "p25"
      ],
      "mechKey": "kbn_optics_30m",
      "needsGlueVerify": false
    },
    {
      "id": "k5",
      "title": "Dấu ngắm chập chờn hoặc tắt tức thời khi bắn giật do pin AA 1,5V trong Ống lót pin",
      "domain": "Điện tử & Nguồn LED",
      "symptom": "Khi bắn loạt trên AK, STV-380, STV-215, STV-022 hoặc thử xung giật dọc trục, dấu ngắm nháy tắt tức thời rồi mới sáng lại.",
      "s": 9,
      "o": 5,
      "d": 6,
      "rootCause": "Pin AA 1,5V đặt nằm ngang dọc phương giật trong Ống lót pin nên chịu gia tốc quán tính lớn làm tách tức thời khỏi Mạch cực dương hoặc lò xo Nắp pin (Battery Bounce); hoặc mối hàn Mạch điều khiển bị nứt ngầm.",
      "prevent": "Đo kiểm lực nén lò xo Nắp pin theo chuẩn; kiểm tra độ đồng tâm Ống lót pin và độ phẳng tiếp điểm Mạch cực dương; thử gõ xung lực dọc trục 100% trước xuất xưởng.",
      "steps": [
        {
          "q": "Bước 1 — Thử gõ xung lực dọc trục ống pin: Dùng búa nhựa mềm gõ nhẹ dọc phương nòng vào Thân chính khi đang bật mức sáng 6, dấu ngắm có bị tắt chớp không?",
          "noResult": "Không phải lỗi ngắt cơ học dọc trục: Chuyển kiểm tra nhiệt độ mạch và độ ổn định Mạch điều khiển theo thời gian.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Cô lập cụm Ống lót pin – Nắp pin – Mạch cực dương: Chêm tăng lực ép nhẹ hoặc thay thử Nắp pin mẫu chuẩn (lò xo chuẩn), hiện tượng chớp tắt có hết hẳn không?",
          "yesResult": "Lỗi tách tiếp điểm pin AA (Battery Bounce): Thay lò xo Nắp pin đúng độ cứng, vệ sinh tiếp điểm Mạch cực dương và kiểm tra chiều dài Ống lót pin.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra mối hàn Cụm 02: Lắc nhẹ cụm dây nối giữa Mạch cực dương, Mạch điều khiển, Công tắc chuyển chế độ và Mạch LED dưới nguồn cấp ngoài 1,5 VDC, có mất sáng không?",
          "yesResult": "Nứt ngầm mối hàn hoặc lỏng tiếp điểm Công tắc chuyển chế độ: Hàn lại chuẩn nhiệt, cố định gốc dây bằng RTV trung tính và kiểm tra tiếp điểm chuyển mạch.",
          "noResult": "Kiểm tra tụ lọc bù xung tức thời trên Mạch điều khiển."
        }
      ],
      "partIds": [
        "p26",
        "p10",
        "p28",
        "p06"
      ],
      "mechKey": "kbn_boost_650nm",
      "needsGlueVerify": false
    },
    {
      "id": "k6",
      "title": "Lỏng Cụm nắp đáy kẹp ray Picatinny hoặc lệch vuông góc trên AK, STV-380, STV-215, STV-022",
      "domain": "Kiểm định & KCS",
      "symptom": "Khi gá KBN-M1 lên ray Picatinny tiêu chuẩn của bệ thử hoặc súng STV380, STV215, AK, thân kính vẫn còn độ rơ ngang/dọc hoặc trục quang bị nghiêng so với mặt ray.",
      "s": 8,
      "o": 4,
      "d": 4,
      "rootCause": "Dung sai rãnh kẹp của Cụm nắp đáy vượt chuẩn ray Picatinny; mặt đáy Thân chính và Cụm nắp đáy không phẳng hoặc vít liên kết chưa khóa ren; núm vặn kẹp ray bị cấn ba-via.",
      "prevent": "Kiểm tra 100% Cụm nắp đáy bằng dưỡng Go/No-Go ray Picatinny; rà phẳng mặt đáy trên bàn máp chuẩn và siết vít liên kết bằng tô-vít lực có đánh dấu mực chứng kiến.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra bằng dưỡng ray Picatinny chuẩn: Thử gá Cụm nắp đáy lên thanh ray mẫu chuẩn, dưỡng No-Go có lọt hoặc thân kính có lắc khi đã vặn chặt núm kẹp không?",
          "yesResult": "Sai dung sai gia công Cụm nắp đáy: Tách lô Cụm nắp đáy kiểm tra biên dạng má kẹp, chốt chặn giật và ren trục kẹp.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra liên kết Cụm nắp đáy với Thân chính: Các vít bắt Cụm nắp đáy vào Thân chính có dấu hiệu lỏng hoặc mặt tiếp giáp bị cấn ba-via/lệch không?",
          "yesResult": "Lỗi lắp ráp Cụm 04: Tháo vệ sinh ba-via, tẩy dầu IPA lỗ ren, bôi keo khóa ren định lượng và siết đúng mô-men.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra độ song song trục quang với mặt đáy: Đặt lên bàn chuẩn trực, sai lệch nghiêng của dấu ngắm có vượt giới hạn không?",
          "yesResult": "Lệch góc lắp Cụm 01 / Bệ kính vạch so với mặt đáy Cụm nắp đáy: Đưa về công đoạn căn chỉnh quang học xử lý lại.",
          "noResult": "Đạt chuẩn cơ khí kẹp ray — ghi nhận kiểm tra lại thanh ray trên súng thử nghiệm."
        }
      ],
      "partIds": [
        "p25",
        "p24"
      ],
      "mechKey": "kbn_ipx7_housing",
      "needsGlueVerify": false
    },
    {
      "id": "k7",
      "title": "Bọt khí hoặc tách lớp (Delamination) trên mặt dán lăng kính sau đóng rắn / sốc nhiệt",
      "domain": "Lắp Lăng Kính",
      "symptom": "Soi nghiêng mặt dán lăng kính thấy bọt khí lấm tấm, vết loang tách lớp hoặc lăng kính bong nhẹ khỏi bệ đỡ sau thử sốc nhiệt.",
      "s": 9,
      "o": 6,
      "d": 5,
      "rootCause": "Khuấy trộn keo 2 thành phần quá mạnh tạo bọt khí, bề mặt thủy tinh/hốc nhôm còn màng ẩm hoặc dầu tay, hoặc lớp keo quá mỏng không bù được giãn nở nhiệt.",
      "prevent": "Khử bọt keo bằng hút chân không nhẹ, sấy tách ẩm phôi trước dán và duy trì khe hở đệm keo đồng đều 0.1–0.2mm.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra thời điểm xuất hiện: Bọt khí đã thấy ngay sau khi ép lăng kính (keo còn ướt) hay chỉ xuất hiện sau khi sấy nhiệt/thử sốc nhiệt?",
          "yesResult": "Bọt khí sinh ra trong quá trình trộn/tra keo hoặc đặt lăng kính ép thẳng góc làm kẹt khí. Xử lý: Khử bọt keo trước khi tra và đặt lăng kính nghiêng 15° rồi hạ từ từ để đẩy khí ra ngoài.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra bám dính bề mặt: Vết tách lớp nằm sát bề mặt nhôm thân vỏ hay sát mặt thủy tinh lăng kính?",
          "yesResult": "Bề mặt hốc nhôm còn dầu gia công/lớp mạ trơn hoặc độ ẩm cao. Xử lý: Vệ sinh hốc bằng cồn IPA sạch, sấy khô phôi và dùng primer tăng bám dính theo quy trình.",
          "noResult": "Ứng suất nhiệt quá lớn do lớp keo quá mỏng hoặc keo quá cứng. Xử lý: Bổ sung đệm định chiều dày lớp keo (bond-line spacer) 0.15mm để hấp thụ giãn nở nhiệt."
        }
      ],
      "partIds": [
        "p01"
      ],
      "mechKey": "prism_stress_uv",
      "needsGlueVerify": true
    },
    {
      "id": "k8",
      "title": "Hiện tượng bóng đôi (Ghosting) hoặc ảnh bị nghiêng/xoay sau khi lắp lăng kính",
      "domain": "Lắp Lăng Kính",
      "symptom": "Nhìn qua hệ quang thấy ảnh mục tiêu hoặc chấm sáng bị nhân đôi mờ bên cạnh, hoặc đường chân trời bị xoay nghiêng so với thân vỏ.",
      "s": 9,
      "o": 5,
      "d": 5,
      "rootCause": "Lăng kính đặt lệch góc xoay (roll/tilt) trong hốc thân vỏ, bề mặt phản xạ nội bộ bị chạm keo làm mất phản xạ toàn phần, hoặc cạnh bên lăng kính chưa sơn đen chống phản xạ tạp.",
      "prevent": "Đặt lăng kính trên dưỡng định vị 3 điểm chuẩn, kiểm soát tuyệt đối keo không chạm mặt phản xạ toàn phần và sơn đen cạnh bên đúng vùng quy định.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra vị trí keo trên các mặt lăng kính: Soi nghiêng có thấy keo tràn sang vùng mặt phản xạ toàn phần (TIR) không?",
          "yesResult": "Keo chạm vào mặt phản xạ toàn phần làm phá vỡ góc tới hạn gây mất sáng cục bộ và bóng ma. Xử lý: Kiểm soát lượng keo bằng bơm định lượng vi lượng và dưỡng che mép.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra góc xoay & độ phẳng bệ tựa: Đặt thân vỏ lên mặt chuẩn, ảnh mục tiêu chữ thập có bị xoay nghiêng góc không?",
          "yesResult": "Hốc lắp lăng kính có ba-via hoặc đặt lệch cữ định vị. Xử lý: Kiểm tra độ phẳng gờ tựa bằng dưỡng chuẩn và dùng gá định vị 3 điểm khi đính keo UV.",
          "noResult": "Kiểm tra lớp sơn đen chống phản xạ ở các cạnh bên không thông quang của lăng kính để triệt tiêu ánh sáng tạp."
        }
      ],
      "partIds": [
        "p01"
      ],
      "mechKey": "kbn_ond1m_notch",
      "needsGlueVerify": true
    },
    {
      "id": "k9",
      "title": "Sứt mẻ cạnh vát (Edge Chipping) hoặc nứt vi mô lăng kính sau lắp ráp / rung xóc",
      "domain": "Lắp Lăng Kính",
      "symptom": "Xuất hiện vết mẻ nhỏ ở mép cạnh vát lăng kính hoặc vết nứt chân chim sau khi siết kẹp giữ hoặc sau bài thử rung xóc cơ học.",
      "s": 10,
      "o": 4,
      "d": 6,
      "rootCause": "Lăng kính tiếp xúc trực tiếp kim loại-thủy tinh không có lớp đệm keo đàn hồi, lực kẹp giữ quá lớn gây ứng suất tập trung, hoặc thao tác gắp bằng nhíp kim loại cấn cạnh.",
      "prevent": "Cấm tuyệt đối nhíp kim loại (dùng bút hút chân không đầu silicon), luôn giữ khe hở đệm keo đàn hồi quanh chu vi và dùng kẹp lực lò xo khống chế.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra vị trí vết mẻ: Vết mẻ nằm ở đúng điểm tì của ngàm kẹp/vít hãm hay ở góc tiếp xúc với thành hốc nhôm?",
          "yesResult": "Ứng suất tiếp xúc điểm quá cao giữa kim loại và thủy tinh. Xử lý: Chèn đệm đàn hồi (nhựa PTFE/Delrin hoặc lớp keo đệm chuẩn) và giảm lực siết ngàm giữ về mức giới hạn.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra quy trình vận chuyển & gắp đặt: Lăng kính có được bảo quản trong khay ngăn riêng và gắp bằng đầu hút silicon không?",
          "noResult": "Sứt mẻ phát sinh từ va chạm phôi trong khay chứa hoặc cấn nhíp khi lấy phôi. Xử lý: Chuyển sang khay xốp ESD chia ngăn riêng từng lăng kính và dùng đầu hút chân không 45°.",
          "yesResult": "Kiểm tra chất lượng vát mép (chamfer) của lô phôi lăng kính đầu vào dưới kính hiển vi trước khi nhận vào tổ lắp."
        }
      ],
      "partIds": [
        "p01"
      ],
      "mechKey": "prism_stress_uv",
      "needsGlueVerify": true
    },
    {
      "id": "k10",
      "title": "Lem keo hoặc mờ mù sương (Outgassing Haze) quanh mép mặt thông quang lăng kính",
      "domain": "Lắp Lăng Kính",
      "symptom": "Sau khi sấy đóng rắn keo hoặc đóng kín sản phẩm vài ngày, xuất hiện màng mờ trắng như hơi sương bám sát mép vùng dán trên mặt thông quang lăng kính.",
      "s": 8,
      "o": 5,
      "d": 5,
      "rootCause": "Keo đóng rắn sinh khí bay hơi (outgassing) bám ngưng tụ lên mặt thủy tinh khi đóng kín quá sớm, hoặc pha sai tỷ lệ chất đóng rắn làm keo không phản ứng hết.",
      "prevent": "Chỉ dùng keo quang học độ bay hơi thấp (low-outgassing), cân đúng tỷ lệ pha chế và sấy thoáng khí đủ thời gian trước khi đóng kín cụm.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra vết mờ: Lau nhẹ thử bằng tăm bông thấm cồn IPA, lớp màng mờ trắng có tan sạch không?",
          "yesResult": "Hiện tượng ngưng tụ hơi dung môi/chất đóng rắn bay hơi (outgassing) do đóng kín cụm khi keo chưa thoát khí hết. Xử lý: Kéo dài thời gian sấy thoáng khí trước khi đóng nắp kín.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra tỷ lệ pha & hạn sử dụng keo: Mẻ keo sử dụng có cân đúng tỷ lệ chuẩn và còn trong thời gian sống (pot-life) không?",
          "noResult": "Keo pha sai tỷ lệ hoặc quá hạn gây đóng rắn không hoàn toàn và ố mặt kính. Xử lý: Áp dụng thẻ tỷ lệ cân điện tử 0.01g và đồng hồ đếm ngược pot-life tại bàn dán.",
          "yesResult": "Vết keo tràn vi mô đã đóng rắn trên lớp phủ AR — cần dùng bơm định lượng vi lượng và bút gạt PTFE làm sạch ngay lúc keo còn ướt."
        }
      ],
      "partIds": [
        "p01"
      ],
      "mechKey": "prism_bondline",
      "needsGlueVerify": true
    },
    {
      "id": "k11",
      "title": "Kẹt ren hoặc cháy ren Nắp pin / Nắp chuyển mạch trên Thân chính nhôm Anodize",
      "domain": "Cơ khí & Làm kín",
      "symptom": "Khi vặn Nắp pin (khoang pin AA) hoặc Nắp chuyển mạch vào Thân chính cảm giác nặng tay, sượng, xước mạt nhôm hoặc bó cứng hoàn toàn không tháo ra được.",
      "s": 8,
      "o": 5,
      "d": 4,
      "rootCause": "Lớp mạ Anodize dày cục bộ ở bước ren đầu của Thân chính hoặc Nắp pin / Nắp chuyển mạch; vặn lệch bước ren (cross-threading); hoặc thiếu màng bôi trơn khô gây dính nguội nhôm–nhôm.",
      "prevent": "Kiểm tra 100% lỗ ren Thân chính bằng dưỡng ren trơn trước lắp; dùng dụng cụ vặn đầu nhựa Delrin chống trầy mạ và bôi màng mỡ silicon mỏng đúng điểm.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra ren rời của Nắp pin / Nắp chuyển mạch: Thử vặn nắp sang một Thân chính chuẩn, có còn bị sượng hay kẹt không?",
          "yesResult": "Lỗi ở Nắp pin / Nắp chuyển mạch: Soi kính lúp kiểm tra ba-via ren, dày lớp mạ Anodize hoặc biến dạng mép ren do dụng cụ kim loại.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra lỗ ren trên Thân chính: Soi kiểm tra bước ren đầu trong ống pin và ống chuyển mạch có bị cấn móp hoặc kẹt Gioăng không?",
          "yesResult": "Lỗi ren Thân chính hoặc kẹt Gioăng: Kiểm tra kích thước Gioăng đúng chuẩn, làm sạch mạt nhôm và phục hồi ren chuẩn.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Đánh giá thao tác lắp: Thợ có vặn ngược nửa vòng lấy bước ren trước khi siết và dùng đầu vặn Delrin không?",
          "noResult": "Lỗi quy trình thao tác: Đào tạo lại thao tác bắt ren ngược chiều và bắt buộc dùng dụng cụ đầu nhựa Delrin.",
          "yesResult": "Lô mạ Anodize tăng dày vượt dung sai ren: Báo xưởng mạ hiệu chỉnh thời gian/mật độ dòng bể Anodize."
        }
      ],
      "partIds": [
        "p29",
        "p24",
        "p28"
      ],
      "mechKey": "kbn_boost_650nm",
      "needsGlueVerify": false
    },
    {
      "id": "k12",
      "title": "Rò nước IPX7 vi mô qua Trục tầm hướng và Gioăng làm kín Cụm 03",
      "domain": "Cơ khí & Làm kín",
      "symptom": "Sản phẩm không đạt bài thử kín khí khô vi sai hoặc có dấu hiệu thấm ẩm quanh 2 Vòng răng chỉnh hướng–tầm (P/L, X) sau thử ngâm nước IPX7.",
      "s": 8,
      "o": 5,
      "d": 6,
      "rootCause": "Gioăng trên Trục tầm hướng bị xoắn hoặc xước khi lắp qua bước ren; độ nhám lỗ lắp trục trên Thân chính vượt chuẩn; tỷ lệ nén gioăng ngoài vùng 15–25%; hoặc thiếu mỡ silicon làm kín động.",
      "prevent": "Đo kiểm kích thước rãnh Gioăng trên Trục tầm hướng; bắt buộc dùng nón trượt Delrin khi luồn Gioăng qua ren và bôi trơn mỡ silicon sạch không bụi.",
      "steps": [
        {
          "q": "Bước 1 — Cô lập vị trí rò tại 2 Vòng răng: Che kín thử 2 cụm Vòng răng bằng màng bịt chuẩn và đo lại trên máy thử kín khí, tốc độ tụt áp có giảm về ngưỡng đạt không?",
          "noResult": "Rò không nằm ở Trục tầm hướng: Chuyển kiểm tra Nắp trên, Nắp pin, Nắp chuyển mạch và Cụm nắp đáy.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra tình trạng Gioăng Trục tầm hướng: Tháo Trục tầm hướng soi Gioăng dưới kính lúp, có vết cắt, xước xoắn hoặc khô mỡ không?",
          "yesResult": "Hỏng Gioăng khi lắp ráp: Thay Gioăng mới bằng nón trượt nhựa Delrin và bôi lớp mỡ silicon làm kín đồng đều.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra tỷ lệ nén & độ nhám lỗ trục: Nhập đường kính dây Gioăng (CS) và chiều sâu rãnh (G) vào Công cụ tính O-Ring, tỷ lệ nén có nằm ngoài khoảng 15–25% không?",
          "yesResult": "Sai dung sai rãnh Gioăng hoặc cỡ Gioăng: Hiệu chỉnh lại lô gia công Trục tầm hướng hoặc đổi đúng cỡ dây Gioăng chuẩn.",
          "noResult": "Độ nhám bề mặt lỗ trục trên Thân chính quá thô: Kiểm tra vết dao tiện/doa trong lỗ trục Cụm 03."
        }
      ],
      "partIds": [
        "p18",
        "p21",
        "p24"
      ],
      "mechKey": "kbn_mech_sliders",
      "needsGlueVerify": false
    },
    {
      "id": "k13",
      "title": "Kẹt hoặc rơ giữa Con trượt tầm 1 – Con trượt tầm 2 và biến dạng Tấm ép chữ L",
      "domain": "Cơ khí & Làm kín",
      "symptom": "Khi xoay Vòng răng chỉnh tầm hoặc hướng thấy lực xoay nặng nhẹ thất thường, bị khựng cục bộ, hoặc xoay nhiều nấc nhưng dấu ngắm không dịch chuyển tương ứng.",
      "s": 8,
      "o": 5,
      "d": 4,
      "rootCause": "Ba-via hoặc sai dung sai khe hở trượt giữa Con trượt tầm 1, Con trượt tầm 2, Con trượt hướng và Bệ ngoài; Tấm ép chữ L lắp lệch/biến dạng gây bó ngang; hoặc mỡ bôi trơn đặc/khô ở nhiệt độ thấp.",
      "prevent": "Rà kiểm khe hở lắp ghép Con trượt tầm 1–2 và Con trượt hướng bằng dưỡng trước lắp; kiểm tra độ phẳng Tấm ép chữ L và dùng mỡ chịu nhiệt dải -20..50°C.",
      "steps": [
        {
          "q": "Bước 1 — Phân biệt kẹt tại Vòng răng hay cụm con trượt: Tháo kiểm tra Vòng răng & Ty đẩy, xoay riêng Trục tầm hướng có còn bị khựng/nặng không?",
          "noResult": "Kẹt nằm ở bộ Vòng răng – Ty đẩy – Lò xo ty đẩy: Kiểm tra ba-via rãnh răng, lắp lại Ty đẩy và tra mỡ chuẩn.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra Tấm ép chữ L và lực ép: Nới nhẹ vít giữ Tấm ép chữ L, chuyển động của Con trượt tầm 1–2 có trơn đều trở lại không?",
          "yesResult": "Bó kẹt do Tấm ép chữ L biến dạng hoặc siết lệch lực: Thay/nắn chuẩn Tấm ép chữ L và siết đều lực theo thứ tự chuẩn.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra bề mặt trượt trong Bệ ngoài: Tháo cụm con trượt soi vết cào xước trên Con trượt hướng, Con trượt tầm 1–2 và rãnh Bệ ngoài, có vết cấn ba-via không?",
          "yesResult": "Lỗi gia công/ba-via cụm trượt Cụm 03: Xử lý ba-via tinh, làm sạch bằng siêu âm và bôi mỡ chịu dải -20..50°C.",
          "noResult": "Kiểm tra độ cong Trục tầm hướng hoặc Lò xo tầm bị đặt nghiêng gây lực ngang."
        }
      ],
      "partIds": [
        "p15",
        "p16",
        "p22",
        "p12"
      ],
      "mechKey": "kbn_mech_sliders",
      "needsGlueVerify": false
    },
    {
      "id": "k14",
      "title": "Ăn mòn cục bộ hoặc bong lớp mạ Thân chính / Nắp pin không đạt TCVN 5273:2007 (ISO 1458:2002)",
      "domain": "Cơ khí & Làm kín",
      "symptom": "Sau thử nghiệm môi trường ăn mòn theo tiêu chuẩn TCVN 5273:2007 (ISO 1458:2002; bảng cũ in TCVN 5273:2007 (ISO 1458:2002)) hoặc độ ẩm 100% RH, xuất hiện vết ố trắng, rỗ bề mặt hoặc bong lớp phủ đen tại mép Nắp trên, Nắp pin, Cụm nắp đáy.",
      "s": 7,
      "o": 4,
      "d": 5,
      "rootCause": "Xước lớp mạ Anodize hở phôi nhôm do dùng dụng cụ kim loại khi vặn Nắp pin / Nắp chuyển mạch; cặp kim loại khác tính (nhôm Thân chính – vít thép) đọng ẩm gây ăn mòn điện hóa; hoặc lỗi công đoạn bịt lỗ mạ.",
      "prevent": "Dùng 100% dụng cụ đầu nhựa Delrin khi tháo lắp Nắp pin / Nắp chuyển mạch; tách khay rửa siêu âm riêng nhôm và thép không gỉ; kiểm soát chất lượng bịt lỗ Anodize đầu vào.",
      "steps": [
        {
          "q": "Bước 1 — Xác định vùng phát sinh ăn mòn: Vết oxy hóa có tập trung đúng tại các cạnh có vết xước cơ khí hoặc mép vặn Nắp pin / Nắp chuyển mạch không?",
          "yesResult": "Hở lớp mạ do trầy xước lắp ráp: Chấm bảo vệ đúng quy chuẩn, chuyển sang dụng cụ đầu Delrin và khay đựng lót mềm.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra vị trí tiếp xúc vít thép – vỏ nhôm: Ăn mòn có xảy ra quanh lỗ vít Nắp trên và Cụm nắp đáy không?",
          "yesResult": "Ăn mòn điện hóa tại mối ghép khác kim loại: Đổi đúng mác vít thép không gỉ thụ động hóa chuẩn và bôi keo/chất chống ẩm ren.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Đánh giá đồng đều lớp mạ toàn thân: Thử kiểm tra mẫu đối chứng chưa lắp ráp cùng lô trong tủ phun sương muối theo TCVN 5273:2007 (ISO 1458:2002), phôi có bị ố trắng không?",
          "yesResult": "Lỗi lô mạ Anodize đầu vào (bịt lỗ kém hoặc chiều dày mạ thiếu): Khoanh vùng lô vỏ Thân chính và trả xưởng mạ xử lý.",
          "noResult": "Kiểm tra hóa chất rửa siêu âm xem có lẫn chất tẩy tính kiềm/axit mạnh làm suy giảm lớp mạ."
        }
      ],
      "partIds": [
        "p24",
        "p28",
        "p29",
        "p25",
        "p27"
      ],
      "mechKey": "kbn_ond1m_notch",
      "needsGlueVerify": false
    },
    {
      "id": "k15",
      "title": "Dòng tiêu thụ vượt 30 mA hoặc thời gian chạy mức sáng 6 không đạt 50 giờ",
      "domain": "Điện tử & Nguồn LED",
      "symptom": "Đo dòng cực đại vượt ngưỡng 30 mA (tại 1,2–1,5 VDC), hoặc thử chạy liên tục bằng 01 pin AA chuẩn ở mức sáng số 6 bị tắt trước mốc 50 giờ.",
      "s": 9,
      "o": 5,
      "d": 7,
      "rootCause": "Rò dòng trên bo Mạch điều khiển do còn tồn dư nhựa thông (flux) hút ẩm; tụ lọc nguồn rò nội trở sau sốc nhiệt hàn; sai trị số điện trở hạn dòng Mạch LED; hoặc mạch tăng áp từ 1,5V hoạt động kém hiệu suất.",
      "prevent": "Đo 100% dòng tĩnh và dòng làm việc ở mức sáng 6 & mức sáng 9 (≤ 30 mA) tại nguồn giả lập 1,2–1,5 VDC trước khi lắp vào Thân chính; rửa sạch flux và sấy tách ẩm bo mạch.",
      "steps": [
        {
          "q": "Bước 1 — Đo dòng thực tế ở nguồn chuẩn 1,5 VDC: Dùng nguồn chuẩn cấp 1,5 VDC, đo dòng tại mức sáng 9 có vượt 30 mA hoặc dòng tắt máy có vượt ngưỡng dòng chờ không?",
          "noResult": "Mạch đạt chuẩn dòng tiêu thụ: Kiểm tra chất lượng/dung lượng thực tế của viên pin AA thử nghiệm và sụt áp trên Mạch cực dương.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Cô lập Mạch LED và Mạch điều khiển: Tách tải Mạch LED, đo dòng không tải của Mạch điều khiển ở 1,5 VDC, dòng rò có còn cao bất thường không?",
          "yesResult": "Rò dòng trên Mạch điều khiển: Rửa sạch tồn dư flux dưới chân IC/tụ, sấy tách ẩm và đo kiểm thay tụ gốm rò hoặc IC tăng áp.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra dòng nhánh Mạch LED & hiệu suất: Kiểm tra giá trị điện trở định dòng và hiệu suất phát quang của chip LED 650±15 nm ở mức sáng 6, dòng nhánh LED có vượt chuẩn thiết kế không?",
          "yesResult": "Sai trị số điện trở hạn dòng hoặc chip LED hiệu suất thấp: Thay đúng trị số điện trở và sàng lọc phân nhóm (binning) Mạch LED đầu vào.",
          "noResult": "Kiểm tra rò điện trở cách điện giữa Mạch điều khiển / Mạch cực dương với Thân chính nhôm."
        }
      ],
      "partIds": [
        "p06",
        "p24",
        "p07"
      ],
      "mechKey": "kbn_ond1m_notch",
      "needsGlueVerify": false
    },
    {
      "id": "k16",
      "title": "Lỗi Công tắc chuyển chế độ (Nắp chuyển mạch) gây mất nét hoặc lệch tâm 4 kiểu dấu ngắm",
      "domain": "Điện tử & Nguồn LED",
      "symptom": "Khi xoay Công tắc chuyển chế độ qua 4 nấc (Chấm tròn / Chấm tròn + Chữ thập / Chấm tròn + Vòng tròn đứt đoạn / Kết hợp), có chế độ không sáng, bị chập chờn hoặc tâm dấu ngắm bị nhảy lệch rõ rệt.",
      "s": 8,
      "o": 5,
      "d": 4,
      "rootCause": "Tiếp điểm Công tắc chuyển chế độ bị oxy hóa, bám mỡ/keo phủ chống ẩm; lắp lệch góc định vị giữa trục chuyển mạch và Nắp chuyển mạch; hoặc lỗi hàn các nhánh cực LED tương ứng 4 phân đoạn trên Mạch LED.",
      "prevent": "Test 100% đủ 4 chế độ dấu ngắm và đo độ đồng tâm trước khi đóng Nắp trên; che chắn kín tiếp điểm chuyển mạch khi phủ keo bảo vệ; dùng cữ định vị góc Nắp chuyển mạch.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra phản hồi cơ khí Nắp chuyển mạch: Xoay Nắp chuyển mạch qua đủ 4 vị trí, các nấc định vị có dứt khoát và khớp đúng ký hiệu chế độ không?",
          "noResult": "Lỗi lắp ráp cơ khí Công tắc chuyển chế độ / Nắp chuyển mạch: Kiểm tra lại chốt định vị góc, lò xo bi nấc và độ sâu lắp Nắp chuyển mạch.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Đo thông mạch các nhánh đầu ra chuyển mạch: Đo điện trở tiếp xúc từng vị trí của Công tắc chuyển chế độ, có nhánh nào điện trở cao hoặc đứt mạch không?",
          "yesResult": "Lỗi tiếp điểm Công tắc chuyển chế độ: Vệ sinh tiếp điểm bằng dung dịch chuyên dụng hoặc thay cụm Công tắc chuyển chế độ mới.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra Mạch LED & độ đồng tâm 4 hình dạng: Cấp nguồn trực tiếp từng nhánh trên Mạch LED, cả 4 kiểu dấu ngắm có sáng đủ và trùng một tâm trên ống chuẩn trực không?",
          "noResult": "Lỗi chip/mối hàn trên Mạch LED hoặc lệch mặt nạ (reticle mask): Thay Mạch LED đạt chuẩn và kiểm tra lại lô đầu vào.",
          "yesResult": "Lỗi đường tín hiệu nối từ Công tắc chuyển chế độ sang Mạch điều khiển / Mạch LED: Kiểm tra dây nối và mối hàn chân giắc."
        }
      ],
      "partIds": [
        "p09",
        "p29",
        "p07",
        "p27"
      ],
      "mechKey": "kbn_optics_30m",
      "needsGlueVerify": false
    },
    {
      "id": "k17",
      "title": "Hiện tượng nhấp nháy chấm đỏ tần số thấp (PWM Flicker) khi lia nhanh kính ngắm",
      "domain": "Điện tử & Nguồn LED",
      "symptom": "Khi lia ngang kính ngắm nhanh theo mục tiêu di động, chấm đỏ tách thành chuỗi các chấm rời rạc thay vì vệt sáng liên tục mượt mà.",
      "s": 7,
      "o": 4,
      "d": 5,
      "rootCause": "Tần số điều chế độ rộng xung (PWM) của mạch lái LED quá thấp ở các nấc sáng yếu, hoặc tụ lọc nguồn mạch dao động bị giảm dung lượng.",
      "prevent": "Kiểm tra tần số PWM bằng bệ photodiode cảm biến ở nấc sáng thấp nhất và kiểm soát đúng mã tụ lọc đầu vào.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra nấc xảy ra: Hiện tượng tách chấm chỉ xuất hiện ở các nấc sáng thấp hay xuất hiện ở mọi nấc sáng?",
          "yesResult": "Tần số xung PWM ở độ rộng xung thấp (duty cycle nhỏ) đang bị thiết lập thấp hơn ngưỡng mắt người. Xử lý: Kiểm tra firmware/thông số RC định tần số PWM.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Đo nguồn cấp bằng máy hiện sóng: Điện áp trên chân nguồn mạch LED có bị sụt dao động theo chu kỳ không?",
          "yesResult": "Nguồn cấp không ổn định do nội trở pin cao hoặc lỗi tụ lọc nguồn mạch boost. Xử lý: Thay pin chuẩn và kiểm tra tụ lọc đầu ra mạch nguồn.",
          "noResult": "Kiểm tra linh kiện tạo xung đồng hồ (thạch anh/RC nội) trên mạch điều khiển."
        }
      ],
      "partIds": [
        "p06",
        "p07"
      ],
      "mechKey": "elec_waveform",
      "needsGlueVerify": false
    },
    {
      "id": "k18",
      "title": "Chết đột ngột hoặc suy giảm độ sáng nhanh của LED phát chấm đỏ sau chạy rà nhiệt",
      "domain": "Điện tử & Nguồn LED",
      "symptom": "Diode phát sáng bình thường lúc mới hàn nhưng sau chu kỳ sấy lão hóa (burn-in) thì tối hẳn đi hoặc đứt mạch hoàn toàn.",
      "s": 9,
      "o": 4,
      "d": 6,
      "rootCause": "Tổn thương ngầm do phóng tĩnh điện (ESD) khi thao tác, quá nhiệt đầu mỏ hàn làm nứt dây nối vàng bên trong chip LED, hoặc dòng cấp vượt định mức do nhầm điện trở hạn dòng.",
      "prevent": "Tuân thủ 100% nối đất ESD bàn hàn, khống chế nhiệt độ mỏ hàn & thời gian hàn <3 giây, và kiểm tra dòng LED trước khi chạy rà.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra dòng làm việc thực tế: Đo dòng qua nhánh LED ở nấc sáng cao nhất, dòng có vượt quá giới hạn datasheet không?",
          "yesResult": "Gắn nhầm trị số điện trở hạn dòng hoặc lỗi mạch ổn dòng gây quá tải nhiệt làm chết chip LED. Xử lý: Kiểm tra lại BOM/cuộn điện trở trên bàn lắp.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra điều kiện hàn & ESD: Bàn hàn có nối đất ESD chuẩn và thời gian đặt mỏ hàn vào chân LED có dưới 3 giây không?",
          "noResult": "Chip LED bị tổn thương ngầm do sốc nhiệt mỏ hàn hoặc phóng tĩnh điện ESD nên hỏng sớm khi chạy rà. Xử lý: Áp dụng gá hàn ESD và thẻ kiểm soát nhiệt mỏ hàn.",
          "yesResult": "Kiểm tra chất lượng lô chip LED đầu vào bằng phép thử sàng lọc lô (LED Binning & Burn-in mẫu)."
        }
      ],
      "partIds": [
        "p06",
        "p07"
      ],
      "mechKey": "elec_waveform",
      "needsGlueVerify": false
    },
    {
      "id": "k19",
      "title": "Lệch tâm chùm tia gây cắt góc thị trường (Vignetting) sau dán lăng kính",
      "domain": "Lắp Lăng Kính",
      "symptom": "Nhìn qua kính ngắm thấy chấm đỏ chỉ hiển thị tốt ở một phía, dịch mắt nhẹ sang phía đối diện là chấm sáng biến mất sớm hoặc bị tối viền.",
      "s": 8,
      "o": 5,
      "d": 5,
      "rootCause": "Lăng kính đặt lệch tâm theo phương ngang/dọc trong hốc thân vỏ, hoặc mặt vát/keo thừa che khuất một phần khẩu độ thông quang hữu ích.",
      "prevent": "Dùng đồ gá định vị 3 điểm chuẩn (Kinematic Nest) để cố định chính xác tâm lăng kính và kiểm tra toàn thị trường ngay lúc keo còn ướt.",
      "steps": [
        {
          "q": "Bước 1 — Soi kiểm tra khẩu độ thông quang: Nhìn xuyên qua cụm lăng kính trên nền sáng trắng, có thấy mép keo hoặc gờ sơn đen lấn vào vùng tròn thông quang không?",
          "yesResult": "Keo thừa hoặc sơn đen tràn vào vùng khẩu độ hữu ích làm che khuất chùm tia biên. Xử lý: Dùng khuôn chụp che mặt quang và bơm định lượng vi lượng.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra tọa độ tâm lăng kính & LED: Chùm sáng từ nguồn LED có chiếu đúng vào tâm vùng phản xạ của lăng kính không?",
          "noResult": "Lệch tâm tương đối giữa cụm LED và lăng kính do gá đặt tay. Xử lý: Sử dụng đồ gá định vị 3 điểm và kiểm tra lại dung sai hốc thân vỏ.",
          "yesResult": "Kiểm tra góc nghiêng của mặt phản xạ lăng kính trên trạm kiểm tra góc lệch tia."
        }
      ],
      "partIds": [
        "p01"
      ],
      "mechKey": "prism_bondline",
      "needsGlueVerify": true
    },
    {
      "id": "k20",
      "title": "Trôi góc quang của lăng kính khi chuyển từ bệ căn chỉnh sang lò sấy đóng rắn",
      "domain": "Lắp Lăng Kính",
      "symptom": "Tại bàn căn chỉnh chuẩn trực chấm sáng đạt tâm tuyệt đối, nhưng sau khi đưa vào lò sấy keo lấy ra kiểm tra lại thì bị lệch tâm/lệch thị sai.",
      "s": 9,
      "o": 6,
      "d": 5,
      "rootCause": "Tháo khỏi đồ gá định vị khi keo epoxy còn ướt làm lăng kính trượt theo trọng lực, hoặc gia nhiệt lò sấy quá nhanh khiến keo lỏng ra trước khi đóng rắn.",
      "prevent": "Áp dụng đính điểm keo UV 5 giây khóa chết tọa độ ngay trên bệ căn chỉnh, hoặc dùng khay dưỡng giữ đồng trục đưa thẳng vào lò sấy.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra quy trình cố định tạm: Lăng kính có được khóa vị trí bằng điểm keo UV hoặc giữ nguyên trên gá kẹp lò xo khi di chuyển vào lò không?",
          "noResult": "Lăng kính bị xê dịch vi mô do rung lắc khi bê chuyển lúc keo còn lỏng. Xử lý: Áp dụng trạm đính keo UV 2 giai đoạn hoặc gá kẹp đàn hồi không ứng suất.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra biểu đồ nhiệt lò sấy: Lò sấy có tăng nhiệt đột ngột lên >60°C ngay lập tức không?",
          "yesResult": "Nhiệt độ tăng quá nhanh làm giảm mạnh độ nhớt keo epoxy khiến lăng kính trượt nhẹ. Xử lý: Sấy 2 cấp (ủ ấm 35–40°C cho keo sệt lại rồi mới nâng lên nhiệt đóng rắn).",
          "noResult": "Kiểm tra sự đồng đều chiều dày lớp keo hai bên (keo dày không đều sẽ co ngót kéo nghiêng lăng kính)."
        }
      ],
      "partIds": [
        "p01"
      ],
      "mechKey": "prism_bondline",
      "needsGlueVerify": true
    },
    {
      "id": "k21",
      "title": "Xuất hiện vệt loang ứng suất (Stress Birefringence) tại vùng tiếp xúc lăng kính",
      "domain": "Lắp Lăng Kính",
      "symptom": "Soi qua tấm phân cực chéo thấy các vòng/vệt sáng đổi màu tập trung tại góc dán lăng kính, báo hiệu nguy cơ nứt kính khi bắn thật hoặc sốc nhiệt.",
      "s": 8,
      "o": 4,
      "d": 6,
      "rootCause": "Keo dán quá cứng (độ cứng Shore D cao) co ngót mạnh lên góc nhọn lăng kính, hoặc điểm tì cơ khí ép trực tiếp lên khối thủy tinh.",
      "prevent": "Soi kiểm tra 100% trên bàn phân cực chéo sau sấy, dùng keo có độ đàn hồi phù hợp và giữ khe hở đệm keo 0.15mm.",
      "steps": [
        {
          "q": "Bước 1 — Xác định vị trí tập trung ứng suất: Vệt sáng ứng suất tập trung ngay dưới ngàm kẹp cơ khí hay dọc theo toàn bộ mặt dán keo?",
          "yesResult": "Ứng suất do kẹp giữ quá chặt hoặc thân vỏ bị cấn ép trực tiếp vào thủy tinh. Xử lý: Chuyển sang gá kẹp đàn hồi giới hạn lực và kiểm tra khe hở hốc.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra chiều dày & loại keo: Lớp keo dán có bị ép mỏng sát đáy và dùng keo đóng rắn cứng giòn không?",
          "yesResult": "Ứng suất co ngót keo truyền trực tiếp vào khối lăng kính. Xử lý: Bổ sung cữ chiều dày màng keo 0.15mm và kiểm tra lại nhiệt độ đóng rắn tiêu chuẩn.",
          "noResult": "Kiểm tra ứng suất nội sẵn có của lô phôi lăng kính đầu vào bằng bàn phân cực trước khi dán."
        }
      ],
      "partIds": [
        "p01"
      ],
      "mechKey": "prism_stress_uv",
      "needsGlueVerify": true
    },
    {
      "id": "k22",
      "title": "Lộ điểm đỏ phía trước kính ngắm ở khoảng cách < 30 m (mức sáng 3) hoặc lóa ngược nắng",
      "domain": "Quang học & Chuẩn trực",
      "symptom": "Quan sát từ phía trước kính ngắm ở mức sáng số 3 trong điều kiện tối/thiếu sáng thấy lộ ánh đỏ từ khoảng cách dưới 30 m (không đạt mục 14 bảng tính năng), hoặc ngắm ngược nắng bị lóa mạnh.",
      "s": 8,
      "o": 4,
      "d": 5,
      "rootCause": "Lớp phủ phản xạ chọn lọc bước sóng 650±15 nm trên Gương cầu / Lăng kính bị lệch dải hoặc lắp ngược chiều mặt phủ; rò sáng tạp từ Mạch LED qua khe Bệ kính vạch; hoặc thành trong Thân chính bị bóng phản xạ.",
      "prevent": "Kiểm tra đúng chiều mặt phủ quang học Cụm 01 trước lắp; che chắn kín ánh sáng rò quanh Mạch LED và Bệ kính vạch; kiểm định 100% chỉ tiêu không lộ điểm đỏ ở 30 m tại mức sáng 3.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra chiều lắp & lớp phủ Cụm 01: Soi góc nghiêng mặt trước kính ngắm, ánh đỏ lọt ra có đi thẳng xuyên qua Gương cầu / Lăng kính với cường độ mạnh bất thường không?",
          "yesResult": "Lắp ngược mặt phủ phản xạ hoặc sai lô lớp phủ 650±15 nm: Tháo kiểm tra đúng chiều Gương cầu / Lăng kính và đo tỷ lệ truyền qua ở 650 nm.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra mức sáng 3 thực tế của Mạch điều khiển: Đo dòng/quang thông thực tế tại mức sáng 3, độ sáng có đang cao vượt ngưỡng thiết kế (nhầm bậc phân áp) không?",
          "yesResult": "Sai định chuẩn bậc sáng số 3 trên Mạch điều khiển: Kiểm tra lại bảng chia PWM / điện trở phân áp 9 mức sáng.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra rò sáng tạp & phản xạ thành trong: Che từng vùng cạnh Bệ kính vạch và thành khoang Thân chính, ánh đỏ lọt ra trước kính có giảm hẳn không?",
          "yesResult": "Rò sáng tạp trong khoang quang: Sơn đen mờ chống phản xạ cạnh Lăng kính và lắp kín tấm chắn sáng quanh Bệ kính vạch.",
          "noResult": "Kiểm tra lại độ sạch mặt ngoài kính (vết dầu/bụi tán xạ ánh đỏ mạnh về phía trước)."
        }
      ],
      "partIds": [
        "p01",
        "p02",
        "p07"
      ],
      "mechKey": "kbn_ond1m_notch",
      "needsGlueVerify": false
    },
    {
      "id": "k23",
      "title": "Hết phạm vi hiệu chỉnh tầm – hướng (±15 phút góc) trước khi đưa dấu ngắm về tâm chuẩn",
      "domain": "Quang học & Chuẩn trực",
      "symptom": "Khi lấy chuẩn trên ống chuẩn trực hoặc hiệu chỉnh bắn ở cự ly 100 m, đã xoay hết hành trình Vòng răng tầm/hướng nhưng dấu ngắm vẫn chưa về được tâm chuẩn.",
      "s": 9,
      "o": 5,
      "d": 4,
      "rootCause": "Chưa đưa Cụm hướng và Cụm tầm (Con trượt hướng, Con trượt tầm 1–2) về đúng tâm cơ khí giữa hành trình trước khi lắp; hoặc sai lệch góc lắp Lăng kính / Gương cầu / Cụm nắp đáy vượt quá nửa phạm vi ±15 phút góc.",
      "prevent": "Bắt buộc đặt tâm cơ khí (Mechanical Zero) Cụm 03 trước khi lắp Cụm 01; kiểm tra độ vuông góc hốc Lăng kính trên Thân chính và mặt đáy Cụm nắp đáy.",
      "steps": [
        {
          "q": "Bước 1 — Đếm tổng số nấc hành trình thực tế: Xoay Vòng răng từ kịch bên này sang kịch bên kia, tổng hành trình có đủ tương đương khoảng ±15 phút góc (ước tính ~40–45 nấc theo bước < 0,7 phút góc) không?",
          "noResult": "Kẹt hành trình cơ khí Cụm 03: Tháo kiểm tra bó kẹt Con trượt hướng, Con trượt tầm 1–2, Lò xo tầm hướng hoặc cấn Tấm ép chữ L.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra đặt tâm cơ khí ban đầu: Đưa cả 2 cụm về chính giữa tổng số nấc rồi đặt lên ống chuẩn trực, độ lệch tâm ban đầu có lớn hơn 10 phút góc không?",
          "yesResult": "Sai lệch góc lắp Cụm 01 hoặc Cụm nắp đáy quá lớn: Kiểm tra góc dán Lăng kính / Gương cầu và độ phẳng mặt lắp Cụm nắp đáy.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra ray lắp trên bệ thử / súng: Đổi sang gá trên thanh ray Picatinny chuẩn của bệ thử, dấu ngắm có chỉnh về tâm dễ dàng không?",
          "yesResult": "Ray trên súng/bệ thử bị nghiêng vượt chuẩn: Không lỗi tại KBN-M1, cần kiểm tra căn lại ray trên súng.",
          "noResult": "Kiểm tra độ đồng trục giữa Mạch LED, Bệ kính vạch và Gương cầu."
        }
      ],
      "partIds": [
        "p12",
        "p15",
        "p25",
        "p24",
        "p01"
      ],
      "mechKey": "kbn_optics_30m",
      "needsGlueVerify": false
    },
    {
      "id": "k24",
      "title": "Kết quả đo chuẩn trực không lặp lại giữa hai ca hoặc giữa hai bệ thử khác nhau",
      "domain": "Kiểm định & KCS",
      "symptom": "Cùng một sản phẩm KBN-M1 đo ở bệ số 1 báo Đạt chuẩn thị sai/tâm ngắm, nhưng chuyển sang bệ số 2 hoặc ca sau đo lại báo lệch vượt dung sai.",
      "s": 8,
      "o": 5,
      "d": 6,
      "rootCause": "Độ rơ đồ gá kẹp ray trên bệ thử, một trong hai ống chuẩn trực bị trôi chuẩn sau va chạm nhẹ, hoặc thao tác gá kẹp khác nhau giữa hai nhân viên KCS.",
      "prevent": "Thực hiện đối chiếu chéo hai bệ mỗi đầu tuần bằng 1 kính ngắm mẫu chuẩn (Golden Sample) và dùng đồ gá kẹp định vị nhanh chuẩn lực.",
      "steps": [
        {
          "q": "Bước 1 — Đo đối chứng bằng Golden Sample: Đặt cùng 1 kính ngắm mẫu chuẩn lên cả hai bệ thử, số đọc giữa hai bệ có lệch nhau không?",
          "yesResult": "Một trong hai bệ chuẩn trực hoặc đồ gá ray đã bị trôi chuẩn cơ khí. Xử lý: Hiệu chuẩn lại bệ thử và siết khóa cố định chân đế ống chuẩn trực.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra độ lặp lại thao tác người đo: Tháo ra gá lại cùng 1 sản phẩm 5 lần liên tiếp trên cùng 1 bệ, tọa độ chấm đỏ có nhảy vị trí không?",
          "yesResult": "Sai số do thao tác siết kẹp tay không đều hoặc độ rơ rãnh ray gá thử. Xử lý: Thay thế bằng đồ gá kẹp định vị nhanh chuẩn lực và thống nhất tư thế đặt mắt/camera.",
          "noResult": "Bản thân sản phẩm đang bị lỏng cụm quang bên trong — chuyển về nhánh chẩn đoán trôi điểm ngắm (k3)."
        }
      ],
      "partIds": [
        "p25"
      ],
      "mechKey": "optics_parallax",
      "needsGlueVerify": false
    },
    {
      "id": "k25",
      "title": "Hiệu ứng nêm keo (Wedge Bond-Line) làm nghiêng trục quang sau đóng rắn lăng kính",
      "domain": "Lắp Lăng Kính",
      "symptom": "Mặt dán lăng kính có một bên keo dày hơn hẳn bên kia, sau khi keo co ngót làm lệch góc phản xạ quá phạm vi dung sai.",
      "s": 8,
      "o": 5,
      "d": 5,
      "rootCause": "Lực ép kẹp giữ phân bố lệch tâm, lượng keo chấm không đối xứng hai đầu, hoặc đáy hốc thân vỏ bị nghiêng.",
      "prevent": "Dùng bộ cữ chiều dày màng keo 0.15mm ở cả 3 điểm, gá kẹp đàn hồi đặt đúng tâm trọng lực và kiểm độ phẳng hốc trước dán.",
      "steps": [
        {
          "q": "Bước 1 — Đo độ song song bằng đồng hồ so 2 điểm: Hai đầu mặt trên lăng kính sau khi gá kẹp có chênh lệch độ cao vượt 0.05mm không?",
          "yesResult": "Gá kẹp ép lệch tâm hoặc đáy hốc nghiêng tạo nêm keo. Xử lý: Kiểm tra lại mặt tựa hốc bằng dưỡng chuẩn và căn lại vị trí đầu ép lò xo về đúng tâm.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra phân bố giọt keo: Keo có được bơm đối xứng 3 điểm bằng bơm định lượng vi lượng không?",
          "noResult": "Lượng keo dồn lệch về một phía đẩy nghiêng lăng kính khi hạ xuống. Xử lý: Chuyển sang bơm định lượng vi lượng và đặt cữ spacer 0.15mm.",
          "yesResult": "Kiểm tra tốc độ gia nhiệt lò sấy (sấy quá nhanh làm một bên keo nóng chảy trước gây nghiêng)."
        }
      ],
      "partIds": [
        "p01"
      ],
      "mechKey": "kbn_ond1m_notch",
      "needsGlueVerify": true
    },
    {
      "id": "k26",
      "title": "Lăng kính bị trượt dịch do bề mặt bệ nhôm quá bóng sau mạ cứng Anodize",
      "domain": "Lắp Lăng Kính",
      "symptom": "Lực bám dính mối dán kém, lăng kính dễ bị bong sạch khỏi bề mặt nhôm (bong giao diện keo–nhôm) khi chịu xung lực nhẹ.",
      "s": 9,
      "o": 4,
      "d": 6,
      "rootCause": "Bề mặt đáy hốc nhôm quá nhẵn bóng thiếu độ bám cơ học, hoặc còn tồn dư lớp dầu bịt lỗ mạ Anodize chưa được tẩy sạch.",
      "prevent": "Tạo nhám vi mô cục bộ tại vùng dán keo theo dưỡng che và tẩy dầu bằng cồn IPA sạch + sấy ấm 40°C trước khi tra keo.",
      "steps": [
        {
          "q": "Bước 1 — Quan sát mặt bong: Lớp keo dính chặt vào mặt thủy tinh lăng kính còn mặt nhôm bên dưới sạch trơn không?",
          "yesResult": "Lỗi mất bám dính tại giao diện keo–nhôm do bề mặt nhôm quá bóng hoặc nhiễm dầu. Xử lý: Tạo nhám vi mô vùng dán và tẩy dầu IPA kỹ trước dán.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra thời gian chờ sau tẩy dầu: Phôi sau khi lau cồn IPA đã được để bay hơi khô hoàn toàn (hoặc sấy ấm) trước khi bơm keo chưa?",
          "noResult": "Cồn IPA còn ẩm dưới lớp keo làm giảm lực bám dính. Xử lý: Cho phôi vào hộp ủ khô 40°C ít nhất 10 phút trước khi dán.",
          "yesResult": "Kiểm tra chất lượng mẻ keo bằng mẫu thử kéo cắt (lap-shear coupon)."
        }
      ],
      "partIds": [
        "p01"
      ],
      "mechKey": "prism_bondline",
      "needsGlueVerify": true
    },
    {
      "id": "k27",
      "title": "Vết ố trắng hoặc ăn mòn lớp phủ AR trên mặt lăng kính sau công đoạn vệ sinh",
      "domain": "Lắp Lăng Kính",
      "symptom": "Mặt thông quang lăng kính xuất hiện vệt loang mờ đổi màu không lau sạch được sau khi vệ sinh bằng dung môi.",
      "s": 8,
      "o": 4,
      "d": 5,
      "rootCause": "Dùng dung môi mạnh (acetone công nghiệp lẫn tạp chất) ăn mòn lớp phủ/sơn cạnh, dùng giấy lau khô cứng gây xước, hoặc dung môi trong bình mở bị nhiễm bẩn ngược.",
      "prevent": "Chỉ dùng cồn IPA quang học tinh khiết đựng trong chai cấp 1 chiều và giấy lau quang học chuyên dụng thấm ẩm.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra dung môi & chai đựng: Dung môi tại bàn có phải IPA tinh khiết trong chai bơm 1 chiều hay đang dùng bình mở nắp nhúng tăm bông trực tiếp?",
          "noResult": "Dung môi bị nhiễm ngược keo/dầu và hút ẩm không khí gây ố loang mặt kính. Xử lý: Thay ngay sang chai cấp 1 chiều và thay mới dung môi mỗi tuần.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra tương tác với sơn đen cạnh bên: Vết loang có chạy lan từ mép sơn đen cạnh lăng kính vào không?",
          "yesResult": "Dung môi làm tan sơn đen cạnh bên kéo vệt lên mặt thông quang. Xử lý: Chờ sơn đen đóng rắn hoàn toàn trước khi lau và không để dung môi đọng ở mép cạnh.",
          "noResult": "Kiểm tra độ bền hóa chất của lớp phủ AR trên lô lăng kính đầu vào."
        }
      ],
      "partIds": [
        "p01"
      ],
      "mechKey": "kbn_ond1m_notch",
      "needsGlueVerify": false
    },
    {
      "id": "k28",
      "title": "Nứt vỡ chậm (Delayed Cracking) lăng kính sau lưu kho vài tuần",
      "domain": "Lắp Lăng Kính",
      "symptom": "Sản phẩm đạt 100% lúc xuất xưởng nhưng sau vài tuần lưu kho xuất hiện vết nứt chân chim bên trong khối lăng kính dù không bị va đập.",
      "s": 10,
      "o": 3,
      "d": 7,
      "rootCause": "Ứng suất kéo dư rất lớn do chênh lệch hệ số giãn nở nhiệt (CTE) giữa nhôm và thủy tinh sau khi làm nguội nhanh từ lò sấy keo, kết hợp vết mẻ vi mô sẵn có ở cạnh vát.",
      "prevent": "Làm nguội từ từ có kiểm soát sau sấy keo, soi bàn phân cực chéo 100% và duy trì lớp đệm keo đàn hồi 0.15mm.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra quy trình làm nguội sau lò sấy: Cụm lăng kính sau sấy nóng có bị lấy ngay ra đặt lên mặt bàn kim loại lạnh không?",
          "yesResult": "Sốc lạnh sau sấy khóa chết ứng suất kéo dư cực lớn trong khối thủy tinh. Xử lý: Đặt sản phẩm lên khay làm nguội có kiểm soát trong 30 phút.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Soi vị trí khởi phát vết nứt dưới kính hiển vi: Vết nứt có xuất phát từ một điểm sứt mẻ cực nhỏ ở cạnh vát lăng kính không?",
          "yesResult": "Vết mẻ vi mô đóng vai trò điểm tập trung ứng suất gây nứt chậm. Xử lý: Siết chặt soi cạnh vát đầu vào và dùng đầu hút silicon 45°.",
          "noResult": "Đánh giá lại độ cứng Shore của loại keo đang dùng và kiểm tra bàn phân cực chéo."
        }
      ],
      "partIds": [
        "p01"
      ],
      "mechKey": "prism_stress_uv",
      "needsGlueVerify": true
    },
    {
      "id": "k29",
      "title": "Trượt ren vít cấy / vít hãm nhỏ (M2/M2.5) trên thân vỏ nhôm",
      "domain": "Cơ khí & Làm kín",
      "symptom": "Khi siết vít cố định chân đế hoặc nắp che thấy vít quay tròn không tăng lực, rút ra thấy mạt nhôm bám đầy rãnh ren vít.",
      "s": 8,
      "o": 5,
      "d": 4,
      "rootCause": "Chiều dài ăn khớp ren trong nhôm quá ngắn (<1.5 lần đường kính vít), siết vượt mô-men giới hạn do nhầm tô-vít lực, hoặc dùng sai bước ren.",
      "prevent": "Dùng tô-vít lực phân màu cố định theo cỡ vít và kiểm chiều sâu lỗ ren bằng dưỡng đo sâu trước lắp.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra tô-vít lực & cỡ vít: Vít lắp có đúng chiều dài ăn khớp tối thiểu và dùng đúng cây tô-vít lực phân màu không?",
          "noResult": "Siết quá lực giới hạn của hợp kim nhôm hoặc vít quá ngắn. Xử lý: Áp dụng bộ tô-vít lực phân màu cố định và kiểm tra mã vít trong khay Kitting.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra lỗ ren trên lô thân vỏ khác: Thử calip ren trên 5 thân vỏ cùng lô, ren có bị lỏng quá dung sai không?",
          "yesResult": "Lỗ ren gia công bị rộng dung sai (oversize). Xử lý: Cô lập lô thân vỏ và phản hồi phân xưởng cơ khí hiệu chỉnh dao taro.",
          "noResult": "Kiểm tra tình trạng bôi quá nhiều mỡ/dầu trên ren làm giảm ma sát gây quá lực kéo dọc trục vít."
        }
      ],
      "partIds": [
        "p17",
        "p24"
      ],
      "mechKey": "mech_torque",
      "needsGlueVerify": false
    },
    {
      "id": "k30",
      "title": "Biến dạng cục bộ thân vỏ nhôm khi kẹp đồ gá cơ khí làm bó kẹt cụm quang",
      "domain": "Cơ khí & Làm kín",
      "symptom": "Khi tháo thân vỏ khỏi ê-tô/đồ gá sau khi siết chân đế hoặc vòng hãm, phát hiện nút chỉnh bị nặng tay hoặc lăng kính/thấu kính bị lệch thị sai.",
      "s": 8,
      "o": 4,
      "d": 5,
      "rootCause": "Kẹp trực tiếp thân vỏ nhôm thành mỏng bằng má ê-tô thép phẳng không có má mềm định hình, tạo lực ép tập trung làm méo nhẹ biên dạng khoang trong.",
      "prevent": "Bắt buộc dùng đồ gá kẹp mềm (Soft-Jaw) ôm sát toàn bộ biên dạng thân vỏ và giới hạn lực kẹp.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra dấu vết kẹp ngoài thân vỏ: Có vết hằn nhẹ ở hai bên hông thân vỏ trùng với vị trí kẹp ê-tô không?",
          "yesResult": "Thân vỏ bị ép biến dạng đàn hồi/dẻo do kẹp quá lực trên má kẹp cứng. Xử lý: Chuyển sang đồ gá má mềm định hình ôm đều chu vi.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Đo kiểm độ tròn/phẳng khoang trong: Khi nới lỏng chân đế kẹp ray, nút chỉnh có nhẹ tay trở lại không?",
          "yesResult": "Mặt đáy chân đế không phẳng gây kéo cong thân vỏ khi siết vít. Xử lý: Kiểm độ phẳng mặt lắp chân đế trên bàn máp chuẩn.",
          "noResult": "Kiểm tra lại dung sai lắp ghép giữa cụm quang và khoang thân vỏ."
        }
      ],
      "partIds": [
        "p01",
        "p03"
      ],
      "mechKey": "prism_kinematic",
      "needsGlueVerify": false
    },
    {
      "id": "k31",
      "title": "Lọt nước thử IPX7 tại Nắp trên (p27), 2 lỗ vít cạnh (p05), Gioăng ép (p04) hoặc rãnh keo đáy (p24–p25)",
      "domain": "Cơ khí & Làm kín",
      "symptom": "Sản phẩm bị sụt áp trên máy thử kín khí khô hoặc xuất hiện nước thấm vào khoang Thân chính sau thử ngâm nước chuẩn IPX7.",
      "s": 8,
      "o": 4,
      "d": 6,
      "rootCause": "Lực siết 6 vít Nắp trên (p27) không theo thứ tự chéo từ giữa ra ngoài gây vênh mặt ép; 2 lỗ vít cạnh trái giữ Tấm ép (p05) trên gân giữa thiếu keo chống thấm ren; rãnh keo đen viền khoang đáy p24–p25 (3 lỗ vít đáy) bị hở/khuyết keo hoặc Gioăng ép (p04) bị xoắn.",
      "prevent": "Siết chéo 6 vít Nắp trên (p27) từ cặp giữa ra 4 góc đúng mô-men chuẩn; bôi chất chống thấm ren cho 2 vít cạnh p05; kiểm soát liên tục đường keo đen viền khoang đáy p24–p25 và sàng lọc bằng thử kín khí khô vi sai trước khi thử ngâm IPX7.",
      "steps": [
        {
          "q": "Bước 1 — Khoanh vùng điểm rò bằng thử áp thấp/bọt xà phòng: Bọt khí hoặc điểm rò có xuất hiện dọc theo viền Nắp trên của buồng lăng kính không?",
          "yesResult": "Hở làm kín Nắp trên (p27): Kiểm tra độ phẳng Nắp trên, vệ sinh rãnh gioăng/keo và siết lại 6 vít Nắp trên theo thứ tự chéo từ cặp vít giữa ra 4 góc bằng tô-vít lực (tránh ép lệch Gương cầu mặt trên p02).",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra 2 lỗ vít cạnh Tấm ép (p05) & viền quang học Cụm 01: Điểm rò có nằm tại 2 lỗ vít cạnh trên gân giữa mặt trái (p05) hoặc mép tiếp giáp Thấu kính sàn (p03) / Lăng kính (p01) không?",
          "yesResult": "Rò qua 2 lỗ vít cạnh p05 hoặc Gioăng ép p04: Tháo vệ sinh ren 2 vít cạnh Tấm ép (p05), bôi keo khóa/chống thấm ren và siết cân bằng mô-men; đồng thời kiểm tra Gioăng ép (p04) có bị xoắn, lệch rãnh hoặc lỗ kim keo (pinhole) không.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra rãnh keo đen khoang đáy (p24–p25) & Bệ nút bấm (p30): Điểm rò có xuất hiện dọc khe Cụm nắp đáy (3 vít đáy) hoặc quanh Bệ nút bấm không?",
          "yesResult": "Hở làm kín khoang đáy p24–p25 hoặc Bệ nút p30: Tháo kiểm tra mặt phẳng lắp Cụm nắp đáy (p25), xử lý ba-via 3 lỗ vít đáy, bơm phủ liên tục rãnh keo đen viền khoang đáy không đứt đoạn và kiểm tra gioăng Bệ nút bấm (p30).",
          "noResult": "Chuyển kiểm tra rò vi mô qua Trục tầm hướng (FMEA #12) hoặc Nắp pin / Nắp chuyển mạch."
        }
      ],
      "partIds": [
        "p27",
        "p04",
        "p25",
        "p21",
        "p05"
      ],
      "mechKey": "kbn_ipx7_housing",
      "needsGlueVerify": false
    },
    {
      "id": "k32",
      "title": "Rơ hoặc nhảy nấc Vòng răng – Ty đẩy – Lò xo ty đẩy làm bước chỉnh vượt 0,7 phút góc",
      "domain": "Cơ khí & Làm kín",
      "symptom": "Khi dùng tua-vít xoay Vòng răng hướng/tầm (P/L, X), cảm giác nấc click bị mờ, trượt 2 nấc liền nhau hoặc đo bước dịch chuyển thực tế vượt giới hạn < 0,7 phút góc/nấc.",
      "s": 8,
      "o": 5,
      "d": 5,
      "rootCause": "Răng định vị trên Vòng răng bị mòn hoặc gia công sai bước; đầu Ty đẩy bị cùn/sứt; Lò xo ty đẩy yếu hoặc kẹt mạt; hoặc rãnh vặn tua-vít trên Vòng răng bị toét do dùng đầu tua-vít không vừa.",
      "prevent": "Kiểm tra bước răng Vòng răng và lực nén Lò xo ty đẩy trước lắp Cụm 03; dùng đúng cỡ đầu tua-vít phẳng vừa khít rãnh Vòng răng khi căn chỉnh tại xưởng.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra cảm giác nấc trên cả 2 Vòng răng: Xoay từng nấc chậm và đo dịch chuyển trên ống chuẩn trực, góc dịch chuyển mỗi nấc có vượt 0,7 phút góc hoặc bị trượt không đều không?",
          "noResult": "Bước chỉnh đạt chuẩn (< 0,7 phút góc): Kiểm tra lại bảng quy đổi mục tiêu tại trạm KCS.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra Ty đẩy & Lò xo ty đẩy: Tháo Vòng răng kiểm tra đầu Ty đẩy và Lò xo ty đẩy, lò xo có bị ngắn/yếu hoặc kẹt bụi mỡ khô trong lỗ không?",
          "yesResult": "Lỗi bộ định vị nấc Ty đẩy: Vệ sinh lỗ lắp Ty đẩy, thay Lò xo ty đẩy đúng lực và thay Ty đẩy nếu đầu bị mòn phẳng.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra biên dạng Vòng răng & bước ren Trục tầm hướng: Soi kiểm tra các rãnh răng trên Vòng răng và độ rơ ren Trục tầm hướng, có bị mòn hoặc sai bước không?",
          "yesResult": "Lỗi gia công Vòng răng / Trục tầm hướng: Thay cặp Vòng răng – Trục tầm hướng đạt dung sai và kiểm tra lại lô gia công cơ khí.",
          "noResult": "Kiểm tra độ rơ dọc trục của Con trượt hướng và Con trượt tầm 1–2."
        }
      ],
      "partIds": [
        "p17",
        "p19",
        "p20",
        "p18"
      ],
      "mechKey": "kbn_mech_sliders",
      "needsGlueVerify": false
    },
    {
      "id": "k33",
      "title": "Tự bật, kẹt phím hoặc nhảy mức sáng bất thường trên Mạch nút bấm (9 mức sáng)",
      "domain": "Điện tử & Nguồn LED",
      "symptom": "Kính tự bật, tự tăng/giảm mức sáng trong 9 nấc khi chạm vỏ Thân chính hoặc phím bấm trong Bệ nút bấm bị kẹt, phản hồi chậm, bấm 1 lần nhảy 2–3 mức.",
      "s": 8,
      "o": 4,
      "d": 6,
      "rootCause": "Nhiễu tĩnh điện (ESD) tác động vào chân đầu vào Mạch điều khiển từ Mạch nút bấm; gioăng/mũ cao su trong Bệ nút bấm bị cấn lệch; hoặc tiếp điểm nút bấm bị dội phím (contact bounce) vượt thời gian lọc.",
      "prevent": "Bổ sung bảo vệ ESD và kiểm soát trở kháng kéo lên trên Mạch nút bấm; kiểm tra độ đồng tâm lắp Bệ nút bấm và lực nhấn phím bằng dưỡng trước khi đóng vỏ.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra cơ khí Bệ nút bấm: Nhấn thử phím nhiều lần, hành trình phím có bị kẹt sâu, lệch tâm hoặc đàn hồi chậm không?",
          "yesResult": "Lỗi lắp ráp cơ khí Bệ nút bấm: Tháo kiểm tra độ đồng tâm mũ nút, gioăng làm kín Bệ nút bấm và khoảng hở tới công tắc trên Mạch nút bấm.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra dội phím & sạch bề mặt Mạch nút bấm: Nhấn chậm từng nhịp qua đủ 9 mức sáng, có bị nhảy cóc 2 nấc hoặc dính phím không?",
          "yesResult": "Lỗi tiếp điểm Mạch nút bấm hoặc dư flux/keo phủ: Rửa sạch Mạch nút bấm hoặc thay công tắc phím đạt chuẩn lực nhấn.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra nhiễu tĩnh điện ESD: Chạm nguồn phóng tĩnh điện mô phỏng nhẹ lên Thân chính, mạch có tự bật hoặc tự đổi mức sáng không?",
          "yesResult": "Thiếu chống nhiễu ESD trên Mạch nút bấm / Mạch điều khiển: Kiểm tra tụ lọc chống nhiễu, linh kiện TVS bảo vệ và đường tiếp mass giữa mạch với Thân chính.",
          "noResult": "Kiểm tra firmware chống dội phím (debounce) trên Mạch điều khiển."
        }
      ],
      "partIds": [
        "p08",
        "p30",
        "p06"
      ],
      "mechKey": "mech_seal",
      "needsGlueVerify": false
    },
    {
      "id": "k34",
      "title": "Lệch bước sóng (650±15 nm) hoặc suy giảm độ sáng dấu ngắm ở dải nhiệt -20°C đến 50°C",
      "domain": "Điện tử & Nguồn LED",
      "symptom": "Khi thử nghiệm trong buồng nhiệt ở ngưỡng làm việc -20°C hoặc +50°C, dấu ngắm đỏ mờ đi rõ rệt, không còn tương phản tốt hoặc sụt sáng nhanh ở mức sáng 6.",
      "s": 8,
      "o": 4,
      "d": 6,
      "rootCause": "Pin AA thông thường sụt áp mạnh dưới 1,2 VDC ở nhiệt độ âm (-20°C); hiệu suất lượng tử chip LED giảm mạnh và dịch bước sóng ra khỏi dải phản xạ 650±15 nm ở +50°C; hoặc mạch ổn dòng trôi theo nhiệt.",
      "prevent": "Thử nghiệm dùng đúng loại pin AA chuẩn quân sự/Lithium-Alkaline theo quy định; sàng lọc chip LED theo dải 650±15 nm và thử nhiệt ổn định quang thông ở -20°C và +50°C.",
      "steps": [
        {
          "q": "Bước 1 — Tách biệt lỗi pin AA và lỗi Mạch LED ở -20°C: Khi thử lạnh -20°C, đo điện áp trực tiếp trên 2 cực pin AA có tụt xuống dưới 1,2 VDC không?",
          "yesResult": "Sụt áp nguồn pin AA ở nhiệt độ âm: Sử dụng đúng chủng loại pin AA làm việc được ở -20°C và kiểm tra điện trở tiếp xúc trong Ống lót pin.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra độ ổn định dòng ở +50°C: Đo dòng qua Mạch LED ở +25°C và +50°C (cấp nguồn ngoài chuẩn 1,5 VDC), dòng có bị trôi giảm > 10% không?",
          "yesResult": "Mạch ổn dòng trên Mạch điều khiển trôi theo nhiệt: Thay linh kiện điện trở/IC ổn dòng có hệ số nhiệt thấp đạt chuẩn công nghiệp/quân sự.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra dịch bước sóng LED vs lớp phủ Gương cầu: Nếu dòng ổn định nhưng nhìn qua kính vẫn mờ hẳn ở +50°C, chip LED có dịch bước sóng khỏi đỉnh phản xạ 650±15 nm không?",
          "yesResult": "Lệch phổ phát xạ LED với lớp phủ Cụm 01: Siết chặt tiêu chuẩn phân nhóm (binning) bước sóng Mạch LED quanh tâm 650 nm.",
          "noResult": "Kiểm tra hiện tượng đọng sương vi mô trên mặt Lăng kính / Gương cầu khi thay đổi nhiệt độ."
        }
      ],
      "partIds": [
        "p06",
        "p07"
      ],
      "mechKey": "kbn_ond1m_notch",
      "needsGlueVerify": false
    },
    {
      "id": "k35",
      "title": "Oxy hóa tiếp điểm Mạch cực dương / lò xo Nắp pin làm sụt áp pin AA dưới 1,2 VDC",
      "domain": "Điện tử & Nguồn LED",
      "symptom": "Lắp pin AA mới (1,5 VDC) nhưng kính báo yếu sáng, chỉ hoạt động ở mức thấp hoặc nhanh tắt khi chuyển lên mức sáng cao (mức 7–9).",
      "s": 7,
      "o": 5,
      "d": 5,
      "rootCause": "Bề mặt tiếp điểm Mạch cực dương hoặc lò xo trên Nắp pin bị oxy hóa trong môi trường ẩm 100% RH; dính mồ hôi tay khi lắp không đeo găng; hoặc ren Nắp pin bẩn làm tăng điện trở hồi mass qua Thân chính.",
      "prevent": "Bảo quản Nắp pin và Mạch cực dương có giấy chống oxy hóa; đeo găng sạch khi lắp; đo kiểm điện trở tiếp xúc vòng nguồn bằng phương pháp 4 dây (milliohm).",
      "steps": [
        {
          "q": "Bước 1 — Đo sụt áp có tải tại mức sáng 9: Bật mức sáng cao nhất (dòng gần 30 mA), đo điện áp trực tiếp trên Mạch điều khiển có tụt thấp hơn > 0,15V so với điện áp đo trên viên pin AA không?",
          "noResult": "Đường tiếp xúc nguồn đạt chuẩn: Kiểm tra lại tình trạng pin AA hoặc Mạch điều khiển.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra trực quan Mạch cực dương & lò xo Nắp pin: Soi vào đáy Ống lót pin và trong Nắp pin, có vết xỉn màu, ố xanh/trắng hoặc cặn bẩn trên tiếp điểm không?",
          "yesResult": "Oxy hóa tiếp điểm nguồn: Làm sạch tiếp điểm bằng dung dịch chuyên dụng, thay lò xo Nắp pin / Mạch cực dương mạ đạt chuẩn chống oxy hóa.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra đường hồi mass qua ren Nắp pin & Thân chính: Đo điện trở giữa lò xo Nắp pin và mặt tiếp mass Thân chính, điện trở có vượt 0,3 Ω không?",
          "yesResult": "Mất tiếp xúc mass do lớp mạ Anodize cách điện ở mặt tì Nắp pin: Kiểm tra vùng chừa mạ tiếp mass theo bản vẽ thiết kế Thân chính và Nắp pin.",
          "noResult": "Kiểm tra mối hàn dây dẫn từ Mạch cực dương về Mạch điều khiển."
        }
      ],
      "partIds": [
        "p10",
        "p28",
        "p24"
      ],
      "mechKey": "kbn_boost_650nm",
      "needsGlueVerify": false
    },
    {
      "id": "k36",
      "title": "Bong rộp hoặc nứt màng keo phủ bảo vệ mạch (Conformal Coating) khi thử sốc nhiệt âm",
      "domain": "Điện tử & Nguồn LED",
      "symptom": "Soi bo mạch dưới đèn UV sau thử sốc nhiệt âm độ thấy màng keo phủ bị phồng trắng, bong tách khỏi bề mặt PCB hoặc nứt chân linh kiện.",
      "s": 7,
      "o": 4,
      "d": 5,
      "rootCause": "Phủ keo quá dày đọng vũng quanh chân linh kiện, chưa sấy tách ẩm bo mạch trước khi phủ, hoặc còn tồn dư flux chưa rửa sạch.",
      "prevent": "Rửa sạch flux, sấy tách ẩm PCB 60°C trước phủ và kiểm chiều dày màng phủ đồng đều dưới đèn UV 365nm.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra chiều dày màng phủ dưới đèn UV: Vùng bị nứt/bong có phải là chỗ keo phủ quá dày tạo vũng quanh chân IC không?",
          "yesResult": "Màng keo quá dày co giãn nhiệt mạnh gây nứt rạn ở nhiệt độ âm. Xử lý: Điều chỉnh độ nhớt/tốc độ quét phủ để giữ màng phủ mỏng đều 25–75 micron.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra vệ sinh & sấy trước phủ: Bo mạch đã qua bước rửa IPA sạch flux và sấy tách ẩm 60°C trước khi phủ chưa?",
          "noResult": "Hơi ẩm và cặn flux dưới màng keo gây phồng rộp bong tách. Xử lý: Áp dụng quy trình PCB Pre-Bake bắt buộc trước khi phủ.",
          "yesResult": "Kiểm tra hạn sử dụng và dải nhiệt độ làm việc âm độ của loại keo phủ đang dùng."
        }
      ],
      "partIds": [
        "p06",
        "p07"
      ],
      "mechKey": "prism_stress_uv",
      "needsGlueVerify": false
    },
    {
      "id": "k37",
      "title": "Biến dạng ảnh hoặc sai độ phóng đại (1±0,05 lần) do lực ép Gioăng ép & Tấm ép Cụm 01",
      "domain": "Quang học & Chuẩn trực",
      "symptom": "Nhìn xuyên qua kính ngắm thấy hình ảnh mục tiêu bị méo biên nhẹ, gợn sóng hoặc tỷ lệ phóng đại lệch khỏi giới hạn cho phép 1±0,05 lần.",
      "s": 7,
      "o": 4,
      "d": 5,
      "rootCause": "Siết lệch lực giữa 2 vít cạnh trái Tấm ép (p05) lên Lăng kính (p01), siết lệch 6 vít Nắp trên (p27) gây ứng suất xuống Gương cầu mặt trên (p02), hoặc Gioăng ép (p04) nén không đều dưới Thấu kính sàn nằm ngang (p03); hoặc phôi quang đầu vào sai bán kính cong.",
      "prevent": "Kiểm tra 100% phôi Thấu kính (p03) và Gương cầu (p02) bằng bảng lưới kẻ ô (Distortion Grid) trước lắp; siết cân bằng mô-men 2 vít cạnh Tấm ép (p05), siết chéo 6 vít Nắp trên (p27) từ cặp giữa ra 4 góc và kiểm soát độ cứng Shore của Gioăng ép (p04).",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra bằng bảng lưới kẻ ô (Distortion Grid): Soi KBN-M1 qua bảng lưới chuẩn ở khoảng cách quy định, các đường thẳng biên có bị uốn cong hoặc tỷ lệ kích thước lệch quá ±5% (ngoài 1±0,05x) không?",
          "noResult": "Quang học đạt chuẩn độ phóng đại và độ phẳng ảnh.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra ảnh hưởng lực ép Tấm ép cạnh (p05) & Nắp trên (p27): Nới đều 2 vít cạnh trái Tấm ép (p05) và 6 vít Nắp trên (p27) rồi soi lại qua bảng lưới, hiện tượng méo ảnh có giảm rõ rệt không?",
          "yesResult": "Biến dạng kính do ứng suất lắp ráp: Kiểm tra độ phẳng bệ tựa trong Thân chính, thay Gioăng ép (p04) đúng độ cứng, siết cân bằng 2 vít cạnh Tấm ép (p05) và siết chéo 6 vít Nắp trên (p27) từ cặp giữa ra 4 góc đúng mô-men.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Cô lập lỗi phôi Thấu kính / Gương cầu / Lăng kính: Tháo kiểm tra riêng từng chi tiết Cụm 01 qua bảng lưới, chi tiết nào gây méo hình?",
          "yesResult": "Sai dung sai gia công phôi quang học đầu vào: Khoanh vùng lô Thấu kính / Gương cầu / Lăng kính lỗi để thay thế.",
          "noResult": "Kiểm tra độ đồng đều màng keo dán mặt ghép Lăng kính."
        }
      ],
      "partIds": [
        "p04",
        "p05",
        "p01",
        "p02",
        "p03",
        "p27"
      ],
      "mechKey": "kbn_optics_30m",
      "needsGlueVerify": false
    },
    {
      "id": "k38",
      "title": "Suy giảm tương phản dấu ngắm ngoài trời nắng do lệch lớp phủ 650±15 nm trên Cụm 01",
      "domain": "Quang học & Chuẩn trực",
      "symptom": "Trong phòng tối dấu ngắm sáng rõ nhưng khi đưa ra ngoài trời nắng gắt ở mức sáng cao nhất (mức 9), dấu ngắm rất khó nhìn dù dòng cấp Mạch LED vẫn đạt gần 30 mA.",
      "s": 8,
      "o": 4,
      "d": 5,
      "rootCause": "Đỉnh phản xạ của lớp phủ trên Gương cầu / Lăng kính lệch khỏi bước sóng phát xạ 650±15 nm của chip LED; lắp ngược mặt phủ; hoặc tỷ lệ truyền qua ánh sáng nền quá cao làm mất tương phản.",
      "prevent": "Đo kiểm nhanh tỷ lệ truyền qua và phản xạ tại dải 650±15 nm cho lô Gương cầu & Lăng kính đầu vào; đánh dấu chiều mặt phủ chuẩn trước khi lắp Cụm 01.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra dòng & quang thông Mạch LED ở mức sáng 9: Đo dòng Mạch LED ở mức 9 (tại 1,5 VDC) có đạt đúng thiết kế (≤ 30 mA) và chip LED có sáng mạnh bình thường không?",
          "noResult": "Suy giảm do Cụm 02: Kiểm tra lại điện áp pin AA, Mạch điều khiển và hiệu suất chip LED.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra đúng chiều mặt phủ Gương cầu / Lăng kính: So sánh độ phản xạ ánh đỏ trên mặt kính với mẫu chuẩn Golden Sample, ánh đỏ có yếu hẳn hoặc lọt ngược ra phía trước nhiều không?",
          "yesResult": "Lắp ngược mặt phủ hoặc lỗi lớp phủ phản xạ 650±15 nm: Tháo kiểm tra chiều lắp Cụm 01 và đo phổ truyền qua lô kính.",
          "noNext": 2
        },
        {
          "q": "Bước 3 — Kiểm tra sự khớp phổ LED – lớp phủ: Đổi thử một Mạch LED chuẩn bước sóng đúng tâm 650 nm, độ tương phản ngoài trời nắng có tăng rõ rệt không?",
          "yesResult": "Lệch bước sóng lô Mạch LED ra sát biên 650±15 nm: Thực hiện phân nhóm (binning) bước sóng LED đầu vào.",
          "noResult": "Kiểm tra hiện tượng mờ/ố lớp phủ AR trên mặt Lăng kính và Thấu kính."
        }
      ],
      "partIds": [
        "p01",
        "p02",
        "p07"
      ],
      "mechKey": "kbn_ond1m_notch",
      "needsGlueVerify": false
    },
    {
      "id": "k39",
      "title": "Nhiễu kết quả thử rung xóc do đồ gá kẹp trên bàn rung bị cộng hưởng phụ",
      "domain": "Kiểm định & KCS",
      "symptom": "Sản phẩm đạt chuẩn bình thường nhưng đột ngột hỏng hàng loạt khi thử trên một vị trí cố định của bàn rung xóc.",
      "s": 7,
      "o": 4,
      "d": 6,
      "rootCause": "Vít kẹp đồ gá xuống bàn rung bị lỏng tạo va đập thứ cấp (chattering), hoặc đồ gá quá dài/mỏng sinh cộng hưởng khuếch đại gia tốc gấp nhiều lần ngưỡng thử.",
      "prevent": "Dùng đồ gá khối cứng vững chống cộng hưởng, siết lực chuẩn và gắn cảm biến gia tốc kiểm chứng ngay sát vị trí kẹp kính ngắm.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra vị trí gắn cảm biến gia tốc (Accelerometer): Cảm biến phản hồi đang gắn trên mặt bàn rung hay gắn sát đồ gá kẹp sản phẩm?",
          "noResult": "Cộng hưởng của đồ gá có thể khuếch đại lực xóc vượt xa chuẩn thiết kế mà bàn rung không biết. Xử lý: Gắn thêm cảm biến kiểm chứng trực tiếp lên khối gá.",
          "yesNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra tiếng gõ lạ & dấu mực vít kẹp gá: Khi chạy rung có nghe tiếng lạch cạch kim loại tại khớp nối đồ gá không?",
          "yesResult": "Lỏng vít giữ đồ gá gây va đập thứ cấp phá hủy sản phẩm. Xử lý: Siết lực chuẩn và chấm mực chứng kiến (Torque Seal) trên toàn bộ ốc gá bàn rung.",
          "noResult": "Lỗi thực sự nằm ở thiết kế/lắp ráp sản phẩm — quay về nhánh chẩn đoán trôi điểm ngắm (k3)."
        }
      ],
      "partIds": [
        "p24",
        "p25"
      ],
      "mechKey": "kcs_env",
      "needsGlueVerify": false
    },
    {
      "id": "k40",
      "title": "Báo lỗi rò giả trên máy thử kín IPX7 / khí khô do sản phẩm chưa cân bằng nhiệt độ",
      "domain": "Kiểm định & KCS",
      "symptom": "Sản phẩm vừa lấy ra từ lò sấy keo hoặc tủ nhiệt đưa ngay vào máy thử sụt áp báo rò, nhưng để nguội 15 phút đo lại thì kín tuyệt đối.",
      "s": 6,
      "o": 6,
      "d": 4,
      "rootCause": "Khi vỏ kính ngắm còn ấm hơn nhiệt độ buồng thử, không khí bên trong nguội dần co thể tích làm tụt áp suất giả giống hệt hiện tượng rò khí.",
      "prevent": "Bắt buộc qua trạm quạt đối lưu cân bằng nhiệt 10 phút trước khi đưa vào máy thử kín IPX7 / khí khô.",
      "steps": [
        {
          "q": "Bước 1 — Kiểm tra nhiệt độ thân vỏ bằng súng đo nhiệt hồng ngoại: Thân vỏ có chênh lệch quá ±2°C so với nhiệt độ phòng thử kín không?",
          "yesResult": "Sụt áp giả do co giãn nhiệt không khí trong buồng thử. Xử lý: Đặt sản phẩm lên trạm quạt cân bằng nhiệt 10 phút rồi đo lại.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra máy thử bằng mẫu chuẩn không rò (Master Solid Plug): Máy có giữ áp ổn định tuyệt đối không?",
          "noResult": "Bản thân đường ống hoặc gioăng buồng thử của máy đang bị rò. Xử lý: Kiểm tra độ nhạy máy bằng bộ Calibrated Leak Master mỗi đầu ca.",
          "yesResult": "Sản phẩm thực sự bị rò khí — chuyển sang nhánh chẩn đoán rò trục nút chỉnh (k12) hoặc rò mép cửa sổ (k31)."
        }
      ],
      "partIds": [
        "p24",
        "p25"
      ],
      "mechKey": "kbn_boost_650nm",
      "needsGlueVerify": false
    },
    {
      "id": "k41",
      "title": "Suy giảm tầm quan sát đêm hoặc lóa quầng khi ghép đồng bộ kính nhìn đêm ÔNĐ-1M (600–900 nm)",
      "domain": "Quang học & Chuẩn trực",
      "symptom": "Khi lắp KBN-M1 đồng bộ với kính nhìn đêm ÔNĐ-1M, ảnh mục tiêu ban đêm bị tối mạnh, giảm độ tương phản hoặc xuất hiện quầng lóa quanh dấu ngắm đỏ 650 nm.",
      "s": 9,
      "o": 5,
      "d": 5,
      "rootCause": "Lớp phủ bán phản xạ băng rộng trên Lăng kính (p01) / Gương cầu (p02) suy hao mạnh dải cận hồng ngoại 700–900 nm của ÔNĐ-1M, hoặc mức sáng LED 650 nm quá cao gây bão hòa ống khuếch đại ảnh đêm.",
      "prevent": "Đo kiểm phổ truyền qua T(%) tại 700–900 nm trên cụm quang đầu vào; định hướng nâng cấp màng lọc Narrow-Notch PA2 (R > 95% @ 650 nm, T > 85–90% @ 700–900 nm).",
      "partIds": [
        "p01",
        "p02",
        "p03"
      ],
      "mechKey": "kbn_ond1m_notch",
      "needsGlueVerify": false,
      "steps": [
        {
          "q": "Bước 1 — Hạ độ sáng dấu ngắm xuống mức 1–2 khi nhìn qua ÔNĐ-1M: Hiện tượng quầng lóa có giảm rõ rệt không?",
          "yesResult": "Dòng LED ở mức thấp vẫn vượt ngưỡng nhạy đêm của ÔNĐ-1M: Hiệu chuẩn lại thang PWM mức 1–2 trên Mạch điều khiển (p06) hoặc bổ sung chế độ tương thích đêm (PA1).",
          "noNext": 1
        },
        {
          "q": "Bước 2 — So sánh độ sáng nền mục tiêu qua kính và ngoài kính bằng ÔNĐ-1M: Nền ảnh qua kính có bị tối đi rõ rệt không?",
          "yesResult": "Suy hao truyền qua cận hồng ngoại tại Cụm 01 (p01, p02, p03): Đưa mẫu lên quang phổ kế đo đường truyền qua 600–900 nm để sàng lọc lớp phủ và lập phương án màng Narrow-Notch (PA2).",
          "noResult": "Kiểm tra độ sạch mặt kính (dầu, sương) và độ đồng trục gá lắp giữa KBN-M1 và ÔNĐ-1M trên ray Picatinny (p25)."
        }
      ]
    },
    {
      "id": "k42",
      "title": "Lọt ẩm IPX7, kẹt hoặc rách màng cao su tại Bệ nút bấm (p30) & Mạch nút bấm (p08)",
      "domain": "Cơ khí & Làm kín",
      "symptom": "Nút chỉnh 9 mức sáng bên hông trái bị nặng, kẹt cứng, phản hồi mờ hoặc có dấu hiệu lọt nước vào khoang điện tử sau thử ngâm IPX7.",
      "s": 8,
      "o": 5,
      "d": 5,
      "rootCause": "Màng cao su che phím trên Bệ nút bấm (p30) bị lão hóa/rách mép, lắp lệch tâm so với phím nhấn trên Mạch nút bấm (p08), hoặc rãnh ép gioăng không đồng đều lực.",
      "prevent": "Kiểm tra độ đàn hồi màng cao su p30, căn đồng tâm p30–p08 bằng dưỡng định vị và thử kín khí vi sai trước khi giao KCS.",
      "partIds": [
        "p30",
        "p08",
        "p24"
      ],
      "mechKey": "kbn_ipx7_housing",
      "needsGlueVerify": false,
      "steps": [
        {
          "q": "Bước 1 — Soi phóng đại mép màng cao su trên Bệ nút bấm (p30): Có vết nứt chân chim, rách mép hoặc hở khe quanh vành ép không?",
          "yesResult": "Hỏng màng làm kín Bệ nút bấm (p30): Thay mới màng cao su p30 đạt chuẩn nhiệt -20..+50°C và kiểm tra lại độ phẳng mặt tựa trên Thân chính (p24).",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Tháo kiểm tra hành trình nhấn trực tiếp lên phím SMD của Mạch nút bấm (p08): Phím có nảy dứt khoát không?",
          "yesResult": "Lệch tâm cơ khí giữa Bệ nút bấm (p30) và Mạch nút bấm (p08): Căn chỉnh lại vị trí lắp bo p08 và lực siết bệ p30.",
          "noResult": "Hỏng công tắc phím trên Mạch nút bấm (p08): Thay thế phím nhấn kín bụi/ẩm hoặc hợp nhất lên bo đơn PA1."
        }
      ]
    },
    {
      "id": "k43",
      "title": "Kẹt đồng tâm Bệ ngoài (p11) – Bệ kính vạch (p13) hoặc mỏi Lò xo tầm (p14) sau xung giật 500 g",
      "domain": "Cơ khí & Làm kín",
      "symptom": "Khi xoay núm chỉnh tầm/hướng xuất hiện điểm sượng, độ trễ phản hồi (backlash) lớn hoặc trôi điểm ngắm sau bắn thử xung giật dọc trục (mục tiêu 500 g).",
      "s": 9,
      "o": 5,
      "d": 5,
      "rootCause": "Khe hở lắp ghép giữa Bệ ngoài (p11) và Bệ kính vạch (p13) có ba-via/lệch vuông góc, hoặc Lò xo tầm (p14) bị giảm độ cứng sau nén liên tục khiến cụm con trượt không hồi sát mặt tựa.",
      "prevent": "Đo độ đồng tâm p11–p13, sàng lọc lực đàn hồi Lò xo tầm (p14) trước lắp và kiểm tra lặp lại Box-Test sau thử xung giật.",
      "partIds": [
        "p11",
        "p13",
        "p14",
        "p22"
      ],
      "mechKey": "kbn_mech_sliders",
      "needsGlueVerify": false,
      "steps": [
        {
          "q": "Bước 1 — Thực hiện Box-Test 4 góc (±10 MOA): Dấu ngắm có bị trễ 2–3 nấc đầu khi đảo chiều xoay không?",
          "yesResult": "Mất lực ép hồi vị của Lò xo tầm (p14) hoặc Tấm ép chữ L (p22): Thay Lò xo tầm p14 đúng độ cứng chuẩn và kiểm tra độ phẳng Tấm ép chữ L p22.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra dịch chuyển Bệ kính vạch (p13) trong lỗ Bệ ngoài (p11): Có hiện tượng bó kẹt cục bộ khi gần biên ±15 MOA không?",
          "yesResult": "Sai dung sai đồng tâm hoặc ba-via giữa Bệ ngoài (p11) và Bệ kính vạch (p13): Rà sạch ba-via, kiểm tra bằng dưỡng đồng tâm và bôi trơn mỡ chịu nhiệt -20..50°C.",
          "noResult": "Kiểm tra lại độ chặt của Cụm kẹp ray (p25) trên ray Picatinny vũ khí."
        }
      ]
    },
    {
      "id": "k44",
      "title": "Đứt mối hàn dây dẫn hoặc lỏng chân cắm liên bo giữa 5 bo mạch rời (p06–p10) khi rung 10–150 Hz / sốc 500 g",
      "domain": "Điện tử & Nguồn LED",
      "symptom": "Thiết bị mất nguồn đột ngột, không chỉnh được độ sáng hoặc mất 1–2 chế độ dấu ngắm sau thử rung cơ học 10–150 Hz hoặc bắn thử liên thanh.",
      "s": 9,
      "o": 4,
      "d": 6,
      "rootCause": "Kiến trúc hiện hữu dùng 5 bo mạch rời (p06, p07, p08, p09, p10) liên kết bằng dây dẫn và cụm chân cắm đứng; dưới gia tốc giật lớn, gốc dây không được giảm tải rung dễ mỏi gãy đồng hoặc oxy hóa chân cắm.",
      "prevent": "Cố định gốc dây bằng keo RTV trung tính (chống rung mỏi) ở sản xuất hiện tại; giải quyết triệt để bằng PA1 hợp nhất 5 bo thành 1 PCB duy nhất.",
      "partIds": [
        "p06",
        "p07",
        "p08",
        "p09",
        "p10"
      ],
      "mechKey": "elec_solder",
      "needsGlueVerify": false,
      "steps": [
        {
          "q": "Bước 1 — Đo thông mạch từ Mạch cực dương (p10) tới chân cấp nguồn của Mạch điều khiển (p06) khi gõ nhẹ thân kính: Điện trở có nhảy chập chờn không?",
          "yesResult": "Lỏng hoặc gãy ngầm dây nguồn p10–p06: Hàn lại dây mềm nhiều sợi chịu rung và cố định gốc dây bằng RTV trung tính.",
          "noNext": 1
        },
        {
          "q": "Bước 2 — Kiểm tra cụm chân cắm đứng và dây nối từ p06 sang Mạch LED (p07), Mạch nút bấm (p08) và Công tắc (p09): Có chân cắm lỏng hoặc nứt thiếc hàn không?",
          "yesResult": "Mỏi mối hàn/chân cắm liên bo do rung 10–150 Hz: Gia cố lại toàn bộ mối nối, và ưu tiên lộ trình PA1 hợp nhất 1 PCB duy nhất để triệt tiêu dây nối.",
          "noResult": "Kiểm tra lỗi linh kiện SMD nứt trên bo Mạch điều khiển (p06)."
        }
      ]
    }
  ],
  "science": {
    "kbn_optics_30m": {
      "title": "Quang học Cụm 01 (Gương cầu – Lăng kính ghép), 4 chế độ dấu ngắm & Tàng hình 30 m",
      "formula": "λ_LED = 650 ± 15 nm  |  Thị sai < 2′  |  Lộ đỏ (mức 3) ≥ 30 m",
      "whyProblem": "KBN-M1 dùng hệ phản xạ gồm Gương cầu, Lăng kính khối, Thấu kính kết hợp Gioăng ép và Tấm ép. Nếu lớp phủ chọn lọc lệch bước sóng 650±15 nm, lắp ngược mặt phủ hoặc rò sáng tạp quanh Bệ kính vạch, ánh đỏ sẽ lọt về phía trước (lộ mục tiêu ở khoảng cách < 30 m tại mức sáng 3) đồng thời giảm mạnh tương phản ngoài trời nắng.",
      "whySolution": "Sàng lọc tỷ lệ truyền qua/phản xạ ở dải 650±15 nm, đánh dấu chiều mặt phủ chuẩn, che kín ánh sáng tạp quanh Bệ kính vạch và kiểm định 100% độ đồng tâm 4 chế độ dấu ngắm cùng hộp kiểm suy hao tương đương 30 m tại mức sáng 3.",
      "caption": "Sơ đồ đường tia Cụm 01 KBN-M1: Phản xạ chọn lọc 650 nm về mắt xạ thủ và chặn rò sáng đỏ về phía trước 30 m",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"620\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e3a5f\"/>\n            <text x=\"320\" y=\"30\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"12\" font-weight=\"700\">CỤM 01 KBN-M1: GƯƠNG CẦU + LĂNG KÍNH KHỐI + BỆ KÍNH VẠCH (4 CHẾ ĐỘ)</text>\n            <rect x=\"42\" y=\"112\" width=\"76\" height=\"36\" rx=\"5\" fill=\"#1e293b\" stroke=\"#f87171\"/>\n            <text x=\"80\" y=\"128\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\" font-weight=\"700\">Mạch LED</text>\n            <text x=\"80\" y=\"141\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"9\">650±15 nm</text>\n            <rect x=\"145\" y=\"116\" width=\"52\" height=\"28\" rx=\"4\" fill=\"#1e293b\" stroke=\"#60a5fa\"/>\n            <text x=\"171\" y=\"133\" text-anchor=\"middle\" fill=\"#93c5fd\" font-size=\"9.5\">Kính vạch</text>\n            <polygon points=\"245,58 345,58 345,148 245,148\" fill=\"rgba(56,189,248,0.16)\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n            <line x1=\"245\" y1=\"58\" x2=\"345\" y2=\"148\" stroke=\"#38bdf8\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n            <text x=\"295\" y=\"75\" text-anchor=\"middle\" fill=\"#7dd3fc\" font-size=\"10\" font-weight=\"700\">Lăng kính</text>\n            <path d=\"M385,56 Q408,103 385,150\" fill=\"none\" stroke=\"#34d399\" stroke-width=\"3.5\"/>\n            <text x=\"418\" y=\"74\" text-anchor=\"start\" fill=\"#6ee7b7\" font-size=\"10\" font-weight=\"700\">Gương cầu</text>\n            <text x=\"418\" y=\"88\" text-anchor=\"start\" fill=\"#94a3b8\" font-size=\"9\">Phủ chọn lọc 650nm</text>\n            <path d=\"M118 130 L295 103 L395 103\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\"/>\n            <path d=\"M395 103 L560 103\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/>\n            <text x=\"530\" y=\"92\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\" font-weight=\"700\">Mắt xạ thủ</text>\n            <text x=\"530\" y=\"120\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"9.5\">Chặn lọt đỏ &lt;30m (mức 3)</text>\n            <text x=\"320\" y=\"168\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-size=\"10\">Độ phóng đại 1±0,05x • Thị sai &lt; 2 phút góc • Cố định bằng Gioăng ép &amp; Tấm ép đồng đều</text>\n          </svg>"
    },
    "kbn_mech_sliders": {
      "title": "Cơ học Cụm 03: Con trượt tầm 1–2, Vòng răng – Ty đẩy (< 0,7′) & Tấm ép chữ L",
      "formula": "1 nấc Vòng răng < 0,7′ (~20,4 mm @ 100 m)  |  Phạm vi: ±15′",
      "whyProblem": "Khác với các kính ngắm dùng turret nhô cao, Cụm 03 KBN-M1 gồm Cụm hướng và Cụm tầm lồng trong Bệ ngoài với Con trượt hướng, Con trượt tầm 1 & 2, Bệ kính vạch, Vòng răng phẳng, Ty đẩy, Lò xo ty đẩy và Tấm ép chữ L. Sai khe hở trượt, cong Tấm ép chữ L hoặc yếu Lò xo tầm hướng sẽ làm bước chỉnh vượt 0,7 phút góc và trôi tâm sau rung xóc.",
      "whySolution": "Kiểm soát dung sai lắp ghép Con trượt tầm 1–2 và độ phẳng Tấm ép chữ L bằng dưỡng Go/No-Go, đo lực đàn hồi Lò xo tầm/tầm hướng và bắt buộc đặt tâm cơ khí (Mechanical Zero) trước khi lắp Cụm 01.",
      "caption": "Sơ đồ truyền lực Cụm 03 KBN-M1: Vòng răng phẳng – Ty đẩy tạo nấc < 0,7′ dẫn động Con trượt và Bệ kính vạch",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"620\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e3a5f\"/>\n            <text x=\"320\" y=\"30\" text-anchor=\"middle\" fill=\"#60a5fa\" font-size=\"12\" font-weight=\"700\">CỤM 03 KBN-M1: CƠ CẤU CHỈNH TẦM – HƯỚNG (P/L, X)</text>\n            <circle cx=\"95\" cy=\"100\" r=\"32\" fill=\"#1e293b\" stroke=\"#cbd5e1\" stroke-width=\"2\"/>\n            <line x1=\"72\" y1=\"100\" x2=\"118\" y2=\"100\" stroke=\"#94a3b8\" stroke-width=\"3\"/>\n            <text x=\"95\" y=\"148\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"10\" font-weight=\"700\">Vòng răng phẳng</text>\n            <rect x=\"148\" y=\"88\" width=\"62\" height=\"24\" rx=\"4\" fill=\"#334155\" stroke=\"#38bdf8\"/>\n            <text x=\"179\" y=\"104\" text-anchor=\"middle\" fill=\"#bae6fd\" font-size=\"9.5\">Trục &amp; Ty đẩy</text>\n            <rect x=\"235\" y=\"64\" width=\"150\" height=\"72\" rx=\"6\" fill=\"rgba(59,130,246,0.16)\" stroke=\"#60a5fa\" stroke-width=\"1.8\"/>\n            <text x=\"310\" y=\"88\" text-anchor=\"middle\" fill=\"#93c5fd\" font-size=\"10.5\" font-weight=\"700\">Con trượt tầm 1 &amp; 2</text>\n            <text x=\"310\" y=\"104\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-size=\"9.5\">Con trượt hướng • Bệ kính vạch</text>\n            <text x=\"310\" y=\"122\" text-anchor=\"middle\" fill=\"#fbbf24\" font-size=\"9.5\">Giữ hướng bằng Tấm ép chữ L</text>\n            <path d=\"M405 100 L420 90 L432 110 L444 90 L456 110 L468 90 L480 100\" fill=\"none\" stroke=\"#34d399\" stroke-width=\"2.2\"/>\n            <text x=\"442\" y=\"130\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"9.5\">Lò xo tầm hướng</text>\n            <rect x=\"502\" y=\"72\" width=\"106\" height=\"56\" rx=\"6\" fill=\"#1e293b\" stroke=\"#34d399\"/>\n            <text x=\"555\" y=\"96\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"10.5\" font-weight=\"700\">&lt; 0,7′ / nấc</text>\n            <text x=\"555\" y=\"114\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-size=\"9.5\">Phạm vi ±15′</text>\n            <text x=\"320\" y=\"168\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\">Chống rơ ngược bằng lực hồi vị đồng đều của Lò xo tầm &amp; Lò xo tầm hướng trong Bệ ngoài</text>\n          </svg>"
    },
    "kbn_aa_tube": {
      "title": "Động lực học pin AA 1,2–1,5 VDC trong Ống lót pin & Tiêu thụ ≤ 30 mA / ≥ 50 giờ",
      "formula": "F_quán_tính = m_pin · a_giật  |  U = 1,2–1,5 VDC  |  I_max ≤ 30 mA",
      "whyProblem": "KBN-M1 dùng 01 pin AA đặt nằm ngang trong Ống lót pin song song trục nòng. Khi bắn loạt trên AK, STV-380, STV-215, STV-022, gia tốc giật dọc trục nén lò xo Nắp pin làm pin tách tức thời khỏi Mạch cực dương (Battery Bounce). Ngoài ra, ở điện áp thấp 1,2–1,5 VDC, chỉ cần điện trở tiếp xúc tăng vài trăm mΩ đã gây sụt áp và giảm thời gian chạy dưới mốc 50 giờ mức sáng 6.",
      "whySolution": "Kiểm soát lực nén lò xo Nắp pin, đo điện trở tiếp xúc 4 dây toàn vòng nguồn (Nắp pin – Ống lót pin – Mạch cực dương), kiểm tra dòng cực đại ≤ 30 mA và sàng lọc bằng bệ gõ xung lực dọc trục kết hợp cảm biến photodiode.",
      "caption": "Mặt cắt khoang pin AA nằm ngang của KBN-M1 và cơ chế chống tách tiếp điểm khi chịu xung giật dọc trục",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"620\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#42321a\"/>\n            <text x=\"320\" y=\"30\" text-anchor=\"middle\" fill=\"#fbbf24\" font-size=\"12\" font-weight=\"700\">KHOANG PIN AA 1,5V NẰM NGANG TRONG ỐNG LÓT PIN KBN-M1</text>\n            <rect x=\"65\" y=\"64\" width=\"460\" height=\"68\" rx=\"8\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"2\"/>\n            <rect x=\"78\" y=\"76\" width=\"38\" height=\"44\" rx=\"4\" fill=\"#334155\" stroke=\"#34d399\"/>\n            <text x=\"97\" y=\"101\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"9\" font-weight=\"700\">Cực +</text>\n            <rect x=\"128\" y=\"74\" width=\"250\" height=\"48\" rx=\"6\" fill=\"rgba(245,158,11,0.22)\" stroke=\"#fbbf24\" stroke-width=\"1.8\"/>\n            <text x=\"253\" y=\"96\" text-anchor=\"middle\" fill=\"#fde68a\" font-size=\"11\" font-weight=\"700\">01 PIN AA (1,2 – 1,5 VDC)</text>\n            <text x=\"253\" y=\"112\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-size=\"9.5\">I_max ≤ 30 mA • Mức 6 ≥ 50 giờ</text>\n            <path d=\"M382 98 L396 84 L410 112 L424 84 L438 112 L452 98\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/>\n            <rect x=\"458\" y=\"68\" width=\"54\" height=\"60\" rx=\"5\" fill=\"#334155\" stroke=\"#94a3b8\"/>\n            <text x=\"485\" y=\"101\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"9.5\" font-weight=\"700\">Nắp pin</text>\n            <path d=\"M545 98 L595 98\" stroke=\"#f87171\" stroke-width=\"2.5\"/>\n            <text x=\"572\" y=\"88\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"9.5\" font-weight=\"700\">Xung giật</text>\n            <text x=\"320\" y=\"164\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-size=\"10\">Lực lò xo Nắp pin &gt; F_quán_tính + R_tiếp_xúc thấp → Chống ngắt nguồn tức thời khi bắn loạt</text>\n          </svg>"
    },
    "kbn_ipx7_housing": {
      "title": "Làm kín IPX7 cho Cụm 04 (Nắp trên, Cụm nắp đáy, Nắp pin) & Ăn mòn TCVN 5273:2007 (ISO 1458:2002)",
      "formula": "Squeeze = (CS − G) / CS ∈ [15%, 25%]  |  IPX7  |  TCVN 5273:2007 (ISO 1458:2002)",
      "whyProblem": "KBN-M1 có kết cấu vỏ nhiều mối ghép (Nắp trên bắt đa vít trên đỉnh buồng quang, Cụm nắp đáy gá ray Picatinny, Nắp pin, Nắp chuyển mạch, Bệ nút bấm). Siết vít Nắp trên lệch thứ tự làm vênh mặt ép, trong khi trầy mạ Anodize bằng dụng cụ kim loại gây ăn mòn cục bộ không đạt TCVN 5273:2007 (ISO 1458:2002; bảng cũ in TCVN 5273:2007 (ISO 1458:2002)).",
      "whySolution": "Siết chéo đúng mô-men cho Nắp trên & Cụm nắp đáy, luồn Gioăng bằng nón trượt Delrin, vặn Nắp pin/Nắp chuyển mạch bằng khóa nhựa Delrin và sàng lọc độ kín bằng máy đo sụt áp vi sai khí khô trước khi thử ngâm nước IPX7.",
      "caption": "Các vị trí kiểm soát làm kín IPX7 trọng yếu trên vỏ Cụm 04 của KBN-M1",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"620\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"320\" y=\"30\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"12\" font-weight=\"700\">BẢN ĐỒ 5 ĐIỂM KIỂM SOÁT KÍN NƯỚC IPX7 &amp; CHỐNG ĂN MÒN CỤM 04</text>\n            <rect x=\"55\" y=\"54\" width=\"155\" height=\"44\" rx=\"6\" fill=\"#1e293b\" stroke=\"#38bdf8\"/>\n            <text x=\"132\" y=\"73\" text-anchor=\"middle\" fill=\"#7dd3fc\" font-size=\"10.5\" font-weight=\"700\">1. Nắp trên</text>\n            <text x=\"132\" y=\"88\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"9\">Siết chéo đúng mô-men</text>\n            <rect x=\"242\" y=\"54\" width=\"155\" height=\"44\" rx=\"6\" fill=\"#1e293b\" stroke=\"#34d399\"/>\n            <text x=\"319\" y=\"73\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10.5\" font-weight=\"700\">2. Nắp pin &amp; Chuyển mạch</text>\n            <text x=\"319\" y=\"88\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"9\">Nón Delrin • Nén 15–25%</text>\n            <rect x=\"430\" y=\"54\" width=\"155\" height=\"44\" rx=\"6\" fill=\"#1e293b\" stroke=\"#fbbf24\"/>\n            <text x=\"507\" y=\"73\" text-anchor=\"middle\" fill=\"#fde68a\" font-size=\"10.5\" font-weight=\"700\">3. Trục tầm hướng</text>\n            <text x=\"507\" y=\"88\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"9\">Gioăng động + Mỡ silicon</text>\n            <rect x=\"135\" y=\"114\" width=\"170\" height=\"42\" rx=\"6\" fill=\"#1e293b\" stroke=\"#c084fc\"/>\n            <text x=\"220\" y=\"132\" text-anchor=\"middle\" fill=\"#d8b4fe\" font-size=\"10.5\" font-weight=\"700\">4. Cụm nắp đáy (Ray)</text>\n            <text x=\"220\" y=\"147\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"9\">Phẳng đáy • Chống ăn mòn ren</text>\n            <rect x=\"335\" y=\"114\" width=\"170\" height=\"42\" rx=\"6\" fill=\"#1e293b\" stroke=\"#fb923c\"/>\n            <text x=\"420\" y=\"132\" text-anchor=\"middle\" fill=\"#fdba74\" font-size=\"10.5\" font-weight=\"700\">5. Gioăng ép Cụm 01</text>\n            <text x=\"420\" y=\"147\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"9\">Ép đều bởi Tấm ép</text>\n          </svg>"
    },
    "prism_bondline": {
      "title": "Cơ chế giãn nở nhiệt (CTE) & Động lực học màng keo quang học",
      "formula": "ΔL = L₀ · (α_Al − α_Kính) · ΔT",
      "whyProblem": "Hợp kim nhôm thân vỏ giãn nở nhiệt mạnh hơn thủy tinh quang học khoảng 3 lần (α_Al ≈ 23 ppm/°C so với α_Kính ≈ 7 ppm/°C). Khi lớp keo quá mỏng (<0.05mm), lẫn bọt khí hoặc bề mặt nhôm còn ẩm/bóng, chênh lệch độ giãn nở sinh ra ứng suất cắt cực lớn làm bong tách lớp (delamination) hoặc nứt chậm khối lăng kính.",
      "whySolution": "Duy trì màng keo đàn hồi đồng đều 0.10–0.20mm (bằng cữ spacer), khử sạch bọt khí, hạ lăng kính nghiêng 15° và sấy tách ẩm bề mặt giúp lớp keo đóng vai trò \"bộ giảm chấn cơ–nhiệt\", hấp thụ hoàn toàn chênh lệch giãn nở mà không truyền lực kéo phá hủy lên thủy tinh.",
      "caption": "So sánh mặt cắt mối dán lăng kính: Bọt khí & nêm keo mỏng (Trái) vs. Màng keo đồng đều 0.15mm không bọt (Phải)",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#3b2626\"/>\n            <text x=\"157\" y=\"29\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11.5\" font-weight=\"700\">TRƯỚC: Nêm keo mỏng & kẹt bọt khí</text>\n            <rect x=\"40\" y=\"132\" width=\"235\" height=\"24\" rx=\"3\" fill=\"#334155\" stroke=\"#64748b\"/>\n            <text x=\"157\" y=\"148\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-size=\"10\">Thân vỏ nhôm (α ≈ 23 ppm/°C)</text>\n            <polygon points=\"55,128 260,118 260,132 55,132\" fill=\"#f59e0b\" fill-opacity=\"0.55\"/>\n            <circle cx=\"135\" cy=\"127\" r=\"4.5\" fill=\"#0f1419\" stroke=\"#f87171\" stroke-width=\"1.2\"/>\n            <circle cx=\"195\" cy=\"125\" r=\"3.5\" fill=\"#0f1419\" stroke=\"#f87171\" stroke-width=\"1.2\"/>\n            <polygon points=\"60,126 255,116 215,52 95,52\" fill=\"rgba(56,189,248,0.22)\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n            <text x=\"157\" y=\"88\" text-anchor=\"middle\" fill=\"#7dd3fc\" font-size=\"11\" font-weight=\"600\">Lăng kính bị nghiêng</text>\n            <path d=\"M90 120 L110 105 M220 112 L205 98\" stroke=\"#ef4444\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>\n            <text x=\"157\" y=\"172\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\">Ứng suất cắt CTE → Tách lớp / Nứt chậm</text>\n\n            <rect x=\"335\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"482\" y=\"29\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\">SAU: Màng keo đều 0.15mm + Khử bọt</text>\n            <rect x=\"365\" y=\"132\" width=\"235\" height=\"24\" rx=\"3\" fill=\"#334155\" stroke=\"#64748b\"/>\n            <text x=\"482\" y=\"148\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-size=\"10\">Thân vỏ nhôm (Đã tẩy IPA & tạo nhám)</text>\n            <rect x=\"380\" y=\"120\" width=\"205\" height=\"12\" fill=\"#10b981\" fill-opacity=\"0.55\"/>\n            <circle cx=\"395\" cy=\"126\" r=\"3\" fill=\"#e2e8f0\"/>\n            <circle cx=\"482\" cy=\"126\" r=\"3\" fill=\"#e2e8f0\"/>\n            <circle cx=\"570\" cy=\"126\" r=\"3\" fill=\"#e2e8f0\"/>\n            <polygon points=\"385,120 580,120 540,54 425,54\" fill=\"rgba(16,185,129,0.2)\" stroke=\"#34d399\" stroke-width=\"1.8\"/>\n            <text x=\"482\" y=\"90\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"11\" font-weight=\"600\">Lăng kính phẳng chuẩn</text>\n            <text x=\"482\" y=\"172\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\">3 cữ spacer 0.15mm → Hấp thụ sốc nhiệt</text>\n          </svg>"
    },
    "prism_stress_uv": {
      "title": "Hiệu ứng lưỡng chiết ứng suất (Stress Birefringence) & Đóng rắn UV 2 giai đoạn",
      "formula": "Δn = C · (σ₁ − σ₂)",
      "whyProblem": "Khi kẹp cứng bằng vít thép hoặc để keo đóng rắn sinh khí bay hơi (outgassing), lực nén tập trung làm thay đổi chiết suất cục bộ của thủy tinh (lưỡng chiết), gây méo ảnh, sứt cạnh vát hoặc tạo màng mù trắng quanh mặt thông quang.",
      "whySolution": "Gá kẹp đàn hồi giới hạn lực giữ áp lực tiếp xúc dưới ngưỡng an toàn; đính điểm UV 5 giây khóa cứng tọa độ ngay tại bệ căn chỉnh; đèn UV 365nm và bàn phân cực chéo giúp phát hiện tức thì keo lem trong suốt và vùng ứng suất ẩn.",
      "caption": "Minh họa gá kẹp lực lò xo không ứng suất kết hợp đính điểm UV khóa tọa độ & soi phân cực",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#3b2626\"/>\n            <text x=\"157\" y=\"29\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11.5\" font-weight=\"700\">TRƯỚC: Kẹp cứng tập trung ứng suất</text>\n            <rect x=\"75\" y=\"72\" width=\"165\" height=\"72\" rx=\"4\" fill=\"rgba(56,189,248,0.18)\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n            <rect x=\"148\" y=\"40\" width=\"18\" height=\"32\" fill=\"#94a3b8\"/>\n            <path d=\"M157 42 L157 68\" stroke=\"#ef4444\" stroke-width=\"2.5\"/>\n            <ellipse cx=\"157\" cy=\"84\" rx=\"34\" ry=\"14\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4 2\"/>\n            <ellipse cx=\"157\" cy=\"84\" rx=\"18\" ry=\"8\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"1.8\"/>\n            <text x=\"157\" y=\"122\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10.5\">Vòng ứng suất nội → Méo ảnh / Nứt</text>\n            <text x=\"157\" y=\"168\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\">Lực siết tay không kiểm soát</text>\n\n            <rect x=\"335\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"482\" y=\"29\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\">SAU: Kẹp lò xo đều lực + Đính UV 5s</text>\n            <rect x=\"400\" y=\"76\" width=\"165\" height=\"68\" rx=\"4\" fill=\"rgba(16,185,129,0.18)\" stroke=\"#34d399\" stroke-width=\"1.8\"/>\n            <rect x=\"425\" y=\"68\" width=\"115\" height=\"8\" rx=\"3\" fill=\"#22d3ee\"/>\n            <path d=\"M482 40 L474 47 L490 53 L474 59 L482 66\" fill=\"none\" stroke=\"#34d399\" stroke-width=\"2\"/>\n            <path d=\"M368 62 L396 86 M596 62 L568 86\" stroke=\"#a855f7\" stroke-width=\"2.5\" stroke-dasharray=\"4 2\"/>\n            <circle cx=\"400\" cy=\"90\" r=\"4\" fill=\"#c084fc\"/>\n            <circle cx=\"565\" cy=\"90\" r=\"4\" fill=\"#c084fc\"/>\n            <text x=\"482\" y=\"114\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10.5\" font-weight=\"600\">Đệm silicon phẳng • 0 ứng suất</text>\n            <text x=\"482\" y=\"168\" text-anchor=\"middle\" fill=\"#c084fc\" font-size=\"10\">Tia UV 365nm đính điểm khóa tọa độ 5s</text>\n          </svg>"
    },
    "prism_kinematic": {
      "title": "Nguyên lý định vị động học 3 điểm (Kinematic 3-Point) & Phản xạ toàn phần",
      "formula": "θ_lệch tia = 2 · Δα_nghiêng lăng kính",
      "whyProblem": "Theo định luật phản xạ, nếu lăng kính bị nghiêng chỉ 1 góc Δα thì tia sáng phản xạ bị lệch gấp đôi (2Δα). Đặt lăng kính bằng tay dễ gây sai lệch góc xoay (roll), cắt góc thị trường (vignetting) hoặc để keo tràn vào mặt phản xạ toàn phần gây bóng đôi.",
      "whySolution": "Đồ gá định vị 3 chốt tì PTFE tiếp xúc đúng 3 mặt chuẩn không thông quang giúp triệt tiêu hoàn toàn bậc tự do dư, đưa lăng kính vào đúng trục quang học lặp lại 100% trước khi cố định.",
      "caption": "Định vị lăng kính: Gá tay lệch góc gây lệch tia 2Δα & bóng đôi (Trái) vs. Đồ gá 3 chốt chuẩn PTFE (Phải)",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#3b2626\"/>\n            <text x=\"157\" y=\"29\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11.5\" font-weight=\"700\">TRƯỚC: Lệch góc lăng kính → Tia lệch 2Δα</text>\n            <polygon points=\"105,135 205,125 145,55\" fill=\"rgba(56,189,248,0.18)\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n            <line x1=\"30\" y1=\"100\" x2=\"130\" y2=\"100\" stroke=\"#fbbf24\" stroke-width=\"2\"/>\n            <line x1=\"130\" y1=\"100\" x2=\"275\" y2=\"66\" stroke=\"#ef4444\" stroke-width=\"2\"/>\n            <line x1=\"130\" y1=\"100\" x2=\"275\" y2=\"100\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/>\n            <text x=\"235\" y=\"58\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"10\" font-weight=\"700\">Lệch 2Δα / Bóng đôi</text>\n            <text x=\"157\" y=\"168\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\">Đặt tay thiếu cữ chuẩn → Lệch trục quang</text>\n\n            <rect x=\"335\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"482\" y=\"29\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\">SAU: Đồ gá 3 chốt chuẩn PTFE (Kinematic)</text>\n            <polygon points=\"430,132 530,132 480,58\" fill=\"rgba(16,185,129,0.2)\" stroke=\"#34d399\" stroke-width=\"1.8\"/>\n            <circle cx=\"445\" cy=\"136\" r=\"5\" fill=\"#22d3ee\"/>\n            <circle cx=\"515\" cy=\"136\" r=\"5\" fill=\"#22d3ee\"/>\n            <circle cx=\"424\" cy=\"118\" r=\"5\" fill=\"#22d3ee\"/>\n            <line x1=\"355\" y1=\"98\" x2=\"605\" y2=\"98\" stroke=\"#34d399\" stroke-width=\"2.2\"/>\n            <text x=\"560\" y=\"88\" fill=\"#6ee7b7\" font-size=\"10\" font-weight=\"700\">Đúng trục 0°</text>\n            <text x=\"482\" y=\"168\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\">3 chốt tì chống dính → Lặp lại tọa độ 100%</text>\n          </svg>"
    },
    "optics_parallax": {
      "title": "Quang hình học chuẩn trực (Collimation) & Nguyên lý triệt tiêu thị sai",
      "formula": "Δθ_thị sai ≈ (d_mắt · Δf) / f²",
      "whyProblem": "Trong kính ngắm điểm đỏ, nguồn LED phải đặt đúng tiêu điểm f của thấu kính phản xạ để chùm tia phản xạ đi ra song song (ảnh chấm đỏ ở vô cực). Nếu khoảng cách bị lệch Δf hoặc thấu kính méo do ứng suất, chùm tia hội tụ/phân kỳ khiến chấm đỏ trượt đi khi mắt dịch chuyển (lỗi thị sai).",
      "whySolution": "Cố định đồ gá kẹp chuẩn trực lặp lại chính xác, dùng đệm căn phân màu kiểm soát tiêu cự và đặt tâm cơ khí cụm chỉnh về giữa hành trình trước khi lắp giúp chùm tia song song tuyệt đối và giữ trọn dải chỉnh tâm.",
      "caption": "Truy vết tia sáng chuẩn trực: Lệch tiêu điểm gây thị sai (Trái) vs. Đúng tiêu điểm f tạo chùm tia song song (Phải)",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#3b2626\"/>\n            <text x=\"157\" y=\"29\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11.5\" font-weight=\"700\">TRƯỚC: Lệch tiêu điểm Δf → Chùm tia phân kỳ</text>\n            <path d=\"M115 50 Q135 100 115 150\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"3\"/>\n            <circle cx=\"52\" cy=\"100\" r=\"5\" fill=\"#ef4444\"/>\n            <text x=\"52\" y=\"118\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"9.5\">LED lệch f</text>\n            <line x1=\"57\" y1=\"100\" x2=\"122\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/>\n            <line x1=\"57\" y1=\"100\" x2=\"122\" y2=\"130\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/>\n            <line x1=\"122\" y1=\"70\" x2=\"280\" y2=\"48\" stroke=\"#ef4444\" stroke-width=\"1.8\"/>\n            <line x1=\"122\" y1=\"130\" x2=\"280\" y2=\"152\" stroke=\"#ef4444\" stroke-width=\"1.8\"/>\n            <text x=\"218\" y=\"103\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\">Dịch mắt → Chấm trượt</text>\n            <text x=\"157\" y=\"169\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\">Gây sai lệch điểm chạm (Parallax)</text>\n\n            <rect x=\"335\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"482\" y=\"29\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\">SAU: Đúng tiêu điểm f → Tia song song</text>\n            <path d=\"M445 50 Q465 100 445 150\" fill=\"none\" stroke=\"#34d399\" stroke-width=\"3\"/>\n            <circle cx=\"388\" cy=\"100\" r=\"5\" fill=\"#10b981\"/>\n            <text x=\"388\" y=\"118\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"9.5\">LED tại f</text>\n            <line x1=\"393\" y1=\"100\" x2=\"452\" y2=\"72\" stroke=\"#34d399\" stroke-width=\"1.6\"/>\n            <line x1=\"393\" y1=\"100\" x2=\"452\" y2=\"128\" stroke=\"#34d399\" stroke-width=\"1.6\"/>\n            <line x1=\"452\" y1=\"72\" x2=\"608\" y2=\"72\" stroke=\"#34d399\" stroke-width=\"2\"/>\n            <line x1=\"452\" y1=\"128\" x2=\"608\" y2=\"128\" stroke=\"#34d399\" stroke-width=\"2\"/>\n            <text x=\"538\" y=\"103\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\" font-weight=\"600\">Chùm song song (∞)</text>\n            <text x=\"482\" y=\"169\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\">Triệt tiêu thị sai trên toàn thị trường</text>\n          </svg>"
    },
    "optics_coating": {
      "title": "Tương tác ánh sáng – Lớp phủ AR/Notch & Kiểm soát ánh sáng tạp",
      "formula": "T + R + A = 100% (Tối ưu truyền qua & phản xạ 650nm)",
      "whyProblem": "Hạt bụi vi mô, dấu vân tay hoặc cạnh kính không sơn đen gây tán xạ ánh sáng mạnh làm chấm đỏ kéo đuôi, giảm độ tương phản ngoài trời nắng và tạo quầng lóa khi ngắm ngược sáng.",
      "whySolution": "Thao tác không chạm tay (hút chân không + khí lọc 0.2µm), sơn đen cạnh bên có khuôn che, kiểm nhanh bằng hộp nền tối/bảng lưới méo hình và đo truyền qua giúp đảm bảo bề mặt quang học sạch tuyệt đối.",
      "caption": "Cơ chế quang học bề mặt: Tán xạ bụi & phản xạ cạnh (Trái) vs. Lớp phủ sạch & cạnh sơn đen (Phải)",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#3b2626\"/>\n            <text x=\"157\" y=\"29\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11.5\" font-weight=\"700\">TRƯỚC: Bụi bẩn & cạnh sáng gây tán xạ lóa</text>\n            <rect x=\"135\" y=\"48\" width=\"24\" height=\"96\" fill=\"rgba(56,189,248,0.2)\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n            <circle cx=\"135\" cy=\"96\" r=\"5\" fill=\"#f59e0b\"/>\n            <line x1=\"35\" y1=\"96\" x2=\"130\" y2=\"96\" stroke=\"#fbbf24\" stroke-width=\"2.2\"/>\n            <path d=\"M135 96 L245 64 M135 96 L255 96 M135 96 L245 128 M147 144 L235 120\" stroke=\"#ef4444\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>\n            <text x=\"157\" y=\"168\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\">Tán xạ đa hướng → Chấm kéo đuôi & lóa</text>\n\n            <rect x=\"335\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"482\" y=\"29\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\">SAU: Lớp phủ AR sạch + Cạnh sơn đen mờ</text>\n            <rect x=\"465\" y=\"48\" width=\"24\" height=\"96\" fill=\"rgba(16,185,129,0.22)\" stroke=\"#34d399\" stroke-width=\"1.5\"/>\n            <line x1=\"465\" y1=\"48\" x2=\"489\" y2=\"48\" stroke=\"#0f1419\" stroke-width=\"5\"/>\n            <line x1=\"465\" y1=\"144\" x2=\"489\" y2=\"144\" stroke=\"#0f1419\" stroke-width=\"5\"/>\n            <line x1=\"365\" y1=\"96\" x2=\"595\" y2=\"96\" stroke=\"#34d399\" stroke-width=\"2.5\"/>\n            <text x=\"548\" y=\"84\" fill=\"#6ee7b7\" font-size=\"10\" font-weight=\"700\">Truyền thẳng >98%</text>\n            <text x=\"482\" y=\"168\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\">Hấp thụ ánh sáng tạp • Chấm đỏ tròn sắc nét</text>\n          </svg>"
    },
    "mech_seal": {
      "title": "Cơ học làm kín gioăng O-ring & Áp suất khí khô chống đọng sương",
      "formula": "Tỷ lệ nén tối ưu = 15% – 25% đường kính dây gioăng",
      "whyProblem": "Nếu gioăng O-ring bị xước khi luồn qua ren sắc, rãnh gioăng sai độ sâu hoặc hơi ẩm bị nhốt sẵn trong khoang quang trước khi đóng nắp, khi gặp lạnh hơi nước đạt điểm sương sẽ ngưng tụ ngay trên mặt trong thấu kính.",
      "whySolution": "Dùng nón trượt Delrin bảo vệ gioăng qua ren, kiểm độ sâu rãnh, nạp khí Nitơ khô đo điểm sương và thử kín khí khô bằng sụt áp vi sai (sau cân bằng nhiệt 10 phút) giúp đảm bảo kín tuyệt đối mà không gây ẩm hỏng mạch.",
      "caption": "Mặt cắt làm kín gioăng O-ring: Xước/xoắn qua ren gây rò khí (Trái) vs. Nón trượt Delrin nén chuẩn 20% (Phải)",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#3b2626\"/>\n            <text x=\"157\" y=\"29\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11.5\" font-weight=\"700\">TRƯỚC: Gioăng xước/lỏng → Kênh rò ẩm</text>\n            <rect x=\"45\" y=\"54\" width=\"225\" height=\"24\" fill=\"#334155\"/>\n            <path d=\"M45 112 H115 V138 H195 V112 H270 V148 H45 Z\" fill=\"#475569\"/>\n            <ellipse cx=\"155\" cy=\"116\" rx=\"18\" ry=\"16\" fill=\"#ef4444\" fill-opacity=\"0.7\" stroke=\"#fca5a5\" stroke-width=\"1.5\"/>\n            <path d=\"M55 95 H255\" stroke=\"#38bdf8\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/>\n            <text x=\"225\" y=\"90\" fill=\"#7dd3fc\" font-size=\"9.5\">Khí ẩm lọt qua</text>\n            <text x=\"157\" y=\"168\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\">Đọng sương nội bộ khi thử nhiệt độ âm</text>\n\n            <rect x=\"335\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"482\" y=\"29\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\">SAU: Nén chuẩn 20% + Kín IPX7</text>\n            <rect x=\"370\" y=\"64\" width=\"225\" height=\"24\" fill=\"#334155\"/>\n            <path d=\"M370 108 H440 V136 H520 V108 H595 V148 H370 Z\" fill=\"#475569\"/>\n            <ellipse cx=\"480\" cy=\"112\" rx=\"24\" ry=\"22\" fill=\"#10b981\" fill-opacity=\"0.85\" stroke=\"#6ee7b7\" stroke-width=\"1.5\"/>\n            <line x1=\"375\" y1=\"98\" x2=\"452\" y2=\"98\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n            <text x=\"414\" y=\"92\" text-anchor=\"middle\" fill=\"#7dd3fc\" font-size=\"9.5\">Chặn kín 100%</text>\n            <text x=\"556\" y=\"101\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"9.5\" font-weight=\"700\">N₂ khô</text>\n            <text x=\"482\" y=\"168\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\">Thử sụt áp khô 45s • 0 đọng sương</text>\n          </svg>"
    },
    "mech_torque": {
      "title": "Cơ học mối ghép ren hợp kim nhôm & Kiểm soát mô-men siết",
      "formula": "M_siết = K · d · F_kẹp  (Chiều dài ren ≥ 1.5·d)",
      "whyProblem": "Hợp kim nhôm mềm hơn nhiều so với vít thép không gỉ; siết quá tay gây cắt đứt bước ren (cháy ren) hoặc biến dạng khoang vỏ mỏng; ngược lại siết thiếu lực hoặc còn dầu gia công khiến vít tự tháo khi chịu xung giật.",
      "whySolution": "Phân màu tô-vít lực cố định theo cỡ vít, dùng đồ gá má mềm Delrin chống xước Anodize/chống méo vỏ, tẩy dầu IPA + định lượng keo khóa ren và chấm mực chứng kiến (Torque Seal) đảm bảo mối ghép bền tuyệt đối.",
      "caption": "Mối ghép ren nhôm: Siết quá lực gây cháy ren & méo vỏ (Trái) vs. Tô-vít lực chuẩn + Mực chứng kiến (Phải)",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#3b2626\"/>\n            <text x=\"157\" y=\"29\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11.5\" font-weight=\"700\">TRƯỚC: Siết cảm tính → Tuôn ren / Trầy mạ</text>\n            <rect x=\"65\" y=\"76\" width=\"185\" height=\"66\" rx=\"4\" fill=\"#334155\"/>\n            <rect x=\"142\" y=\"48\" width=\"30\" height=\"72\" rx=\"3\" fill=\"#94a3b8\"/>\n            <path d=\"M138 82 L144 88 L138 94 L144 100 M176 82 L170 88 L176 94 L170 100\" stroke=\"#ef4444\" stroke-width=\"2\"/>\n            <path d=\"M120 74 L138 74 M176 74 L194 74\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n            <text x=\"157\" y=\"162\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\">Mạt nhôm bong ren & trầy xước lớp Anodize</text>\n\n            <rect x=\"335\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"482\" y=\"29\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\">SAU: Tô-vít lực phân màu + Torque Seal</text>\n            <rect x=\"390\" y=\"76\" width=\"185\" height=\"66\" rx=\"4\" fill=\"#334155\"/>\n            <rect x=\"467\" y=\"48\" width=\"30\" height=\"76\" rx=\"3\" fill=\"#cbd5e1\"/>\n            <rect x=\"464\" y=\"92\" width=\"36\" height=\"24\" fill=\"#3b82f6\" fill-opacity=\"0.35\"/>\n            <line x1=\"482\" y1=\"54\" x2=\"514\" y2=\"82\" stroke=\"#fbbf24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n            <text x=\"536\" y=\"70\" fill=\"#fbbf24\" font-size=\"9.5\" font-weight=\"700\">Vạch mực</text>\n            <text x=\"482\" y=\"162\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\">Đủ mô-men chuẩn • Keo khóa ren đúng vị trí</text>\n          </svg>"
    },
    "mech_turret": {
      "title": "Cơ cấu chỉnh Vòng răng – Cụm hướng/tầm & Kẹp ray Picatinny chống trôi điểm ngắm",
      "formula": "F_lò xo tì  >  m_cụm quang · a_xung giật",
      "whyProblem": "Khi súng nổ, gia tốc xung giật rất lớn tác động lên cụm quang bên trong. Nếu lò xo tì yếu, ren vít chỉnh có độ rơ (backlash) hoặc rãnh kẹp ray lỏng dung sai, cụm quang sẽ bị xê dịch làm trôi điểm ngắm và xoay không hồi vị.",
      "whySolution": "Kiểm lực lò xo tì đầu vào, đo độ lặp lại hành trình click trên đồng hồ so và kiểm 100% chân đế bằng dưỡng Go/No-Go ray giúp triệt tiêu độ rơ cơ khí và giữ vững tâm ngắm qua hàng nghìn phát bắn.",
      "caption": "Cơ cấu chỉnh tâm: Độ rơ ren & lò xo yếu gây trôi điểm (Trái) vs. Lực tì chuẩn & dưỡng kiểm lặp lại (Phải)",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#3b2626\"/>\n            <text x=\"157\" y=\"29\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11.5\" font-weight=\"700\">TRƯỚC: Độ rơ ren & lò xo yếu → Trôi tâm</text>\n            <rect x=\"105\" y=\"78\" width=\"100\" height=\"58\" rx=\"6\" fill=\"#334155\" stroke=\"#94a3b8\"/>\n            <rect x=\"147\" y=\"42\" width=\"16\" height=\"28\" fill=\"#cbd5e1\"/>\n            <text x=\"195\" y=\"64\" fill=\"#ef4444\" font-size=\"9.5\" font-weight=\"700\">Khe rơ!</text>\n            <path d=\"M155 136 L148 144 L162 150 L148 156\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.8\"/>\n            <text x=\"157\" y=\"172\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\">Xung giật làm cụm quang nhảy khỏi tâm</text>\n\n            <rect x=\"335\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"482\" y=\"29\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\">SAU: Lò xo tì chuẩn lực • 0 độ rơ</text>\n            <rect x=\"430\" y=\"74\" width=\"100\" height=\"58\" rx=\"6\" fill=\"#1e293b\" stroke=\"#34d399\" stroke-width=\"1.8\"/>\n            <rect x=\"472\" y=\"42\" width=\"16\" height=\"32\" fill=\"#34d399\"/>\n            <path d=\"M480 132 L470 139 L490 145 L470 151 L490 157 L480 162\" fill=\"none\" stroke=\"#22d3ee\" stroke-width=\"2.4\"/>\n            <text x=\"556\" y=\"150\" fill=\"#67e8f9\" font-size=\"9.5\" font-weight=\"700\">F_tì > F_giật</text>\n            <text x=\"482\" y=\"175\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\">Hồi tâm 100% sau Box-Test & thử xóc</text>\n          </svg>"
    },
    "elec_waveform": {
      "title": "Hiện tượng tách tiếp điểm pin (Battery Bounce), Nhấp nháy PWM & Nhiễu ESD",
      "formula": "T_mất sáng < 1ms  |  f_PWM > 1.000 Hz",
      "whyProblem": "Dưới gia tốc giật mạnh, khối lượng viên pin nén ngược lò xo gây ngắt mạch trong vài mili-giây (battery bounce); hoặc tần số xung PWM quá thấp khiến mắt thấy chấm đỏ tách thành chuỗi đứt đoạn khi lia nhanh.",
      "whySolution": "Thử gõ xung kết hợp mạch photodiode chốt phát hiện xung mất sáng >2ms, kiểm tần số PWM ở nấc sáng thấp nhất và trang bị bảo vệ ESD giúp chấm đỏ luôn sáng liên tục, ổn định trong mọi điều kiện chiến đấu.",
      "caption": "Dạng sóng tín hiệu LED: Sụt áp ngắt nguồn & PWM thưa (Trái) vs. Sóng ổn định liên tục (Phải)",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#3b2626\"/>\n            <text x=\"157\" y=\"29\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11.5\" font-weight=\"700\">TRƯỚC: Ngắt nguồn xung giật & PWM thấp</text>\n            <line x1=\"28\" y1=\"138\" x2=\"288\" y2=\"138\" stroke=\"#475569\"/>\n            <polyline points=\"28,68 95,68 98,136 138,136 142,68 185,68 188,136 205,136 208,68 282,68\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2.2\"/>\n            <text x=\"118\" y=\"152\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"9.5\">Ngắt >5ms (Tắt chấm)</text>\n            <text x=\"157\" y=\"170\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\">Lò xo pin yếu hoặc PWM tách chấm</text>\n\n            <rect x=\"335\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"482\" y=\"29\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\">SAU: Nguồn liên tục + PWM tần số cao</text>\n            <line x1=\"353\" y1=\"138\" x2=\"613\" y2=\"138\" stroke=\"#475569\"/>\n            <polyline points=\"353,68 610,68\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2.6\"/>\n            <polyline points=\"353,108 363,108 363,92 373,92 373,108 383,108 383,92 393,92 393,108 403,108 403,92 413,92 413,108 423,108 423,92 433,92 433,108 443,108 443,92 453,92 453,108 463,108 463,92 473,92 473,108 483,108 483,92 493,92 493,108 503,108 503,92 513,92 513,108 523,108 523,92 533,92 533,108 543,108 543,92 553,92 553,108 563,108 563,92 573,92 573,108 583,108 583,92 593,92 593,108 608,108\" fill=\"none\" stroke=\"#22d3ee\" stroke-width=\"1.5\"/>\n            <text x=\"482\" y=\"58\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\">Điện áp nguồn ổn định khi gõ xung</text>\n            <text x=\"482\" y=\"168\" text-anchor=\"middle\" fill=\"#67e8f9\" font-size=\"10\">PWM > 1kHz → Lia nhanh mượt tuyệt đối</text>\n          </svg>"
    },
    "elec_solder": {
      "title": "Độ bền mối hàn SMD, Chống tĩnh điện ESD & Giảm tải rung dây dẫn",
      "formula": "T_hàn ≤ 320°C (t ≤ 3s) | Keo phủ: 25–75 µm",
      "whyProblem": "Chip LED rất nhạy với phóng tĩnh điện ESD và sốc nhiệt mỏ hàn; dây nguồn để tự do bị mỏi gãy sát chân hàn khi chịu rung; còn lớp phủ chống ẩm nếu phủ trên bo ẩm hoặc lem vào công tắc sẽ gây bong rộp và mất tiếp xúc.",
      "whySolution": "Dùng gá định vị hàn ESD giữ chuẩn góc phát LED, sấy tách ẩm PCB 60°C trước phủ keo, dùng khuôn chụp silicon che công tắc và chấm keo silicon trung tính (Neutral RTV) giữ gốc dây chống đứt.",
      "caption": "Lắp ráp bo mạch LED: Hàn lệch & dây căng dễ đứt (Trái) vs. Gá ESD + Keo RTV + Phủ chuẩn (Phải)",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#3b2626\"/>\n            <text x=\"157\" y=\"29\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11.5\" font-weight=\"700\">TRƯỚC: Hàn lệch góc & dây căng dễ gãy</text>\n            <rect x=\"45\" y=\"116\" width=\"225\" height=\"16\" rx=\"2\" fill=\"#1e3a2f\" stroke=\"#475569\"/>\n            <rect x=\"92\" y=\"96\" width=\"26\" height=\"16\" transform=\"rotate(-12 105 104)\" fill=\"#f59e0b\"/>\n            <path d=\"M180 116 C182 88, 225 78, 255 76\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2.5\"/>\n            <circle cx=\"180\" cy=\"116\" r=\"5\" fill=\"#94a3b8\"/>\n            <text x=\"180\" y=\"72\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"9.5\">Gãy mỏi sát chân hàn</text>\n            <text x=\"157\" y=\"164\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\">Lệch góc phát LED • Rủi ro sốc nhiệt ESD</text>\n\n            <rect x=\"335\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"482\" y=\"29\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\">SAU: Gá hàn ESD + Keo RTV giữ gốc dây</text>\n            <rect x=\"370\" y=\"116\" width=\"225\" height=\"16\" rx=\"2\" fill=\"#1e3a2f\" stroke=\"#34d399\"/>\n            <rect x=\"370\" y=\"111\" width=\"225\" height=\"5\" fill=\"#a855f7\" fill-opacity=\"0.45\"/>\n            <rect x=\"415\" y=\"100\" width=\"28\" height=\"16\" fill=\"#10b981\"/>\n            <path d=\"M515 116 C515 94, 545 84, 585 84\" fill=\"none\" stroke=\"#34d399\" stroke-width=\"2.5\"/>\n            <ellipse cx=\"518\" cy=\"112\" rx=\"16\" ry=\"11\" fill=\"#22d3ee\" fill-opacity=\"0.55\" stroke=\"#67e8f9\"/>\n            <text x=\"518\" y=\"72\" text-anchor=\"middle\" fill=\"#67e8f9\" font-size=\"9.5\">Keo RTV trung tính</text>\n            <text x=\"482\" y=\"164\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\">Màng phủ UV đều 50µm • Chống rung tuyệt đối</text>\n          </svg>"
    },
    "elec_power": {
      "title": "Mạch nguồn LED, Dòng rò tĩnh (Standby Drain) & Điện trở tiếp xúc pin",
      "formula": "T_pin (giờ) = Dung lượng (mAh) / (I_hoạt động + I_rò)",
      "whyProblem": "Chỉ cần một vết cặn nhựa thông hút ẩm gây dòng rò 50µA cũng đủ rút cạn viên pin cúc áo CR2032 trong vài tháng chờ; tương tự, lò xo pin bị oxy hóa tăng điện trở tiếp xúc làm sụt áp mạnh ở nấc sáng cao.",
      "whySolution": "Test 100% dòng tĩnh và đủ các nấc sáng bằng bộ pogo-pin trước lắp vỏ, chạy rà mạch rời 20 bo cùng lúc, bảo quản lò xo chống oxy hóa và đo tiếp xúc 4 dây giúp tuổi thọ pin đạt chuẩn thiết kế.",
      "caption": "Sơ đồ mạch nguồn LED: Nhánh rò flux & oxy hóa lò xo (Trái) vs. Mạch sạch & kiểm dòng tĩnh (Phải)",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#3b2626\"/>\n            <text x=\"157\" y=\"29\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11.5\" font-weight=\"700\">TRƯỚC: Dòng rò bề mặt & sụt áp lò xo</text>\n            <rect x=\"35\" y=\"74\" width=\"44\" height=\"52\" rx=\"4\" fill=\"#334155\" stroke=\"#94a3b8\"/>\n            <text x=\"57\" y=\"104\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"10\">3V Pin</text>\n            <line x1=\"79\" y1=\"88\" x2=\"245\" y2=\"88\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n            <line x1=\"79\" y1=\"114\" x2=\"245\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"2\"/>\n            <rect x=\"125\" y=\"88\" width=\"24\" height=\"26\" fill=\"#ef4444\" fill-opacity=\"0.35\" stroke=\"#ef4444\" stroke-dasharray=\"3 2\"/>\n            <text x=\"137\" y=\"138\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"9.5\">I_rò (Flux ẩm)</text>\n            <circle cx=\"245\" cy=\"101\" r=\"14\" fill=\"#ef4444\" fill-opacity=\"0.3\" stroke=\"#ef4444\"/>\n            <text x=\"245\" y=\"105\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"9.5\">LED</text>\n            <text x=\"157\" y=\"168\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\">Tự xả hết pin khi lưu kho • Sáng yếu</text>\n\n            <rect x=\"335\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"482\" y=\"29\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\">SAU: Test pogo-pin 100% • I_rò &lt; 1µA</text>\n            <rect x=\"360\" y=\"74\" width=\"44\" height=\"52\" rx=\"4\" fill=\"#1e293b\" stroke=\"#34d399\"/>\n            <text x=\"382\" y=\"104\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\">3V Pin</text>\n            <line x1=\"404\" y1=\"88\" x2=\"570\" y2=\"88\" stroke=\"#34d399\" stroke-width=\"2.2\"/>\n            <line x1=\"404\" y1=\"114\" x2=\"570\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"2\"/>\n            <rect x=\"448\" y=\"76\" width=\"68\" height=\"24\" rx=\"4\" fill=\"#0f172a\" stroke=\"#22d3ee\"/>\n            <text x=\"482\" y=\"92\" text-anchor=\"middle\" fill=\"#67e8f9\" font-size=\"9.5\" font-weight=\"700\">Đo µA / mΩ</text>\n            <circle cx=\"570\" cy=\"101\" r=\"14\" fill=\"#10b981\" fill-opacity=\"0.3\" stroke=\"#34d399\"/>\n            <text x=\"570\" y=\"105\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"9.5\">LED</text>\n            <text x=\"482\" y=\"168\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\">Đạt chuẩn tuổi thọ pin & độ sáng đồng đều</text>\n          </svg>"
    },
    "kcs_env": {
      "title": "Độ tin cậy môi trường: Rung xóc chống cộng hưởng & Cân bằng nhiệt",
      "formula": "P₁/T₁ = P₂/T₂ (Sụt áp giả khi chưa ổn định nhiệt)",
      "whyProblem": "Trên bàn rung xóc, đồ gá mỏng hoặc lỏng ốc tạo cộng hưởng phụ khuếch đại lực phá hủy gấp nhiều lần chuẩn; trong thử kín khí khô, sản phẩm còn ấm từ lò sấy nguội dần làm giảm áp suất giả gây báo rò nhầm.",
      "whySolution": "Dùng đồ gá nguyên khối chống cộng hưởng gắn cảm biến gia tốc kiểm chứng, khung thử nhiệt 10 sản phẩm đối lưu đều và trạm quạt cân bằng nhiệt 10 phút giúp số liệu KCS chính xác, lặp lại tuyệt đối.",
      "caption": "Kiểm định môi trường: Cộng hưởng phụ & sốc nhiệt (Trái) vs. Đồ gá nguyên khối & cân bằng nhiệt (Phải)",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#3b2626\"/>\n            <text x=\"157\" y=\"29\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11.5\" font-weight=\"700\">TRƯỚC: Gá mỏng cộng hưởng / Sai nhiệt</text>\n            <rect x=\"55\" y=\"130\" width=\"205\" height=\"18\" fill=\"#475569\"/>\n            <rect x=\"148\" y=\"88\" width=\"18\" height=\"42\" fill=\"#94a3b8\"/>\n            <rect x=\"112\" y=\"64\" width=\"90\" height=\"24\" rx=\"4\" transform=\"rotate(-8 157 76)\" fill=\"#ef4444\" fill-opacity=\"0.35\" stroke=\"#ef4444\"/>\n            <text x=\"157\" y=\"166\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\">Khuếch đại gia tốc giả • Báo rò sai do nóng</text>\n\n            <rect x=\"335\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"482\" y=\"29\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\">SAU: Gá nguyên khối + Quạt ổn định nhiệt</text>\n            <rect x=\"380\" y=\"130\" width=\"205\" height=\"18\" fill=\"#475569\"/>\n            <rect x=\"415\" y=\"96\" width=\"135\" height=\"34\" rx=\"3\" fill=\"#334155\" stroke=\"#34d399\"/>\n            <rect x=\"435\" y=\"70\" width=\"95\" height=\"26\" rx=\"4\" fill=\"#10b981\" fill-opacity=\"0.28\" stroke=\"#34d399\" stroke-width=\"1.8\"/>\n            <circle cx=\"540\" cy=\"108\" r=\"5\" fill=\"#fbbf24\"/>\n            <text x=\"482\" y=\"87\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\" font-weight=\"600\">KBN-M1 (25°C ±1°C)</text>\n            <text x=\"482\" y=\"166\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"10\">Cảm biến gia tốc kiểm chứng • Đo chính xác</text>\n          </svg>"
    },
    "kcs_spc": {
      "title": "Kiểm soát chất lượng thống kê (SPC / Pareto) & Truy xuất nguồn gốc lô",
      "formula": "Cpk = min( (USL − μ)/3σ , (μ − LSL)/3σ ) ≥ 1.33",
      "whyProblem": "Nếu chỉ chờ sản phẩm vượt ngưỡng dung sai mới loại bỏ (OK/NG), dây chuyền sẽ không nhìn thấy xu hướng đang trôi dần sát biên và không khoanh vùng kịp lô linh kiện lỗi khi có sự cố.",
      "whySolution": "Áp dụng biểu đồ SPC theo dõi xu hướng 5 mẫu/ngày, nguyên tắc Pareto 80/20, mẫu chuẩn Golden/Red-Rabbit, phân màu khay 3 trạng thái và mã truy xuất lô giúp chặn lỗi từ sớm và giảm mạnh chi phí sửa lại (rework).",
      "caption": "Kiểm soát quá trình SPC: Quá trình trôi sát biên dung sai (Trái) vs. Quá trình tập trung Cpk cao (Phải)",
      "svg": "<svg viewBox=\"0 0 640 190\" width=\"100%\" style=\"display:block;\">\n            <rect x=\"10\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#3b2626\"/>\n            <text x=\"157\" y=\"29\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11.5\" font-weight=\"700\">TRƯỚC: Phân tán rộng & trôi sát biên (Cpk &lt; 1)</text>\n            <line x1=\"60\" y1=\"45\" x2=\"60\" y2=\"145\" stroke=\"#ef4444\" stroke-dasharray=\"4 3\"/>\n            <line x1=\"255\" y1=\"45\" x2=\"255\" y2=\"145\" stroke=\"#ef4444\" stroke-dasharray=\"4 3\"/>\n            <line x1=\"30\" y1=\"145\" x2=\"285\" y2=\"145\" stroke=\"#475569\"/>\n            <path d=\"M35,145 Q115,140 190,62 Q235,115 280,145\" fill=\"rgba(239,68,68,0.22)\" stroke=\"#f87171\" stroke-width=\"2\"/>\n            <text x=\"60\" y=\"158\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"9\">LSL</text>\n            <text x=\"255\" y=\"158\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"9\">USL (Vượt biên!)</text>\n\n            <rect x=\"335\" y=\"10\" width=\"295\" height=\"170\" rx=\"8\" fill=\"#131922\" stroke=\"#1e463a\"/>\n            <text x=\"482\" y=\"29\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\">SAU: Tập trung đúng tâm chuẩn (Cpk ≥ 1.33)</text>\n            <line x1=\"385\" y1=\"45\" x2=\"385\" y2=\"145\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/>\n            <line x1=\"580\" y1=\"45\" x2=\"580\" y2=\"145\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/>\n            <line x1=\"482\" y1=\"45\" x2=\"482\" y2=\"145\" stroke=\"#34d399\" stroke-dasharray=\"2 2\"/>\n            <line x1=\"355\" y1=\"145\" x2=\"610\" y2=\"145\" stroke=\"#475569\"/>\n            <path d=\"M420,145 Q460,140 482,52 Q504,140 544,145\" fill=\"rgba(16,185,129,0.28)\" stroke=\"#34d399\" stroke-width=\"2.2\"/>\n            <text x=\"385\" y=\"158\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"9\">LSL</text>\n            <text x=\"482\" y=\"158\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"9\" font-weight=\"700\">Tâm chuẩn</text>\n            <text x=\"580\" y=\"158\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"9\">USL</text>\n          </svg>"
    },
    "kbn_ond1m_notch": {
      "title": "Tương thích kính nhìn đêm ÔNĐ-1M (600–900 nm) & Màng lọc Narrow-Notch",
      "formula": "R(650±15 nm) > 95%  |  T(700–900 nm) > 85–90%  |  Lộ điểm đỏ: 30 m → < 10–15 m",
      "whyProblem": "Kính nhìn đêm ÔNĐ-1M nhạy mạnh ở dải 600–900 nm. Lớp phủ bán phản xạ băng rộng trên KBN-M1 hiện tại vừa làm suy hao ánh sáng cận hồng ngoại truyền về mắt (giảm tầm quan sát đêm), vừa để lọt tia LED 650 nm ra phía trước gây lộ điểm đỏ ở khoảng cách 30 m (mức sáng 3).",
      "whySolution": "PA2 (KBN-M2) chuyển sang thấu kính mặt cong đơn phủ màng giao thoa dải hẹp (Narrow-Notch): chỉ phản xạ chọn lọc dải 650±15 nm về mắt xạ thủ (R > 95%) và mở thông dải 700–900 nm (T > 85–90%) cho ÔNĐ-1M, đồng thời cắt ánh sáng rò phía trước xuống dưới 10–15 m.",
      "caption": "Đường đặc tuyến quang phổ mục tiêu: đỉnh phản xạ hẹp tại 650 nm cho dấu ngắm và cửa sổ truyền qua cao 700–900 nm cho ÔNĐ-1M.",
      "svg": "<svg viewBox=\"0 0 640 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Phổ truyền qua Narrow-Notch tương thích ÔNĐ-1M\">\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"260\" rx=\"14\" fill=\"#0f172a\"/>\n    <text x=\"24\" y=\"30\" fill=\"#e2e8f0\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui,sans-serif\">Phổ truyền qua T(%) — So sánh KBN-M1 hiện tại vs. Màng Narrow-Notch (ÔNĐ-1M)</text>\n    <!-- Axes -->\n    <line x1=\"60\" y1=\"210\" x2=\"600\" y2=\"210\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"60\" y1=\"50\" x2=\"60\" y2=\"210\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <!-- ÔNĐ-1M Band highlight -->\n    <rect x=\"210\" y=\"54\" width=\"350\" height=\"156\" fill=\"#10b981\" fill-opacity=\"0.10\"/>\n    <text x=\"385\" y=\"72\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"system-ui,sans-serif\">Vùng nhạy kính nhìn đêm ÔNĐ-1M (600–900 nm)</text>\n    <!-- 650nm Notch band -->\n    <rect x=\"248\" y=\"54\" width=\"38\" height=\"156\" fill=\"#ef4444\" fill-opacity=\"0.18\"/>\n    <text x=\"267\" y=\"228\" fill=\"#f87171\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"system-ui,sans-serif\">650 nm</text>\n    <!-- Grid labels -->\n    <text x=\"48\" y=\"62\" fill=\"#94a3b8\" font-size=\"10.5\" text-anchor=\"end\">100%</text>\n    <text x=\"48\" y=\"132\" fill=\"#94a3b8\" font-size=\"10.5\" text-anchor=\"end\">50%</text>\n    <text x=\"48\" y=\"212\" fill=\"#94a3b8\" font-size=\"10.5\" text-anchor=\"end\">0%</text>\n    <text x=\"90\" y=\"228\" fill=\"#94a3b8\" font-size=\"10.5\">450 nm</text>\n    <text x=\"200\" y=\"228\" fill=\"#94a3b8\" font-size=\"10.5\">600</text>\n    <text x=\"360\" y=\"228\" fill=\"#94a3b8\" font-size=\"10.5\">750 nm</text>\n    <text x=\"540\" y=\"228\" fill=\"#94a3b8\" font-size=\"10.5\">900 nm</text>\n    <!-- Legacy broadband curve -->\n    <path d=\"M 70 115 Q 200 120 267 162 Q 350 135 585 130\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2.2\" stroke-dasharray=\"6,4\"/>\n    <!-- Narrow-Notch PA2 curve -->\n    <path d=\"M 70 74 L 244 74 L 256 198 L 278 198 L 290 74 L 585 70\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"3\"/>\n    <!-- Legend -->\n    <line x1=\"75\" y1=\"246\" x2=\"105\" y2=\"246\" stroke=\"#38bdf8\" stroke-width=\"3\"/>\n    <text x=\"112\" y=\"250\" fill=\"#e2e8f0\" font-size=\"11\" font-family=\"system-ui,sans-serif\">Narrow-Notch PA2 (T &gt; 85–90% @ NIR, R &gt; 95% @ 650 nm)</text>\n    <line x1=\"425\" y1=\"246\" x2=\"455\" y2=\"246\" stroke=\"#94a3b8\" stroke-width=\"2.2\" stroke-dasharray=\"5,4\"/>\n    <text x=\"462\" y=\"250\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"system-ui,sans-serif\">Phủ băng rộng cũ (suy hao đêm)</text>\n  </svg>"
    },
    "kbn_boost_650nm": {
      "title": "Mạch nâng áp Boost (1,5 V → 2,2 V) cho LED 650 nm & Lộ trình PA1 (TPS61299)",
      "formula": "I_pin = (V_f · I_LED) / (η · V_pin) + I_q   |   Khi V_pin: 1,5V → 1,2V ⇒ I_pin tăng +25%",
      "whyProblem": "Pin AA chỉ cung cấp 1,2–1,5 VDC trong khi LED đỏ 650±15 nm cần điện áp thuận Vf ≈ 1,8–2,2 V để phát sáng. Mạch cũ dùng 5 bo rời và bộ nâng áp hiệu suất thấp / dòng chờ cao khiến dòng rút pin chạm ngưỡng 30 mA và thời gian chạy mức 6 chỉ đạt > 50 giờ.",
      "whySolution": "PA1 (KBN-M1A) hợp nhất 5 bo thành 1 PCB duy nhất sử dụng IC Boost siêu tiết kiệm TI TPS61299 (dòng tĩnh Iq = 95 nA) hoặc TPS61099x (1 µA) kết hợp Micro-LED 2 MOA hiệu suất cao, nâng thời gian chạy trên 1 pin AA lên ≥ 10.000 giờ (13.800–27.700 giờ) và triệt tiêu sụt áp dây nối.",
      "caption": "Sơ đồ khối dòng năng lượng từ 1 pin AA (p26) qua mạch Boost (p06) tới LED 650 nm (p07) và bước nhảy hiệu suất ở PA1.",
      "svg": "<svg viewBox=\"0 0 640 250\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch Boost 1.5V sang 2.2V cho LED 650nm\">\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"250\" rx=\"14\" fill=\"#0f172a\"/>\n    <text x=\"24\" y=\"30\" fill=\"#e2e8f0\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui,sans-serif\">Chuỗi nguồn 1 Pin AA (1,2–1,5 VDC) → Mạch Boost → LED 650 nm (Vf ≈ 2,0 V)</text>\n    <!-- Block 1: AA Battery -->\n    <rect x=\"28\" y=\"66\" width=\"136\" height=\"84\" rx=\"10\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n    <text x=\"96\" y=\"92\" fill=\"#38bdf8\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"middle\">1 Pin AA (p26)</text>\n    <text x=\"96\" y=\"112\" fill=\"#e2e8f0\" font-size=\"12\" text-anchor=\"middle\">1,2 – 1,5 VDC</text>\n    <text x=\"96\" y=\"132\" fill=\"#94a3b8\" font-size=\"11\" text-anchor=\"middle\">2.200 mAh · ≤ 30 mA</text>\n    <!-- Arrow 1 -->\n    <line x1=\"164\" y1=\"108\" x2=\"212\" y2=\"108\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/>\n    <polygon points=\"212,102 224,108 212,114\" fill=\"#38bdf8\"/>\n    <!-- Block 2: Boost Converter -->\n    <rect x=\"226\" y=\"56\" width=\"186\" height=\"104\" rx=\"10\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"1.8\"/>\n    <text x=\"319\" y=\"82\" fill=\"#fbbf24\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"middle\">Boost Converter (p06)</text>\n    <text x=\"319\" y=\"102\" fill=\"#e2e8f0\" font-size=\"11.5\" text-anchor=\"middle\">Hiện tại: 5 bo rời · ≥ 50 giờ</text>\n    <line x1=\"242\" y1=\"114\" x2=\"396\" y2=\"114\" stroke=\"#475569\" stroke-width=\"1\"/>\n    <text x=\"319\" y=\"132\" fill=\"#34d399\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">PA1: 1 PCB · TI TPS61299</text>\n    <text x=\"319\" y=\"149\" fill=\"#a7f3d0\" font-size=\"10.8\" text-anchor=\"middle\">Iq = 95 nA · 13.800–27.700 h</text>\n    <!-- Arrow 2 -->\n    <line x1=\"412\" y1=\"108\" x2=\"460\" y2=\"108\" stroke=\"#f87171\" stroke-width=\"2.5\"/>\n    <polygon points=\"460,102 472,108 460,114\" fill=\"#f87171\"/>\n    <!-- Block 3: LED 650nm -->\n    <rect x=\"474\" y=\"66\" width=\"138\" height=\"84\" rx=\"10\" fill=\"#1e293b\" stroke=\"#f87171\" stroke-width=\"1.8\"/>\n    <text x=\"543\" y=\"92\" fill=\"#f87171\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"middle\">LED 650±15 nm</text>\n    <text x=\"543\" y=\"112\" fill=\"#e2e8f0\" font-size=\"12\" text-anchor=\"middle\">Vf ≈ 1,8 – 2,2 V</text>\n    <text x=\"543\" y=\"132\" fill=\"#94a3b8\" font-size=\"11\" text-anchor=\"middle\">p07 · PA1: Micro-LED 2 MOA</text>\n    <!-- Footer note -->\n    <rect x=\"28\" y=\"182\" width=\"584\" height=\"46\" rx=\"8\" fill=\"#172554\" stroke=\"#3b82f6\" stroke-width=\"1\"/>\n    <text x=\"320\" y=\"202\" fill=\"#bfdbfe\" font-size=\"11.5\" font-weight=\"600\" text-anchor=\"middle\">Quy luật vật lý: Khi pin AA sụt áp từ 1,5 V → 1,2 V, mạch Boost phải rút dòng I_pin cao hơn +25%</text>\n    <text x=\"320\" y=\"219\" fill=\"#93c5fd\" font-size=\"11\" text-anchor=\"middle\">để giữ công suất phát LED không đổi — cần đo kiểm dòng cực đại ở đúng ngưỡng áp thấp 1,2 VDC.</text>\n  </svg>"
    }
  }
};
})(typeof window !== 'undefined' ? window : globalThis);
