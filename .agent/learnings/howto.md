---

### Khởi tạo Project Vite trong Thư mục Không trống
- **Ngày**: 2026-05-29
- **Task**: Xây dựng Cleaning Schedule web app bằng Vite + ReactJS
- **Chi tiết**:
  Khi khởi tạo dự án mới bằng `create-vite` tại thư mục làm việc đã có sẵn thư mục ẩn hoặc cấu hình của IDE (như `.git`, `.agent`), việc sử dụng cờ `--overwrite` có thể xóa sạch mọi file hiện có.
  **Quy trình thực hiện**:
  1. Khởi tạo project trong một thư mục tạm thời: `npx create-vite@latest tmp-project --template react --no-interactive`.
  2. Di chuyển toàn bộ các file (kể cả file ẩn `.gitignore`) từ `tmp-project` về thư mục gốc.
  3. Xóa thư mục tạm thời `tmp-project`.
- **Files liên quan**: `README.md`, `package.json`
