# Architecture — Game Developer Portfolio

> Tài liệu này mô tả kiến trúc MVP cho portfolio cá nhân. Dự án ưu tiên dễ làm, ít phụ thuộc và dễ cập nhật. Đây là website tĩnh chạy trên trình duyệt, không có backend.

## 1. Phạm vi và công nghệ

| Thành phần | Lựa chọn | Mục đích |
|---|---|---|
| UI | React + JavaScript/JSX | Chia giao diện thành component có thể tái sử dụng |
| Build tool | Vite | Chạy môi trường phát triển và tạo bản build tĩnh |
| Styling | CSS | Layout, giao diện responsive và hiệu ứng nhân vật |
| Nội dung portfolio | Dữ liệu tĩnh trong `src/data/` | Thông tin dự án, kỹ năng, liên kết và mô tả |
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
- GitHub Pages phục vụ nội dung trong thư mục `dist/` sau khi build.
- React chạy trong trình duyệt của khách truy cập. State chỉ cần cho tương tác giao diện được giữ ở client.
- Các đường dẫn liên hệ, demo game, Play Store, itch.io, GitHub và LinkedIn là liên kết trực tiếp tới dịch vụ bên ngoài.

## 3. Luồng nội dung và tương tác

1. Nội dung dự án được khai báo trong `src/data/projects.js`.
2. `ProjectsSection` đọc dữ liệu và render các `ProjectCard`.
3. Khách truy cập chọn một dự án để mở trang chi tiết, video hoặc bản chơi thử qua liên kết.
4. Nhân vật trong `HeroSection` có thể phản hồi thao tác bằng lời thoại hoặc biểu cảm được điều khiển bằng state của React.
5. Nút liên hệ dùng `mailto:` hoặc liên kết tới hồ sơ bên ngoài.

Không gửi dữ liệu của khách truy cập tới máy chủ và không lưu state tương tác sau khi đóng hoặc tải lại trang.

## 4. Dữ liệu portfolio

Dữ liệu là các object JavaScript tĩnh, ví dụ:

```js
export const projects = [
  {
    id: 'vocabulary-trainer',
    title: 'Vocabulary Trainer',
    summary: 'An Android app for saving and practicing vocabulary.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Room'],
    links: {
      source: 'https://github.com/COCC390/example',
    },
  },
]
```

- Chỉ thêm các trường thực sự được giao diện sử dụng.
- Không lưu thông tin nhạy cảm, thông tin cá nhân không cần thiết hoặc token trong dữ liệu này.
- Kiểm tra liên kết ngoài trước khi đưa lên site.

## 5. Tổ chức mã nguồn

Cấu trúc chi tiết nằm trong `ProjectStructure.md`. Các ranh giới chính:

- `src/components/`: các mảnh giao diện dùng lại như nhân vật, hộp thoại, điều hướng và thẻ dự án.
- `src/sections/`: các khu vực lớn trên trang như giới thiệu, dự án, về tôi và liên hệ.
- `src/data/`: nội dung tĩnh được hiển thị trên site.
- `src/assets/`: hình ảnh và sprite được import trong mã nguồn.
- `public/`: tệp cần URL cố định như favicon hoặc CV tải xuống.

## 6. Giới hạn triển khai

- Repository `Portfolio` cần cấu hình Vite `base: '/Portfolio/'`.
- Nếu đổi tên repository, cập nhật `base` và kiểm tra lại các đường dẫn asset.
- Dùng GitHub Actions làm nguồn deploy trong Settings → Pages.
- Không đặt asset hoặc route theo giả định rằng website chạy ở domain root.
- Chỉ thêm thư viện đồ họa 3D như Three.js nếu thiết kế thực sự cần cảnh hoặc nhân vật 3D.

## 7. Vận hành và bảo mật

- Không cần server, database, cron job, logging service hay backup dữ liệu người dùng.
- Mọi nội dung build vào frontend đều công khai. Không đưa API key, token, mật khẩu hoặc bí mật vào mã nguồn hay biến `VITE_*`.
- Ưu tiên ảnh được nén phù hợp và animation nhẹ để trang tải tốt trên thiết bị di động.
- Khi dùng animation, tôn trọng thiết lập giảm chuyển động của hệ điều hành (`prefers-reduced-motion`).
