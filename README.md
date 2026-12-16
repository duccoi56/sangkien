# KBN-M1 · Luận Chứng Kỹ Thuật, Mô Hình 3D & Xưởng Sáng Kiến (Z181)

Ứng dụng web ngoại tuyến (Offline PWA) tối ưu cho **iPhone 13 Pro Max** và triển khai trực tiếp trên **GitHub Pages**, hợp nhất trọn vẹn 2 không gian làm việc trên cùng 1 lõi dữ liệu chuẩn **Nhà máy Z181 — Tổng cục CNQP**:

## 1. Không gian Luận chứng kỹ thuật (Giữ nguyên 100% V2.0)
- **5 tab đầy đủ:** Tổng quan (17 thông số xác minh Z181, biểu đồ Benchmark), Khoa học (phân tích đánh đổi quang–điện–cơ, tương thích kính nhìn đêm **ÔNĐ-1M** `600–900 nm`), Phương án (**PA1: KBN-M1A** & **PA2: KBN-M2**, Ma trận Trade-off, Chương 5 TRL), Phụ lục (4 cụm / 30 chi tiết), và Kiểm chứng (4 khoảng trống cần đo thực nghiệm: sốc `500 g`, rung `10–150 Hz`, phổ ÔNĐ-1M, tháo mẫu nội bộ).
- **Mô hình 3D WebGL (`3d.html`, nạp lười tối ưu GPU):** 30 chi tiết chuẩn (`p01`–`p30`) tách nổ 2 tầng, mô phỏng tia `650 nm`, bản đồ nhiệt nâng cấp PA1/PA2.

## 2. Không gian Xưởng Sáng Kiến & Chẩn Đoán (Chuẩn hóa Z181)
- **56 Sáng kiến 2 tầng:** 6 đề tài Thiết kế sản phẩm (PA1/PA2) + 50 khung Đồ gá & Quy trình phân xưởng. Số liệu ước tính cũ từ bản v9 giữ dạng **chữ mờ tham khảo**, bị khóa không cộng vào ROI cho đến khi bạn nhập số đo thực tế và bấm xác nhận. Hỗ trợ Nhật ký thử nghiệm, ảnh hiện trường, chấm điểm Hội đồng và **xuất Đề cương Word (`.doc`)**.
- **44 cây chẩn đoán FMEA & 19 chuyên đề SVG:** Ánh xạ 1-1 tới mã `p01`–`p30` (bấm **Xem 3D** mở thẳng chi tiết), bổ sung 2 sơ đồ chuyên sâu về **ÔNĐ-1M / Narrow-Notch** và **Mạch Boost `1,5 V → 2,2 V` cho LED `650 nm`**.
- **6 Công cụ đo kiểm ngoại tuyến:** Pin AA có hiệu suất Boost Converter & đối chiếu PA1, Quy đổi Click (`0,7 MOA` / `±15 MOA`), Nén Gioăng IPX7, Pha keo & Pot-Life, CTE (`-20..+50°C`), Bảng tra 17 thông số Z181, kèm **Chế độ Xưởng (Shop Mode)** và **Giữ sáng màn hình (Wake Lock)**.
- **Thống kê thực nghiệm & Sao lưu JSON:** Chỉ tính hiệu quả từ số liệu đã xác thực; hỗ trợ xuất/nhập bản sao lưu `.json`.

## 3. Hướng dẫn đưa lên GitHub Pages & cài lên iPhone
1. Giải nén `KBN_M1_Unified_iOS_PWA.zip` và tải toàn bộ tệp (bao gồm thư mục `icons/` và `vendor/`) lên nhánh `main` của kho GitHub.
2. Vào **Settings → Pages** → **Branch** chọn `main` và `/ (root)` → **Save**.
3. Mở đường dẫn GitHub Pages bằng **Safari trên iPhone** → bấm **Chia sẻ (Share)** → **Thêm vào Màn hình chính (Add to Home Screen)**.
