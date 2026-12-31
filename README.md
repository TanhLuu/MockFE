# Laboratory Management – Web

Giao diện web cho hệ thống quản lý phòng xét nghiệm: tài khoản, phân quyền, hồ sơ bệnh nhân, đơn xét nghiệm và ngưỡng cảnh báo kết quả. Dự án nhóm trong chương trình OJT.

Thiết kế: [Figma](https://www.figma.com/design/k5qRSNPfNXAwPvxxv9edhV/Labotory-Management)

## Chức năng

- Đăng nhập, quên/đặt lại mật khẩu, đổi mật khẩu, tự làm mới phiên
- Quản lý người dùng, vai trò và quyền
- Hồ sơ bệnh nhân
- Đơn xét nghiệm: tạo, sửa, bình luận, xác nhận kết quả, xuất Excel, in PDF
- Cấu hình ngưỡng (flagging) cho kết quả xét nghiệm

Trang Dashboard đang hiển thị **số liệu mẫu** trong `src/features/dashboard/api/dashboardApi.ts`, vì backend chưa có API thống kê.

## Công nghệ

React 19, TypeScript, Vite, Chakra UI, Tailwind CSS, Axios, Vitest và Testing Library.

## Chạy dự án

Cần Node.js 22 và API gateway của hệ thống (repo này không gồm backend).

```bash
npm ci
cp .env.example .env.local   # sửa VITE_API_URL nếu cần
npm run dev
```

## Kiểm tra

```bash
npm run lint
npm test -- --run
npm run build
```

## Cấu trúc

```
src/
├── api/          # Axios client, làm mới token
├── components/   # Thành phần dùng chung
├── features/     # auth, dashboard, flagging, patient, role, user
├── layouts/      # Khung trang, sidebar
├── routes/       # Khai báo route
├── tests/        # Unit test
└── utils/
```

## Bảo mật

- Route phía web chỉ chặn người chưa đăng nhập; quyền thật sự do API kiểm tra.
- Token đang lưu trong `localStorage` nên cần tránh XSS. Hướng cải tiến: chuyển refresh token sang cookie `HttpOnly` do backend đặt.
