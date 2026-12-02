# Đánh giá UI/UX — Anh Khoi 3D Software Engineer Portfolio

## Phạm vi kiểm thử

Kiểm tra trực tiếp giao diện tại `http://localhost:3000/` bằng Playwright, trên cả desktop và mobile; không thay đổi mã nguồn giao diện trong lượt đánh giá này.

| Chế độ | Kích thước viewport |
|---|---:|
| Laptop/desktop | 1440 × 900 |
| Mobile | 390 × 844 |
| Mobile nhỏ | 320 × 780, 360 × 844 |
| Tablet tham chiếu | 768 × 844 |

Đã xem các khu vực Hero, About, Experience/Education, Projects và Contact; kiểm tra bộ lọc dự án, chuyển EN/VI, mở gallery/case study, đóng modal bằng Escape, điều hướng tới Contact và thao tác sao chép email. Đã cuộn qua danh sách dự án để xác nhận 12 ảnh preview tải thành công.

## Tóm tắt

- **Laptop: 8/10** — nhận diện thương hiệu rõ, bố cục cân đối, CTA và nội dung dự án dễ tìm. Nền 3D tạo dấu ấn nhưng hơi lấn át nội dung ở một số vùng.
- **Mobile: 7/10** — bố cục một cột hoạt động và không phát hiện tràn ngang ở các kích thước đã thử. Điểm trừ lớn nhất là menu điều hướng bị ẩn hoàn toàn, trong khi hero chiếm gần 1.170 px chiều cao ở viewport 390 px.
- **Ưu tiên cải thiện:** bổ sung điều hướng mobile, hoàn thiện bản dịch tiếng Việt và tinh gọn hero cho màn hình nhỏ.

## Điểm đang làm tốt

1. **Phân cấp nội dung và nhận diện nhất quán**
   - Màu xanh chủ đạo, điểm nhấn vàng, lưới nền, thẻ bo góc và kiểu chữ tạo phong cách thống nhất từ đầu đến cuối.
   - Tên, vai trò, câu giới thiệu và hai CTA nổi bật trên Hero; trên desktop, phần giới thiệu và ảnh chân dung nằm cạnh nhau, dễ quét.

2. **Responsive cơ bản vững**
   - Trên mobile, nội dung xếp thành một cột; ảnh chân dung và các thẻ dự án vẫn hiển thị.
   - Không có tràn ngang tài liệu ở các viewport 320, 360, 390, 768 và 1440 px.
   - Nút CTA tự xuống dòng khi thiếu chỗ thay vì làm vỡ bố cục.

3. **Khu vực Projects hữu ích và có tính tương tác**
   - Bộ lọc hoạt động đúng: All hiển thị 5 dự án, AI & Tools hiển thị 2, Game Dev hiển thị 1; chọn All lần nữa khôi phục đủ 5 dự án.
   - Gallery mở được; nút Next image đổi ảnh và phím Escape đóng modal.
   - Toàn bộ 12 ảnh preview của 5 dự án đều tải được sau khi cuộn tới từng thẻ.
   - Mỗi dự án có vai trò, mô tả, tech stack và liên kết demo/mã nguồn, hỗ trợ người xem đánh giá nhanh.

4. **Tương tác và ngôn ngữ**
   - Chuyển EN/VI cập nhật nhãn điều hướng và tiêu đề dự án.
   - Liên kết Contact đưa tới đúng khu vực; nút Copy Email hiển thị xác nhận sau thao tác.
   - Thẻ, đường viền và trạng thái nút tạo độ tương phản thị giác tốt; các nút tương tác chính dễ nhận ra.

## Điểm chưa tốt và cách khắc phục

### Ưu tiên cao — Điều hướng trên mobile biến mất

Ở các chiều rộng dưới breakpoint `sm`, các liên kết About, Projects và Contact bị ẩn; thanh đầu trang chỉ còn tên thương hiệu và nút EN/VI. Người dùng mobile phải cuộn thủ công để tìm nội dung, đặc biệt bất tiện khi muốn quay lại một khu vực cụ thể.

**Đề xuất:** thêm nút menu mobile có `aria-expanded`/`aria-controls`, mở danh sách liên kết đủ vùng chạm, đóng menu sau khi chọn mục và hỗ trợ Escape. Nếu muốn giữ giao diện gọn, có thể dùng menu trượt thay vì cố nhét toàn bộ liên kết lên thanh đầu trang.

### Ưu tiên vừa — Bản dịch tiếng Việt chưa đồng nhất

Một số nội dung vẫn cố định bằng tiếng Anh khi chuyển VI, chẳng hạn ticker, “AWS Intern Alumnus”, “Open to Work” và tên category trong thẻ dự án. Trải nghiệm song ngữ vì vậy chưa trọn vẹn.

**Đề xuất:** đưa các nhãn này vào bộ từ điển EN/VI dùng chung; kiểm tra cả nội dung trong modal, nhãn điều khiển gallery, trạng thái công việc và văn bản hỗ trợ/alt text.

### Ưu tiên vừa — Hero quá cao trên mobile

Ở viewport 390 × 844, Hero cao khoảng 1.168 px; ảnh chân dung chỉ bắt đầu xuất hiện gần cuối màn hình đầu tiên. Tiêu đề dài xuống ba dòng, vai trò có thể xuống hai dòng, sau đó mới tới ảnh, khiến người xem phải cuộn để thấy đầy đủ hồ sơ ban đầu.

**Đề xuất:** giảm khoảng đệm/khoảng cách dọc ở breakpoint nhỏ, giới hạn số dòng hoặc cỡ chữ của phần giới thiệu, đồng thời cân nhắc đưa ảnh chân dung lên gần nội dung chính hơn. Giữ CTA dễ thấy và kiểm tra lại cả nội dung VI vốn có thể dài hơn EN.

### Ưu tiên vừa — Nền 3D cạnh tranh với nội dung

Các vòng 3D chạy xuyên phía sau các thẻ bán trong suốt. Hiệu ứng nổi bật nhưng có lúc làm phần Hero dày và nhiều lớp thị giác; trên điện thoại, mô hình lớn khiến nội dung trung tâm kém thoáng.

**Đề xuất:** giảm kích thước/độ mờ của mô hình trên mobile, đặt tâm mô hình lệch khỏi vùng chữ và giữ nền sau thẻ đủ đặc để bảo vệ khả năng đọc. Cân nhắc giảm tần suất render/DPR trên thiết bị nhỏ và tôn trọng `prefers-reduced-motion` cho cả chuyển động 3D, ticker và hiệu ứng xuất hiện.

### Ưu tiên thấp — Mép thẻ ảnh hơi chật ở màn hình 320 px

Không có tràn ngang tài liệu, nhưng bounding box của thẻ ảnh Hero vượt nhẹ mép trái ở viewport 320 px; phần bóng/viền ngoài có thể bị cắt do vùng Hero ẩn overflow.

**Đề xuất:** thu nhỏ nhẹ ảnh/thẻ và khoảng đệm ở breakpoint rất nhỏ; kiểm tra bóng đổ ở 320 px để bảo đảm không bị cắt, nhưng tránh tạo thanh cuộn ngang.

### Ưu tiên thấp — Rà soát tính cập nhật của nội dung hồ sơ

Phần giới thiệu ghi “sinh viên năm 3”, trong khi mốc học tập hiển thị từ tháng 9/2023 đến tháng 4/2027. Nên xác nhận cấp học hiện tại và cập nhật mô tả để nội dung không tạo cảm giác cũ hoặc mâu thuẫn với timeline.

**Đề xuất:** rà soát định kỳ năm học, mốc kinh nghiệm và trạng thái tuyển dụng; dùng một nguồn dữ liệu duy nhất cho các nội dung lặp lại.

## Kết quả kiểm tra nhanh

| Hạng mục | Kết quả |
|---|---|
| Co giãn ở 320–1440 px | Đạt; không phát hiện tràn ngang tài liệu |
| Bộ lọc dự án | Đạt; All 5, AI & Tools 2, Game Dev 1 |
| Đổi ngôn ngữ | Đạt một phần; nội dung chính đổi, còn nhãn tiếng Anh cố định |
| Gallery/case study | Đạt; mở được, đổi ảnh được, Escape đóng modal |
| Ảnh preview dự án | Đạt; 12/12 ảnh tải thành công khi cuộn tới |
| Liên kết Contact | Đạt; tới đúng `#contact` |
| Copy Email | Đạt; hiển thị trạng thái xác nhận |
| Menu điều hướng mobile | Cần cải thiện; các liên kết bị ẩn dưới breakpoint `sm` |

*Đánh giá tập trung vào giao diện và luồng tương tác quan sát được; chưa bao gồm audit accessibility đầy đủ, đo hiệu năng/Lighthouse hoặc xác minh nội dung đích của liên kết bên ngoài.*
