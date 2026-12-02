# UI/UX — Portfolio

## Việc còn lại theo ưu tiên

### P2 — Chốt phạm vi logo Tech Stack
- Hiện có 7/12 công nghệ dùng biểu tượng SVG; 5 công nghệ còn lại dùng badge viết tắt kèm tên, đúng phương án dự phòng trong brief.
- Có nhánh SVG cho Tailwind CSS nhưng Tailwind CSS không có trong `PROFILE.techStack`, nên logo đó không xuất hiện. Chỉ thêm công nghệ này vào danh sách nếu muốn nó được hiển thị.

## Đã hoàn thành theo brief

- **P1 — Hero mobile-first:** ở `390×844` và `320×780`, Hero cao đúng bằng viewport; ảnh nhỏ, handle và trạng thái nhận việc nằm đầu thẻ. Tiêu đề, vai trò, quote và hai CTA đều nằm trong màn hình đầu.
- **P1 — Reduced motion động:** marquee chuyển sang `animation-name: none` và `duration: 0s`; event `change` dừng và chạy lại timer đổi vai trò mà không reload. Canvas của `HeroScene` chuyển sang `frameloop="demand"`; Hero bỏ hiệu ứng xuất hiện khi giảm chuyển động.
- **P2 — Tech Stack:** các chip có biểu tượng SVG hoặc badge viết tắt, đồng thời giữ nhãn chữ. Trên mobile, chúng tự wrap mà không gây tràn ngang.
- **P3 — Ticker EN/VI:** Playwright xác nhận ticker Tiếng Việt hiển thị `ANH KHOI ✦ KỸ SƯ PHẦN MỀM ✦ AWS CLOUD`.
- **Điều hướng mobile:** nút menu báo `aria-expanded` đúng trạng thái; menu mở được, đóng bằng `Escape` và tự đóng sau khi chọn About.
- **Navbar ở 320px:** `anhkhoi-cloudswe` giữ một dòng (`white-space: nowrap`, cao 16px); trang không tràn ngang.
- **Biểu tượng AWS:** SVG không còn chứa chữ; nhãn chip hiển thị `AWS` một lần.
- **Nội dung song ngữ:** đã xác nhận trạng thái nhận việc, ticker và đoạn giới thiệu About đổi theo EN/VI. “Final-year / sinh viên năm cuối” vẫn nằm trong About, không nằm trên Hero.

## Kết quả kiểm tra Playwright

Đã kiểm tra trực tiếp `http://localhost:3000/`, chụp giao diện ở laptop và mobile, kiểm tra trạng thái EN/VI và reduced motion.

| Viewport | Kết quả |
| --- | --- |
| Laptop `1440×900` | Hero cao `900px`; thẻ nội dung và ảnh chân dung `320×320` cân đối; canvas phủ khu vực Hero. Không tràn ngang. |
| Mobile `390×844` | Hero cao `844px`; cả hai CTA hiện trong màn hình đầu (đáy CTA thấp nhất gần `y=699`). Ảnh, handle và trạng thái hiển thị phía trên lời chào. Không tràn ngang. |
| Mobile `320×780` | Hero cao `780px`; ảnh bắt đầu gần `y=168`, đáy CTA gần `y=693`. Navbar giữ tên thương hiệu trên một dòng. Không tràn ngang. |
| About trên mobile | 12 chip Tech Stack wrap thành nhiều hàng; nhãn vẫn đọc được và không tràn ngang. Chip AWS chỉ hiển thị nhãn một lần. |

Ở các viewport này, `document.documentElement.scrollWidth` bằng `clientWidth`, tức không phát hiện tràn ngang. Scene 3D trên laptop bổ trợ nội dung cloud/code/backend; trên mobile, các hình khối lộ ra quanh thẻ thay vì che phần chữ.

> Playwright `emulateMedia` cập nhật CSS/media query nhưng trong tab nền không phát `MediaQueryList` event. Để xác minh handler ứng dụng, lần retest đã phát event `change` trên cùng MediaQueryList: timer vai trò được tạo khi tắt reduced motion và bị clear khi bật lại, không cần reload.
