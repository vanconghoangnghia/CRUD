# CRUD Management System - MERN Stack

Hệ thống quản lý danh mục sản phẩm và người dùng sử dụng MERN stack (MongoDB, Express.js, React.js, Node.js)

## Yêu Cầu Hệ Thống

- Node.js (v14 trở lên)
- npm hoặc yarn
- MongoDB (chạy locally hoặc cloud)

## Cấu Trúc Dự Án

```
Bai1/
├── backend/          # Server Express.js
│   ├── models/       # MongoDB Schemas
│   ├── controllers/  # Business logic
│   ├── routes/       # API routes
│   ├── middleware/   # Authentication middleware
│   ├── server.js     # Main server file
│   └── package.json
├── frontend/         # React.js app
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── utils/         # Utility functions
│   │   ├── App.jsx
│   │   └── index.js
│   └── package.json
└── README.md
```

## Cài Đặt

### Backend Setup

1. Di chuyển vào thư mục backend:
```bash
cd backend
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Khởi chạy server:
```bash
npm start
# hoặc để phát triển (auto reload):
npm run dev
```

Server sẽ chạy tại `http://localhost:5000`

### Frontend Setup

1. Di chuyển vào thư mục frontend:
```bash
cd frontend
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Khởi chạy ứng dụng React:
```bash
npm start
```

Ứng dụng sẽ mở tại `http://localhost:3000`

## Cấu Hình Database

### Sử dụng MongoDB Local

Đảm bảo MongoDB đang chạy trên máy của bạn:

```bash
# Windows
mongod

# macOS/Linux
mongod
```

### Hoặc sử dụng MongoDB Atlas Cloud

1. Tạo cluster tại [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Lấy connection string
3. Cập nhật `MONGODB_URI` trong `backend/.env`:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/crud_db
```

## Tính Năng Chính

### Public Features (Không cần đăng nhập)
- ✓ Xem danh sách Users (chỉ active)
- ✓ Xem danh sách Categories (chỉ active)
- ✓ Xem chi tiết Users/Categories bằng Modal

### Authenticated Features (Cần đăng nhập)
- ✓ Đăng nhập với JWT Token
- ✓ Tạo Users/Categories
- ✓ Cập nhật thông tin
- ✓ Ẩn/Hiện (Soft Delete)
- ✓ Xem tất cả records (bao gồm inactive)

## API Endpoints

### Public Routes (`/api`)

**Users:**
- `POST /login` - Đăng nhập
- `GET /users` - Lấy danh sách users hoạt động
- `GET /users/:id` - Lấy chi tiết user

**Categories:**
- `GET /categories` - Lấy danh sách categories hoạt động
- `GET /categories/:id` - Lấy chi tiết category

### Protected Routes (`/api/admin`)

**Users:**
- `POST /users` - Tạo user mới
- `GET /users` - Lấy tất cả users
- `PUT /users/:id` - Cập nhật user
- `PATCH /users/:id/toggle-status` - Thay đổi trạng thái

**Categories:**
- `POST /categories` - Tạo category mới
- `GET /categories` - Lấy tất cả categories
- `PUT /categories/:id` - Cập nhật category
- `PATCH /categories/:id/toggle-status` - Thay đổi trạng thái

## Demo Tài Khoản

```
Username: admin
Password: 123456
```

## Công Nghệ Sử Dụng

### Backend
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken (JWT)** - Authentication
- **CORS** - Cross-origin handling

### Frontend
- **React.js** - UI library
- **React Router v6** - Routing
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **CSS** - Styling

## Bảo Mật

- ✓ Mật khẩu được hash bằng bcryptjs
- ✓ JWT token để xác thực
- ✓ Protected routes cho admin
- ✓ Soft delete (xóa mềm)

## Thông Báo

Hệ thống sử dụng Toast notifications cho các thao tác:
- Đăng nhập/đăng xuất
- Tạo, cập nhật, xóa
- Lỗi validation

## Hướng Phát Triển Tương Lai

- [ ] Phân quyền sâu hơn (Admin, User roles)
- [ ] Pagination cho danh sách
- [ ] Search và filter
- [ ] Upload avatar cho users
- [ ] Xóa cứng (Hard Delete)
- [ ] Audit log
- [ ] Reset password
- [ ] Two-factor authentication

## Troubleshooting

**Lỗi MongoDB connection:**
- Đảm bảo MongoDB đang chạy
- Kiểm tra MONGODB_URI trong .env

**CORS errors:**
- Kiểm tra proxy trong frontend/package.json
- Kiểm tra CORS configuration trong backend/server.js

**Port đã được sử dụng:**
- Backend: Đổi PORT trong backend/.env
- Frontend: `PORT=3001 npm start`

## Liên Hệ & Hỗ Trợ

Nếu có vấn đề, vui lòng kiểm tra lại hướng dẫn cài đặt.

---

**Tài liệu này cập nhật lần cuối:** March 13, 2026
