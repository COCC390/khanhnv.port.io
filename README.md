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
| Unity Games và Android Apps | `portfolio.json` → `showcases` | Thêm mục vào `projects` của trang tương ứng. |
| CV | `cv.docx` | Chép hoặc thay bản Word tại `public/content/cv.docx`. Nếu đổi tên file, cập nhật `cv.file` trong `portfolio.json`. |

Một dự án trong mảng `projects` có dạng sau.

```json
{
  "id": "my-game",
  "title": "My Game",
  "summary": "A 2D platformer built with Unity.",
  "image": "images/my-game.png",
  "imageAlt": "Screenshot from My Game",
  "links": [{ "label": "Play demo", "url": "https://example.com/demo" }]
}
```

Đặt ảnh mẫu ở `public/content/images/my-game.png`. `image`, `imageAlt` và `links` là tùy chọn.
Với Contact, một mục trong `links` có thể là `{ "label": "Email", "url": "mailto:you@example.com" }`.

Trang CV hiển thị bản xem nhanh gồm chữ, tiêu đề, danh sách và bảng. Nút tải Word mở bản gốc với
bố cục và hình ảnh đầy đủ. Bạn có thể sửa `portfolio.json` bằng trình soạn thảo văn bản hoặc ngay
trên GitHub. Commit thay đổi trong `public/content/` lên `main` để GitHub Actions cập nhật site.

Trang Showcase có hai địa chỉ `#showcase/unity` và `#showcase/android`. Trang CV dùng `#cv`.
Vite dùng base `/khanhnv.port.io/` cho repository hiện tại trên GitHub Pages.
