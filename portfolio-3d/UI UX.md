# UI/UX — Portfolio

## Ưu tiên thực hiện tiếp

### P1 — Hoàn thiện bố cục Hero trên mobile
- Ở viewport `390×844`, Hero cao khoảng `1000px`; thẻ ảnh bắt đầu gần `y=648`, nên chỉ hiện một phần trong màn hình đầu tiên. Ở `320px`, Hero còn cao hơn.
- Sắp xếp lại mobile để thông điệp, ảnh và artwork 3D cùng tạo thành một bố cục có chủ đích; giảm khoảng trống/chiều cao không cần thiết, tránh cảm giác ảnh và nội dung bị đẩy khỏi màn hình đầu. Không thu nhỏ chữ đến mức khó đọc.
- Kiểm tra lại ở `320px`, `390px` và laptop; giữ nội dung đầy đủ, không tràn ngang, CTA dễ thao tác.

### P1 — Tôn trọng `prefers-reduced-motion` trên toàn Hero
- Đã tắt marquee khi giảm chuyển động, nhưng scene Three.js và hiệu ứng đổi vai trò trong Hero vẫn có chuyển động liên tục.
- Khi hệ thống bật giảm chuyển động, dừng hoặc chuyển các hiệu ứng đó sang trạng thái tĩnh; giữ nguyên nội dung và độ rõ của scene.

### P2 — Dùng logo thương hiệu cho Tech Stack
- Các công nghệ trong About hiện vẫn chủ yếu hiển thị dưới dạng chip chữ.
- Thay bằng logo SVG/brand asset phù hợp (ưu tiên asset cục bộ), luôn đi kèm tên công nghệ dạng chữ để dễ đọc, truy cập và không phụ thuộc vào biểu tượng. Kiểm tra kích thước, căn hàng và wrap trên mobile.

### P3 — Hoàn thiện nội dung EN/VI
- Một số nội dung ticker/nhãn phụ vẫn còn tiếng Anh ở giao diện Tiếng Việt. Rà soát các nội dung này, giữ thuật ngữ kỹ thuật phổ biến khi phù hợp và bảo đảm cách viết nhất quán.

## Đã hoàn thành và xác minh

- **Menu mobile:** có nút menu, `aria-expanded`, `aria-controls="mobile-menu"`, đóng bằng `Escape` và đóng sau khi chọn About/Projects/Contact.
- **Bản dịch:** đã Việt hóa nhãn AWS, trạng thái nhận việc và các nhãn danh mục dự án. Playwright xác nhận đổi EN/VI cập nhật nội dung giao diện.
- **Hero 3D:** artwork hướng tới chủ đề phần mềm/cloud/backend thay vì hình khối trang trí chung chung; canvas phủ khu vực Hero và không chặn thao tác.
- **Reduced motion cho marquee:** Playwright xác nhận marquee chạy bình thường khi không giảm chuyển động và có `animation-name: none`, `duration: 0s` khi bật `prefers-reduced-motion`.
- **Thông tin học vấn:** EN hiển thị “final-year”; VI hiển thị “sinh viên năm cuối”. Playwright xác nhận nội dung trong phần About.

> Lưu ý: nội dung “final-year / sinh viên năm cuối” nằm trong phần About, không nằm ở Hero. Người xem cần cuộn xuống mới thấy, nên thay đổi profile này không tạo khác biệt ở màn hình đầu.

## Kết quả kiểm tra Playwright

Đã kiểm tra trang `http://localhost:3000/` ở laptop và mobile:

| Viewport | Kết quả |
| --- | --- |
| Laptop `1440×900` | Canvas phủ Hero; scene gắn với chủ đề portfolio; không phát hiện tràn ngang. |
| Mobile `390×844` | Không phát hiện tràn ngang; Hero khoảng `1000px`, ảnh bắt đầu gần `y=648` và About ở khoảng `y=1000`. Phần ảnh/hero chưa gọn trong màn hình đầu. |
| Mobile `320px` | Không phát hiện tràn ngang; Hero khoảng `1052px`. Cần tiếp tục tinh gọn bố cục mobile. |

Trang Playwright chạy ở tab nền trong lần kiểm tra này; kích thước, nội dung và computed styles đã được xác minh, nhưng cần xem lại chuyển động trực tiếp ở tab hiển thị để đánh giá cảm giác animation chính xác.

## Brief triển khai mobile-first

> Thiết kế lại Hero portfolio theo hướng mobile-first, tham khảo tinh thần trình bày rõ ràng và giàu tính đồ họa của mẫu DCY nhưng không sao chép. Trên mobile, giữ tiêu đề, mô tả, CTA, ảnh chân dung và artwork 3D cân đối, có thứ bậc rõ ràng; tránh cắt ảnh, khoảng trống lớn và để người xem hiểu ngay đây là portfolio Software/Cloud Engineer. Artwork 3D phải bổ trợ nội dung, không làm giảm độ tương phản. Giữ thiết kế đầy đủ ở 320px, 390px và laptop, không tràn ngang. Tôn trọng `prefers-reduced-motion`. Thay chip Tech Stack bằng logo thương hiệu phù hợp kèm nhãn chữ có thể đọc được. Không bỏ nội dung hoặc thu nhỏ chữ để ép vừa màn hình.
