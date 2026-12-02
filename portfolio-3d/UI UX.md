# UI/UX — Portfolio

## Việc còn lại theo ưu tiên

### P2 — Chỉnh vài chi tiết giao diện trên mobile
- Ở `320px`, tên `anhkhoi-cloudswe` trên navbar tự xuống thành hai dòng. Thu gọn nhãn hoặc dành không gian ổn định hơn cho nút menu và bộ chọn ngôn ngữ.
- Tech Stack hiển thị chữ `AWS` hai lần: một lần trong SVG và một lần ở nhãn bên cạnh. Giữ biểu tượng không chữ hoặc bỏ phần chữ trong SVG.
- `useReducedMotion` dừng vòng đổi vai trò khi bật giảm chuyển động. Khi đổi lại sang không giảm chuyển động trong lúc trang đang mở, vòng đổi vai trò không tự chạy lại trong lần thử; sau khi tải lại trang thì chạy. Nếu cần hỗ trợ đổi tùy chọn hệ thống ngay tức thì, cần xác minh và xử lý cập nhật preference động.

### P2 — Xác nhận phạm vi logo Tech Stack
- Hiện có 7/12 công nghệ dùng biểu tượng SVG; 5 công nghệ còn lại dùng badge viết tắt kèm tên, đúng phương án dự phòng trong brief.
- Có nhánh SVG cho Tailwind CSS nhưng Tailwind CSS không có trong `PROFILE.techStack`, nên logo đó không xuất hiện. Chỉ thêm công nghệ này vào danh sách nếu muốn nó được hiển thị.

## Đã hoàn thành theo brief

- **P1 — Hero mobile-first:** ở `390×844` và `320×780`, Hero cao đúng bằng viewport; ảnh nhỏ, handle và trạng thái nhận việc nằm đầu thẻ. Tiêu đề, vai trò, quote và hai CTA đều nằm trong màn hình đầu.
- **P1 — Reduced motion:** marquee chuyển sang `animation-name: none` và `duration: 0s`; vai trò không đổi trong thời gian chờ khi bật giảm chuyển động. `HeroScene` chuyển Canvas sang `frameloop="demand"`; Hero dùng `useReducedMotion` để bỏ hiệu ứng xuất hiện và vòng đổi vai trò.
- **P2 — Tech Stack:** các chip có biểu tượng SVG hoặc badge viết tắt, đồng thời giữ nhãn chữ. Trên mobile, chúng tự wrap mà không gây tràn ngang.
- **P3 — Ticker EN/VI:** Playwright xác nhận ticker Tiếng Việt hiển thị `ANH KHOI ✦ KỸ SƯ PHẦN MỀM ✦ AWS CLOUD`.
- **Điều hướng mobile:** nút menu báo `aria-expanded` đúng trạng thái; menu mở được, đóng bằng `Escape` và tự đóng sau khi chọn About.
- **Nội dung song ngữ:** đã xác nhận trạng thái nhận việc, ticker và đoạn giới thiệu About đổi theo EN/VI. “Final-year / sinh viên năm cuối” vẫn nằm trong About, không nằm trên Hero.

## Kết quả kiểm tra Playwright

Đã kiểm tra trực tiếp `http://localhost:3000/`, chụp giao diện ở laptop và mobile, kiểm tra trạng thái EN/VI và giả lập reduced motion.

| Viewport | Kết quả |
| --- | --- |
| Laptop `1440×900` | Hero cao `900px`; thẻ nội dung và ảnh chân dung `320×320` cân đối; canvas phủ khu vực Hero. Không tràn ngang. |
| Mobile `390×844` | Hero cao `844px`; cả hai CTA hiện trong màn hình đầu (đáy CTA thấp nhất gần `y=699`). Ảnh, handle và trạng thái hiển thị phía trên lời chào. Không tràn ngang. |
| Mobile `320×780` | Hero cao `780px`; thẻ nội dung nằm khoảng `y=146–714`, đáy CTA gần `y=693`. Nội dung đầy đủ, không tràn ngang; navbar còn hiện tượng tên thương hiệu xuống dòng như ghi chú phía trên. |
| About trên mobile | 12 chip Tech Stack wrap thành nhiều hàng; nhãn vẫn đọc được và không tràn ngang. Phát hiện nhãn AWS bị lặp trong chip. |

Ở các viewport này, `document.documentElement.scrollWidth` bằng `clientWidth`, tức không phát hiện tràn ngang. Scene 3D trên laptop bổ trợ nội dung cloud/code/backend; trên mobile, các hình khối lộ ra quanh thẻ thay vì che phần chữ.

> Trong một lần đổi preference ngay trên trang đang mở, vai trò không tự tiếp tục sau khi tắt reduced motion; sau reload với `no-preference`, vai trò đổi bình thường. Ghi nhận đây là chi tiết cần xác minh thêm nếu muốn hỗ trợ thay đổi cài đặt hệ thống mà không reload.
