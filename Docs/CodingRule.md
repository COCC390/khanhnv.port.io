# Coding Rules — Game Developer Portfolio

Các quy tắc này áp dụng cho website portfolio tĩnh dùng React, JavaScript/JSX, Vite và GitHub Pages. Nếu task cụ thể hoặc mã nguồn hiện tại có quy ước khác, kiểm tra trước và giữ nhất quán với yêu cầu đã được xác nhận.

## 1. Nguyên tắc chung

- Viết JavaScript và JSX theo cấu trúc hiện có; không chuyển sang TypeScript nếu chưa được yêu cầu.
- Mỗi component hoặc function nên có một trách nhiệm rõ ràng. Tách nhỏ khi điều đó giúp đọc và sửa dễ hơn.
- Ưu tiên early return thay cho nhiều tầng `if/else` lồng nhau.
- Chỉ thêm comment để giải thích lý do hoặc một quyết định không hiển nhiên; tránh comment lặp lại điều mã nguồn đã thể hiện.
- Không thêm package mới nếu API trình duyệt, React hoặc CSS hiện có đã giải quyết được nhu cầu.
- Không để `console.log` dùng để debug trong bản hoàn thiện.

## 2. Naming convention

| Thành phần | Quy ước | Ví dụ |
|---|---|---|
| React component | PascalCase | `ProjectCard`, `DialogueBox` |
| File component | Trùng tên component, đuôi `.jsx` | `ProjectCard.jsx` |
| Section | PascalCase kết thúc bằng `Section` | `HeroSection.jsx` |
| Function và biến | camelCase | `handleCharacterClick`, `isDialogueOpen` |
| Hằng số dùng chung | UPPER_SNAKE_CASE khi cần phân biệt | `MAX_VISIBLE_PROJECTS` |
| Hook | Bắt đầu bằng `use` | `useCharacterDialogue` |
| File dữ liệu/helper | camelCase hoặc kebab-case; theo mẫu đang dùng | `projects.js` |
| Thuật ngữ viết tắt | Dùng `URL`, `API` và `ID` viết hoa | `projectURL`, `projectID` |

Boolean nên dùng tiền tố như `is`, `has` hoặc `can`, ví dụ `isActive`, `hasDialogue`.

## 3. React và giao diện

- Dùng function component và hooks; không tạo class component.
- Giữ component tập trung vào giao diện và tương tác gần với giao diện đó.
- Đặt nội dung portfolio trong `src/data/`, không sao chép cùng nội dung vào nhiều component.
- Dùng `useState` cho state cục bộ như lời thoại, menu đang mở hoặc biểu cảm nhân vật.
- Chỉ tạo custom hook khi logic được tái sử dụng hoặc component sẽ rõ ràng hơn nhờ tách logic.
- Tránh `useMemo`, `useCallback` và state management library nếu chưa có vấn đề cụ thể cần giải quyết.
- Không gọi API hoặc thêm data fetching cho nội dung có thể lưu dưới dạng dữ liệu tĩnh.
- Dùng thẻ HTML semantic. Nút tương tác phải dùng được bằng bàn phím, có focus state dễ thấy và có nhãn dễ hiểu.
- Ảnh có ý nghĩa cần `alt` phù hợp; ảnh trang trí dùng `alt=""`.
- Tôn trọng `prefers-reduced-motion` cho animation không thiết yếu.
- Liên kết mở tab mới cần có thuộc tính an toàn phù hợp, ví dụ `rel="noreferrer"` cùng `target="_blank"`.

## 4. CSS và asset

- Dùng CSS và quy ước đặt tên nhất quán với stylesheet hiện có.
- Hạn chế style inline nếu style có thể đặt trong stylesheet.
- Thiết kế responsive cho màn hình điện thoại và desktop.
- Ưu tiên kích thước ảnh phù hợp và định dạng nén; tránh tải asset lớn nếu không cần thiết.
- Asset import từ mã nguồn đặt trong `src/assets/`; tệp cần đường dẫn công khai ổn định đặt trong `public/`.
- Khi tham chiếu asset, phải hỗ trợ base path `/Portfolio/` của GitHub Pages; không mặc định site nằm ở `/`.

## 5. Phạm vi static site và bảo mật

- Website không có backend, database, authentication hay API riêng. Không thêm các thành phần này khi chưa được yêu cầu.
- Không đưa password, token, private API key hoặc bí mật khác vào source code, asset hay biến `VITE_*`; giá trị frontend có thể bị người truy cập xem.
- Không thêm thu thập hoặc lưu dữ liệu khách truy cập nếu chưa được yêu cầu rõ ràng.
- Dùng `mailto:` hoặc liên kết tới hồ sơ bên ngoài cho mục liên hệ.
- Kiểm tra URL ngoài trước khi đưa vào dữ liệu dự án; ưu tiên HTTPS.

## 6. Git và dependency

- Kiểm tra branch và `git status` trước khi sửa; giữ nguyên thay đổi không liên quan của người dùng.
- Không commit hoặc push nếu người dùng chưa yêu cầu.
- Không force-push lên nhánh chính.
- Không tự ý thêm dependency; nếu một thư viện mới thực sự cần thiết, giải thích lý do và chờ yêu cầu trước khi cài.

## 7. Kiểm thử và xác minh

- Không tạo hoặc chạy test trừ khi người dùng yêu cầu.
- Trước khi dùng một npm script, kiểm tra `package.json`; không giả định repo có lint hoặc test script.
- Khi người dùng yêu cầu xác minh build hoặc thay đổi cấu hình deploy, chạy `npm run build` nếu script này tồn tại và báo lại kết quả.
- Nếu có lỗi, sửa nguyên nhân trong source thay vì chỉnh tay tệp sinh ra trong `dist/`.

## 8. Hướng dẫn cho AI agent

- Đọc `ProjectStructure.md` trước khi thay đổi cấu trúc thư mục hoặc quy trình deploy.
- Trước khi cài thư viện hoặc thêm framework, xác định vì sao giải pháp hiện có chưa đủ.
- Giữ nội dung và code đơn giản, phù hợp portfolio một trang tĩnh.
- Khi thay đổi cách deploy, cập nhật đồng bộ `Architecture.md`, `ProjectStructure.md` và cấu hình Vite/Actions liên quan.
