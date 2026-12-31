# Khánh Nguyễn — Portfolio

Portfolio tĩnh dùng React và Vite. Trang chủ dựa trên bản thiết kế Figma.

## Chạy trên máy

```sh
npm install
npm run dev
```

Vite in URL để mở trình duyệt. Dùng `npm run build` để tạo bản tĩnh trong `dist/`.

## Chỉnh nội dung trong `public/content/`

| Nội dung | Vị trí | Cách chỉnh |
| --- | --- | --- |
| Lời chào trên trang chủ | `portfolio.json` → `profile.introduction` | Sửa `greeting` và `lines`. |
| Popup About me và Contact | `portfolio.json` → `profile.about` và `profile.contact` | Mỗi chuỗi trong `paragraphs` là một đoạn. Liên kết dùng `links`. |
| Unity Games, Android Apps và Other | `portfolio.json` → `showcases` | Thêm mục vào `projects` của tab tương ứng. |
| CV | `cv.docx` | Chép hoặc thay bản Word tại `public/content/cv.docx`. Nếu đổi tên file, cập nhật `cv.file` trong `portfolio.json`. |

Trong **Unity Games**, mỗi game có trường `development` ngay sau `id`. Điền
`"development": "solo"` cho game tự làm hoặc `"development": "team"` cho game làm cùng nhóm
hoặc công ty. Trang mở sẵn nhóm **Solo** và xếp game thiếu trường này vào **Solo**.

Một dự án trong mảng `projects` có dạng sau.

```json
{
  "id": "my-app",
  "title": "My App",
  "icon": "images/my-app-icon.png",
  "summary": "An Android app for saving and practicing vocabulary.",
  "contributions": [
    "Designed the vocabulary practice flow.",
    "Built the flashcard review screen."
  ],
  "links": [
    { "label": "Google Play", "url": "https://play.google.com/store/apps/details?id=com.example.myapp" },
    { "label": "GitHub", "url": "https://github.com/your-name/my-app" }
  ],
  "images": [
    { "src": "images/my-app-practice.png", "alt": "Vocabulary practice in My App" },
    { "src": "images/my-app-progress.png", "alt": "Weekly progress in My App" }
  ]
}
```

Đặt file icon và ảnh minh họa trong `public/content/images/`, rồi điền đường dẫn tương đối như
trong ví dụ. `icon`, `images` và `links` là tùy chọn. Mỗi dự án dùng một `id` riêng.
`summary` giới thiệu dự án. Mỗi chuỗi trong `contributions` là một gạch đầu dòng trong
**My Contributions**. Áp dụng cho mọi tab. Bỏ trường này hoặc để `[]` nếu chưa có nội dung.
Với thiết kế web, web dev, backend, REST API hoặc dự án agent, thêm dự án vào `projects` của
showcase có `"id": "other"`.
`alt` mô tả nội dung ảnh cho người dùng trình đọc màn hình. Với cú pháp một ảnh `image` và
`imageAlt`, website hiện ảnh đó trước các ảnh trong `images`.
Với Contact, một mục trong `links` có thể là `{ "label": "Email", "url": "mailto:you@example.com" }`.

Trang CV hiển thị bản xem nhanh gồm chữ, tiêu đề, danh sách và bảng. Nút tải Word mở bản gốc với
bố cục và hình ảnh đầy đủ. Bạn có thể sửa `portfolio.json` bằng trình soạn thảo văn bản hoặc ngay
trên GitHub. Commit thay đổi trong `public/content/` lên `main` để GitHub Actions cập nhật site.

Showcase có ba địa chỉ `#showcase/unity`, `#showcase/android` và `#showcase/other`.
Trang CV dùng `#cv`.
Vite dùng base `/khanhnv.port.io/` cho repository hiện tại trên GitHub Pages.

## Thêm nhạc nền

Chép các bài nhạc vào `public/content/sound/`. Nên dùng MP3 để tương thích với nhiều trình duyệt.
Thứ tự phát dựa trên tên file, ví dụ `01-night-drive.mp3`, `02-sunset.mp3`. Một bài sẽ lặp lại
chính nó. Nhiều bài sẽ chạy lần lượt rồi quay về bài đầu.

Nhạc mặc định tắt khi khách truy cập lần đầu. Khách có thể bật hoặc tắt trong
**05 Settings → Background music** trên trang chủ. Website nhớ lựa chọn trên cùng trình duyệt.
Nếu khách đã bật nhưng trình duyệt chặn tự phát, nhạc sẽ thử phát lại khi họ nhấp hoặc chạm trang.
Nhạc đang phát tiếp tục khi chuyển sang Showcase hoặc CV. Nếu thư mục trống, khách vẫn có thể
tắt lựa chọn đã lưu.

Vite tạo danh sách từ thư mục nhạc khi build. Khi thêm, xóa hoặc đổi tên file, commit và push lên
`main` để workflow hiện tại build lại và cập nhật nhạc trên GitHub Pages.

## Chạy lại deploy

Job build đặt tên riêng cho artifact mỗi lần upload. Job deploy đợi 60 giây để GitHub nhận ra
artifact. Nếu chỉ job deploy lỗi, **Re-run failed jobs** sẽ dùng lại artifact của job build khi
artifact còn hạn. Sau khi cập nhật workflow, push lên `main` để tạo lượt chạy với cấu hình mới.
