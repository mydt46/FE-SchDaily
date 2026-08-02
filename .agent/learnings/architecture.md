---

### Thiết kế State cho Hệ thống Checklist và đồng bộ LocalStorage
- **Ngày**: 2026-05-29
- **Task**: Xây dựng Cleaning Schedule web app bằng Vite + ReactJS
- **Chi tiết**:
  Lưu trữ dữ liệu danh sách công việc dọn dẹp tập trung tại `DashboardPage.jsx` và đồng bộ tự động với `localStorage` qua `useEffect`. Nhờ đó, trạng thái hoàn thành công việc được lưu lại sau khi tải lại trang mà không cần gọi API lưu trữ liên tục. Việc phân chia và nhóm công việc theo tần suất được tính toán trực tiếp trong render loop giúp tối ưu hiệu năng và giữ dữ liệu đồng nhất.
- **Files liên quan**: `src/pages/DashboardPage.jsx`, `src/components/ScheduleCard.jsx`
