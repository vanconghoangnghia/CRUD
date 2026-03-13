# Quick Start Guide

## ⚡ Chạy nhanh hệ thống trong 5 phút

### Yêu cầu
- Node.js đã cài đặt (`node --version`)
- MongoDB đang chạy (local hoặc Atlas)
- npm hoặc yarn

---

## 1️⃣ Setup Backend

```bash
# Di vào backend
cd backend

# Cài dependencies (lần đầu)
npm install

# Chạy server
npm start
```

**✅ Thành công khi thấy:**
```
MongoDB connected
Server running on port 5000
```

---

## 2️⃣ Setup Frontend (mở terminal mới)

```bash
# Di vào frontend
cd frontend

# Cài dependencies (lần đầu)
npm install

# Chạy app
npm start
```

**✅ Ứng dụng sẽ tự mở ở:** http://localhost:3000

---

## 3️⃣ Đăng Nhập Demo

Tài khoản demo đã sẵn sàng:
- **Username:** `admin`
- **Password:** `123456`

> ⚠️ **Lần đầu tiên:** Tài khoản này sẽ được tạo khi bạn login lần đầu

---

## 📍 Các URL Chính

| URL | Mô Tả |
|-----|-------|
| http://localhost:3000 | Trang chủ |
| http://localhost:3000/users | Danh sách users (public) |
| http://localhost:3000/categories | Danh sách categories (public) |
| http://localhost:3000/login | Đăng nhập |
| http://localhost:3000/admin/users | Quản lý users (admin) |
| http://localhost:3000/admin/categories | Quản lý categories (admin) |
| http://localhost:5000 | API Server |

---

## 🎯 Chức Năng Cơ Bản

### Public (Không cần login)
✅ Xem danh sách users
✅ Xem danh sách categories
✅ Xem chi tiết (Modal)
✅ Đăng nhập

### Admin (Sau khi login)
✅ Tạo user/category
✅ Sửa thông tin
✅ Ẩn/Hiện (Soft delete)
✅ Xem tất cả (kể cả inactive)
✅ Đăng xuất

---

## 🔧 Troubleshooting

| Lỗi | Giải Pháp |
|-----|----------|
| MongoDB không connect | Chạy `mongod` hoặc cập nhật MONGODB_URI |
| Frontend không load | Kiểm tra backend đang chạy trên 5000 |
| Port 5000/3000 đã dùng | Đổi PORT trong backend/.env hoặc kill process |
| npm command not found | Cài Node.js lại |

---

## 📚 Tài Liệu

- 📖 [README.md](./README.md) - Hướng dẫn chi tiết
- 🛠️ [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Hướng dẫn setup từng bước
- 📡 [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - Tài liệu API endpoints
- 🏗️ [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Cấu trúc dự án

---

## 🚀 Tiếp Theo

Sau khi chạy thành công:

1. **Tạo thêm users:**
   - Login → Admin/Users → Thêm User

2. **Tạo thêm categories:**
   - Login → Admin/Categories → Thêm Category

3. **Test API:**
   - Dùng Postman để test các endpoints
   - Xem chi tiết ở API_DOCUMENTATION.md

4. **Tùy chỉnh:**
   - Thay đổi port, database URI
   - Tùy chỉnh giao diện CSS
   - Thêm chính sách mật khẩu

---

## 💡 Mẹo

```bash
# Chạy cả backend và frontend cùng lúc (Windows)
# Terminal 1:
cd backend && npm start

# Terminal 2:
cd frontend && npm start

# Hoặc dùng cmd khác nhau/IDE
```

---

**Bắt đầu ngay!** 🎉

Có vấn đề? Xem [SETUP_GUIDE.md](./SETUP_GUIDE.md) để hướng dẫn chi tiết hơn.
