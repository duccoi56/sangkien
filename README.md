# Cây Chẩn Đoán & Xưởng Ươm Sáng Kiến — KBN-M1 (Bản chuẩn hóa Z181 v9)

Gói này chạy **100% ngoại tuyến (Offline PWA)** trên iPhone / GitHub Pages, toàn bộ dữ liệu lưu cục bộ trên máy.

## Nội dung đã chuẩn hóa theo KBN-M1 thực tế (Nhà máy Z181)
- **40 cây chẩn đoán FMEA** bám sát đúng 4 cụm (30 chi tiết thực tế): Cụm quang học (*Lăng kính, Gương cầu, Thấu kính, Gioăng ép, Tấm ép*), Cụm điện tử (*Mạch điều khiển, Mạch LED 650±15 nm, Mạch nút bấm, Công tắc chuyển chế độ 4 kiểu, Mạch cực dương*), Cụm cơ khí (*Con trượt tầm 1–2, Con trượt hướng, Bệ kính vạch, Vòng răng, Ty đẩy, Tấm ép chữ L, Lò xo tầm hướng*) và Cụm vỏ (*Thân chính, Cụm nắp đáy ray Picatinny, Ống lót pin AA, Nắp trên, Nắp pin, Nắp chuyển mạch, Bệ nút bấm*).
- **48 sáng kiến tinh gọn** gắn đích danh từng cụm chi tiết và 17 thông số kỹ chiến thuật KBN-M1 (loại bỏ toàn bộ mục lệch phần cứng như NVG, nạp Nitơ, nắp che nút chỉnh/dây giữ, vật kính–thị kính).
- **17 chuyên đề cơ chế khoa học** (bổ sung 4 sơ đồ chuyên sâu riêng cho KBN-M1).
- **6 công cụ kỹ thuật ngoại tuyến**: Pha keo A/B + Pot-Life, Giãn nở nhiệt CTE (-20..50°C), Quy đổi Click chuẩn **0,7 phút góc** kèm cảnh báo **±15 phút góc**, Tỷ lệ nén Gioăng IPX7, Kiểm chuẩn nguồn **pin AA 1,2–1,5 VDC / ≤ 30 mA / ≥ 50 giờ**, và Bảng tra cứu 4 cụm + 17 thông số KBN-M1.

## Bước 1: Đưa lên GitHub Pages
1. Giải nén file `.zip` và tải toàn bộ các tệp (`index.html`, `manifest.json`, `sw.js`, `README.md` và 4 tệp icon `.png`) lên nhánh `main` của repository GitHub.
2. Vào **Settings → Pages** → mục **Branch** chọn `main` và `/ (root)` → bấm **Save**.

## Bước 2: Cài thành App trên iPhone
1. Mở đường dẫn GitHub Pages bằng **Safari**.
2. Bấm **Chia sẻ (Share)** → **Thêm vào MH chính (Add to Home Screen)** → **Thêm**.
3. Nếu trước đó đã cài bản v8, mở lại ứng dụng khi có mạng 1 lần để tự động cập nhật bộ nhớ đệm sang v10; các mục bạn tự thêm ở v8 sẽ tự động được giữ lại.
