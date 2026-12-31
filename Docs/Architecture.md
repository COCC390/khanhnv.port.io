# Architecture — Game Developer Portfolio

> Tài liệu này mô tả kiến trúc MVP cho portfolio cá nhân. Dự án ưu tiên dễ làm, ít phụ thuộc và dễ cập nhật. Đây là website tĩnh chạy trên trình duyệt, không có backend.

## 1. Phạm vi và công nghệ

| Thành phần | Lựa chọn | Mục đích |
|---|---|---|
| UI | React + JavaScript/JSX | Chia giao diện thành component có thể tái sử dụng |
| Build tool | Vite | Chạy môi trường phát triển và tạo bản build tĩnh |
| Styling | CSS | Layout, giao diện responsive và hiệu ứng nhân vật |
| Nội dung portfolio | Tệp tĩnh trong `public/content/` | Cấu hình JSON, hình dự án, CV Word và nhạc nền |
| Tương tác | React state, CSS animation và browser APIs | Lời thoại, biểu cảm, điều hướng và tương tác nhân vật |
| Hosting | GitHub Pages | Phục vụ các tệp HTML, CSS, JavaScript và asset tĩnh |
| Deploy | GitHub Actions | Build và xuất bản site khi cập nhật repository |

Không dùng Node.js làm backend runtime, không có cơ sở dữ liệu, tài khoản người dùng hay API riêng. Node.js chỉ cần trên máy phát triển để chạy Vite và build website.

## 2. Kiến trúc tổng quan

```mermaid
flowchart LR
    Source["React source and static assets"] --> Build["Vite production build"]
    Build --> Pages["GitHub Pages"]
    Pages --> Browser["Visitor browser"]
    Browser --> UI["Portfolio UI and local interactions"]
```

- GitHub Actions cài dependency và chạy Vite build.
- Job build tải artifact với tên gồm ID và số lần thử của workflow. Job deploy đợi GitHub nhận ra
  artifact, rồi xuất bản đúng artifact do job build chỉ định.
- GitHub Pages phục vụ nội dung trong thư mục `dist/` sau khi build.
- React chạy trong trình duyệt của khách truy cập. State chỉ cần cho tương tác giao diện được giữ ở client.
- Các đường dẫn liên hệ, demo game, Play Store, itch.io, GitHub và LinkedIn là liên kết trực tiếp tới dịch vụ bên ngoài.

## 3. Luồng nội dung và tương tác

1. Trình duyệt tải `public/content/portfolio.json` từ cùng website.
2. `ShowcaseSection` hiển thị dự án trong Unity Games, Android Apps hoặc Other. Mỗi thẻ có thể
   hiển thị danh sách phần việc cá nhân từ trường `contributions`.
3. Khách truy cập chuyển giữa các tab Showcase qua URL fragment. Trong Unity Games, bộ lọc
   Solo và Team dùng state cục bộ và trường `development` của từng game.
4. `HeroSection` hiển thị lời chào và mở popup About hoặc Contact từ cấu hình JSON. Popup hỗ trợ liên kết HTTPS và `mailto:`.
5. Trang CV tải file `.docx` khi người dùng vào trang, đọc nội dung để xem nhanh và cung cấp liên kết tải bản gốc.
6. **Settings** trên Home cho phép bật nhạc nền. Một phần tử `<audio>` dùng chung cho các trang,
   và tải bài khi khách bật hoặc quay lại với lựa chọn đã bật. Nếu trình duyệt chặn tự phát,
   thao tác nhấp hoặc chạm của khách sẽ thử phát lại. Vite tạo danh sách từ tên file trong
   `public/content/sound/` khi build.

`HeroScene` dùng các lớp ảnh từ Figma. Canvas WebGL làm chuyển động phần cỏ trong ảnh nền. SVG/CSS điều khiển đèn, khói, thiêu thân và chuyển động chờ của nhân vật. Cảnh tạm dừng khi mở popup và tắt chuyển động khi trình duyệt báo `prefers-reduced-motion`.

Site lưu riêng lựa chọn bật hoặc tắt nhạc trong `localStorage` trên trình duyệt của khách.
Lựa chọn chỉ được dùng tại chỗ để khôi phục cài đặt ở lần truy cập sau.

## 4. Dữ liệu portfolio

Cấu hình JSON giữ `profile`, `showcases` và `cv.file`. Đường dẫn ảnh và file Word tính từ
`public/content/`. Xem ví dụ chỉnh nội dung trong `README.md`.

- Chỉ thêm các trường thực sự được giao diện sử dụng.
- Không lưu thông tin nhạy cảm, thông tin cá nhân không cần thiết hoặc token trong dữ liệu này.
- Kiểm tra liên kết ngoài trước khi đưa lên site.

## 5. Tổ chức mã nguồn

Cấu trúc chi tiết nằm trong `ProjectStructure.md`. Các ranh giới chính:

- `src/components/`: menu điều hướng, lời chào, popup và danh sách liên kết dùng chung.
- `src/sections/`: các màn hình trang chủ, Showcase và CV.
- `src/data/`: mã tải nội dung tĩnh và đọc bản xem nhanh Word.
- `src/assets/`: hình ảnh và sprite được import trong mã nguồn.
- `public/`: tệp cần URL cố định, gồm thư mục `content/` để cập nhật portfolio và CV.

## 6. Giới hạn triển khai

- Repository hiện tại dùng Vite `base: '/khanhnv.port.io/'`.
- Nếu đổi tên repository, cập nhật `base` và kiểm tra lại các đường dẫn asset.
- Dùng GitHub Actions làm nguồn deploy trong Settings → Pages.
- Không đặt asset hoặc route theo giả định rằng website chạy ở domain root.
- Chỉ thêm thư viện đồ họa 3D như Three.js nếu thiết kế thực sự cần cảnh hoặc nhân vật 3D.

## 7. Vận hành và bảo mật

- Không cần server, database, cron job, logging service hay backup dữ liệu người dùng.
- Mọi nội dung build vào frontend đều công khai. Không đưa API key, token, mật khẩu hoặc bí mật vào mã nguồn hay biến `VITE_*`.
- Ưu tiên ảnh được nén phù hợp và animation nhẹ để trang tải tốt trên thiết bị di động.
- Khi dùng animation, tôn trọng thiết lập giảm chuyển động của hệ điều hành (`prefers-reduced-motion`).
