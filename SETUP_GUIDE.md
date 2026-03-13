// SETUP_GUIDE.md

# Hướng Dẫn Setup & Khởi Chạy Hệ Thống

## Bước 1: Chuẩn Bị MongoDB

### Cách 1: MongoDB Local (Windows)

1. Tải MongoDB Community Edition từ: https://www.mongodb.com/try/download/community
2. Cài đặt theo hướng dẫn
3. MongoDB sẽ chạy như một service trên port 27017
4. Kiểm tra:
   ```bash
   mongo --version
   ```

### Cách 2: MongoDB Atlas Cloud (Khuyên dùng)

1. Truy cập https://www.mongodb.com/cloud/atlas
2. Đăng ký tài khoản
3. Tạo một cluster (Free tier)
4. Lấy connection string
5. Update trong `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/crud_db
   ```

## Bước 2: Setup Backend

```bash
# Di vào thư mục backend
cd backend

# Cài đặt dependencies
npm install

# Khởi chạy server (sẽ tự tạo database nếu không tồn tại)
npm start
```

Nếu thành công, bạn sẽ thấy:
```
MongoDB connected
Server running on port 5000
```

## Bước 3: Tạo Tài Khoản Demo (Optional)

Mở MongoDB Compass hoặc terminal mongo:

```javascript
use crud_db

// Tạo user demo
db.users.insertOne({
  uname: "admin",
  pass: "$2a$10$...", // hash của "123456" (tự động hash khi save)
  status: true,
  created_at: new Date()
})
```

**HOẶC** gọi API qua Postman/curl:

```bash
# Create demo user
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"uname":"admin","pass":"123456"}'
```

Nếu lần đầu, tạo user thông qua API (sau khi frontend chạy):

```bash
# POST http://localhost:5000/api/admin/users
# Headers: Authorization: Bearer <token>
# Body:
{
  "uname": "admin",
  "pass": "123456"
}
```

## Bước 4: Setup Frontend

Mở terminal mới:

```bash
# Di vào thư mục frontend
cd frontend

# Cài đặt dependencies
npm install

# Khởi chạy React app
npm start
```

Ứng dụng sẽ tự mở ở http://localhost:3000

## Bước 5: Kiểm Tra Hoạt Động

1. **Homepage:** http://localhost:3000
   - Xem các tính năng

2. **Public Views (không cần login):**
   - http://localhost:3000/users - Xem danh sách users
   - http://localhost:3000/categories - Xem danh sách categories

3. **Login:**
   - http://localhost:3000/login
   - Nhập: admin / 123456

4. **Admin Views (sau login):**
   - http://localhost:3000/admin/users - Quản lý users
   - http://localhost:3000/admin/categories - Quản lý categories

## Cấu Trúc Database

### Collection: users
```javascript
{
  _id: ObjectId,
  uname: "admin",           // unique
  pass: "$2a$10$...",      // hashed password
  status: true,             // active/inactive
  created_at: ISODate()
}
```

### Collection: categories
```javascript
{
  _id: ObjectId,
  name: "Electronics",      // unique
  slug: "electronics",      // auto-generated
  status: true,             // active/inactive
  created_by: ObjectId,     // ref to users._id
  created_at: ISODate()
}
```

## Lỗi Thường Gặp & Giải Pháp

| Lỗi | Giải Pháp |
|-----|----------|
| `MongoDB connection refused` | Kiểm tra MongoDB đang chạy hoặc cập nhật MONGODB_URI |
| `Port 5000 already in use` | Đổi PORT trong backend/.env |
| `CORS error` | Đảm bảo backend đang chạy trên http://localhost:5000 |
| `Token expired` | Đăng nhập lại |
| `Cannot find module` | Chạy `npm install` trong backend/frontend |

## Test APIs với Postman

### 1. Đăng Nhập
```
POST: http://localhost:5000/api/login
Body (JSON):
{
  "uname": "admin",
  "pass": "123456"
}

Response:
{
  "message": "Đăng nhập thành công",
  "token": "eyJhbGc...",
  "user": { "_id": "...", "uname": "admin", "status": true }
}
```

### 2. Tạo User (Authenticated)
```
POST: http://localhost:5000/api/admin/users
Headers: Authorization: Bearer <token từ login>
Body (JSON):
{
  "uname": "user1",
  "pass": "password123"
}
```

### 3. Tạo Category (Authenticated)
```
POST: http://localhost:5000/api/admin/categories
Headers: Authorization: Bearer <token từ login>
Body (JSON):
{
  "name": "Computer"
}
```

## Thông Tin Thêm

- **Backend Port:** 5000 (có thể thay đổi ở backend/.env)
- **Frontend Port:** 3000 (React dev server)
- **Database:** MongoDB (local hoặc cloud)
- **Authentication:** JWT Token (24 giờ)
- **Hashing:** bcryptjs

## Lệnh Hữu Ích

```bash
# Xóa node_modules và cài lại
npm install

# Chạy backend ở dev mode (auto reload)
npm run dev

# Kiểm tra process đang dùng port
lsof -i :5000          # macOS/Linux
netstat -ano | findstr 5000  # Windows

# Kill process
kill -9 <PID>          # macOS/Linux
taskkill /PID <PID>    # Windows
```

## Tài Liệu Tham Khảo

- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [React Docs](https://react.dev/)
- [JWT](https://jwt.io/)
- [bcryptjs](https://www.npmjs.com/package/bcryptjs)

---

**Hệ thống đã sẵn sàng để phát triển!** 🚀
