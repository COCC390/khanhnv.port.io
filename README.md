# Khánh Nguyễn — Portfolio

Portfolio tĩnh dùng React và Vite. Trang chủ dựa trên bản thiết kế Figma.

## Chạy trên máy

```sh
npm install
npm run dev
```

Vite in URL để mở trình duyệt. Dùng `npm run build` để tạo bản tĩnh trong `dist/`.

## Chỉnh nội dung

| Nội dung | File | Cách chỉnh |
| --- | --- | --- |
| Lời chào trên trang chủ | `src/data/profile.js` | Sửa `introduction.greeting` và `introduction.lines`. |
| Popup About me và Contact | `src/data/profile.js` | Mỗi chuỗi trong `paragraphs` là một đoạn. Thêm liên kết vào `links` theo mẫu dưới đây. |
| Unity Games và Android Apps | `src/data/projects.js` | Thêm mục vào `projects` của trang tương ứng. Mỗi mục có `id`, `title`, `summary` và có thể thêm `links`, `image`, `imageAlt`. |
| CV | `src/data/cv.js` | Điền `summary` và thêm mục vào `sections`. Mỗi section có `title` và `entries`. |

Ví dụ dữ liệu cho popup Contact:

```js
contact: {
  title: 'Contact',
  paragraphs: ['Feel free to get in touch.'],
  links: [{ label: 'Email', url: 'mailto:you@example.com' }],
},
```

Ví dụ dữ liệu cho một mục CV:

```js
{
  title: 'Experience',
  entries: [
    { title: 'Unity Developer', detail: 'Studio · 2024–2026', description: 'Your role and work.' },
  ],
},
```

Trang Showcase có hai địa chỉ `#showcase/unity` và `#showcase/android`. Trang CV dùng `#cv`.
Vite dùng base `/khanhnv.port.io/` cho repository hiện tại trên GitHub Pages.
