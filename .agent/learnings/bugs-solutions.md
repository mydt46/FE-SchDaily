---

### Lỗi Cú pháp Style Inline trong React (CamelCase vs Hyphenated)
- **Ngày**: 2026-05-29
- **Task**: Xây dựng Cleaning Schedule web app bằng Vite + ReactJS
- **Chi tiết**:
  Trình đóng gói Rolldown/Vite báo lỗi biên dịch khi sử dụng thuộc tính CSS có dấu gạch ngang (như `align-items`) trực tiếp trong đối tượng Javascript style inline của React (ví dụ: `style={{ align-items: 'center' }}`).
  **Giải pháp**: Bắt buộc chuyển đổi tất cả các thuộc tính CSS có dấu gạch ngang sang dạng camelCase (như `alignItems`) hoặc đặt trong nháy kép (`"align-items"`) để đảm bảo không lỗi biên dịch.
- **Files liên quan**: `src/pages/RegisterPage.jsx`
