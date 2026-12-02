# UI/UX — Portfolio

## Trạng thái ưu tiên

Các yêu cầu P1, P2 và P3 trong brief đã được triển khai và kiểm tra. Tech Stack hiện có 13 mục, gồm 8 biểu tượng SVG và 5 badge viết tắt kèm tên theo phương án dự phòng.

## Đã hoàn thành theo brief

- **P1 — Hero mobile-first:** ở `390×844` và `320×780`, Hero cao đúng bằng viewport; ảnh `80×80px` và handle lớn hơn nằm đầu thẻ. Tiêu đề dùng “Anh Khoi” / “Anh Khôi”, hiển thị gọn trong 1–2 dòng; hai CTA nằm cùng hàng và bằng kích thước trên mobile.
- **P1 — Reduced motion động:** marquee chuyển sang `animation-name: none` và `duration: 0s`; event `change` dừng và chạy lại timer đổi vai trò mà không reload. Canvas của `HeroScene` chuyển sang `frameloop="demand"`; Hero bỏ hiệu ứng xuất hiện khi giảm chuyển động.
- **P2 — Tech Stack:** 13 chip gồm 8 biểu tượng SVG (có Tailwind CSS) và 5 badge viết tắt; tất cả giữ nhãn chữ và tự wrap trên mobile.
- **P3 — Ticker EN/VI:** Playwright xác nhận ticker Tiếng Việt hiển thị `ANH KHOI ✦ KỸ SƯ PHẦN MỀM ✦ AWS CLOUD`.
- **Điều hướng mobile:** nút menu báo `aria-expanded` đúng trạng thái; menu mở được, đóng bằng `Escape` và tự đóng sau khi chọn About.
- **Navbar ở 320px:** `anhkhoi-cloudswe` giữ một dòng (`white-space: nowrap`, cao 16px); trang không tràn ngang.
- **Biểu tượng AWS:** SVG không còn chứa chữ; nhãn chip hiển thị `AWS` một lần.
- **Badge và CTA Hero:** badge không còn icon, hiển thị đúng “FPT University • Former AWS Intern” / “FPT University • Cựu Thực tập sinh AWS”; CTA EN là “Explore Projects” và “Get In Touch”.
- **Nội dung song ngữ:** đã xác nhận trạng thái nhận việc, ticker và đoạn giới thiệu About đổi theo EN/VI. “Final-year / sinh viên năm cuối” vẫn nằm trong About, không nằm trên Hero.

## Kết quả kiểm tra Playwright

Đã kiểm tra trực tiếp `http://localhost:3000/`, chụp giao diện ở laptop và mobile, kiểm tra trạng thái EN/VI và reduced motion.

| Viewport | Kết quả |
| --- | --- |
| Laptop `1440×900` | Hero cao `900px`; canvas phủ khu vực Hero, ảnh chân dung desktop hiển thị; không tràn ngang. |
| Mobile `390×844` | Hero cao `844px`; avatar `80×80px`; CTA cùng hàng (`146×39px` mỗi nút); không tràn ngang. |
| Mobile `320×780` | Hero cao `780px`; avatar `80×80px`; tiêu đề gọn 2 dòng; CTA cùng hàng (`111×39px` mỗi nút); navbar giữ một dòng; không tràn ngang. |
| About trên mobile | 13 chip Tech Stack wrap thành nhiều hàng; Tailwind CSS có SVG và nhãn; không tràn ngang. AWS chỉ có nhãn hiển thị một lần. |

Ở các viewport này, `document.documentElement.scrollWidth` bằng `clientWidth`, tức không phát hiện tràn ngang. Scene 3D trên laptop bổ trợ nội dung cloud/code/backend; trên mobile, các hình khối lộ ra quanh thẻ thay vì che phần chữ.

> Playwright `emulateMedia` cập nhật CSS/media query nhưng trong tab nền không phát `MediaQueryList` event. Để xác minh handler ứng dụng, lần retest đã phát event `change` trên cùng MediaQueryList: timer vai trò được tạo khi tắt reduced motion và bị clear khi bật lại, không cần reload.
