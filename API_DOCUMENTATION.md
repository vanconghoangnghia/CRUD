# API Documentation

## Base URL

- **Development:** `http://localhost:5000/api`
- **Admin:** `http://localhost:5000/api/admin`

## Authentication

Sử dụng JWT Token trong header:
```
Authorization: Bearer <token>
```

## Error Responses

Tất cả lỗi trả về format:
```json
{
  "message": "Mô tả lỗi"
}
```

---

## PUBLIC API ROUTES (`/api`)

### 1. Authentication

#### Login
```http
POST /login
Content-Type: application/json

{
  "uname": "admin",
  "pass": "123456"
}

Response: 200 OK
{
  "message": "Đăng nhập thành công",
  "token": "eyJhbGc...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "uname": "admin",
    "status": true
  }
}
```

---

### 2. Users (Public - Active Only)

#### Get All Active Users
```http
GET /users

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "uname": "admin",
    "status": true,
    "created_at": "2026-03-13T10:30:00.000Z"
  },
  ...
]
```

#### Get User by ID
```http
GET /users/:id

Response: 200 OK
{
  "_id": "507f1f77bcf86cd799439011",
  "uname": "admin",
  "status": true,
  "created_at": "2026-03-13T10:30:00.000Z"
}

Response: 404 Not Found
{
  "message": "Người dùng không tồn tại"
}
```

---

### 3. Categories (Public - Active Only)

#### Get All Active Categories
```http
GET /categories

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Electronics",
    "slug": "electronics",
    "status": true,
    "created_by": {
      "_id": "507f1f77bcf86cd799439011",
      "uname": "admin"
    },
    "created_at": "2026-03-13T10:30:00.000Z"
  },
  ...
]
```

#### Get Category by ID
```http
GET /categories/:id

Response: 200 OK
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "Electronics",
  "slug": "electronics",
  "status": true,
  "created_by": {
    "_id": "507f1f77bcf86cd799439011",
    "uname": "admin"
  },
  "created_at": "2026-03-13T10:30:00.000Z"
}

Response: 404 Not Found
{
  "message": "Danh mục không tồn tại"
}
```

---

## PROTECTED API ROUTES (`/api/admin`)

**Yêu cầu:** Header `Authorization: Bearer <token>`

---

### 4. Users Management (Admin)

#### Create New User
```http
POST /users
Authorization: Bearer <token>
Content-Type: application/json

{
  "uname": "user1",
  "pass": "password123"
}

Response: 201 Created
{
  "message": "Tạo user thành công",
  "user": {
    "_id": "507f1f77bcf86cd799439013",
    "uname": "user1",
    "status": true,
    "created_at": "2026-03-13T10:30:00.000Z"
  }
}

Response: 400 Bad Request
{
  "message": "Tên đăng nhập đã tồn tại"
}
```

#### Get All Users (Including Inactive)
```http
GET /users
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "uname": "admin",
    "status": true,
    "created_at": "2026-03-13T10:30:00.000Z"
  },
  {
    "_id": "507f1f77bcf86cd799439013",
    "uname": "user1",
    "status": false,
    "created_at": "2026-03-13T10:35:00.000Z"
  },
  ...
]
```

#### Update User
```http
PUT /users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "uname": "user1_updated",
  "pass": "newpassword123",
  "status": true
}

Response: 200 OK
{
  "message": "Cập nhật user thành công",
  "user": {
    "_id": "507f1f77bcf86cd799439013",
    "uname": "user1_updated",
    "status": true,
    "created_at": "2026-03-13T10:30:00.000Z"
  }
}
```

#### Toggle User Status (Soft Delete)
```http
PATCH /users/:id/toggle-status
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Cập nhật trạng thái thành công",
  "user": {
    "_id": "507f1f77bcf86cd799439013",
    "uname": "user1",
    "status": false,
    "created_at": "2026-03-13T10:30:00.000Z"
  }
}
```

---

### 5. Categories Management (Admin)

#### Create New Category
```http
POST /categories
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Electronics"
}

Response: 201 Created
{
  "message": "Tạo danh mục thành công",
  "category": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Electronics",
    "slug": "electronics",
    "status": true,
    "created_by": "507f1f77bcf86cd799439011",
    "created_at": "2026-03-13T10:30:00.000Z"
  }
}

Response: 400 Bad Request
{
  "message": "Danh mục đã tồn tại"
}
```

#### Get All Categories (Including Inactive)
```http
GET /categories
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Electronics",
    "slug": "electronics",
    "status": true,
    "created_by": "507f1f77bcf86cd799439011",
    "created_at": "2026-03-13T10:30:00.000Z"
  },
  ...
]
```

#### Update Category
```http
PUT /categories/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Computer & Electronics",
  "status": true
}

Response: 200 OK
{
  "message": "Cập nhật danh mục thành công",
  "category": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Computer & Electronics",
    "slug": "computer-electronics",
    "status": true,
    "created_by": "507f1f77bcf86cd799439011",
    "created_at": "2026-03-13T10:30:00.000Z"
  }
}
```

#### Toggle Category Status (Soft Delete)
```http
PATCH /categories/:id/toggle-status
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Cập nhật trạng thái thành công",
  "category": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Electronics",
    "slug": "electronics",
    "status": false,
    "created_by": "507f1f77bcf86cd799439011",
    "created_at": "2026-03-13T10:30:00.000Z"
  }
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Thành công |
| 201 | Created - Tạo mới thành công |
| 400 | Bad Request - Lỗi validation/dữ liệu |
| 401 | Unauthorized - Cần token hoặc token không hợp lệ |
| 404 | Not Found - Không tìm thấy resource |
| 500 | Internal Server Error - Lỗi server |

---

## Rate Limiting

Hiện tại không có giới hạn rate limiting. 
(Nên thêm trong production)

---

## CORS

Frontend được phép từ:
- `http://localhost:3000` (development)

(Cập nhật trong production)

---

## Validation Rules

### Users
- **uname:** 
  - Bắt buộc
  - Unique
  - Min 3 ký tự
- **pass:**
  - Bắt buộc
  - Min 6 ký tự
  - Tự động hash trước save

### Categories
- **name:**
  - Bắt buộc
  - Unique
  - Slug tự động generate
- **status:**
  - Default: true (active)
- **created_by:**
  - Tự động set từ token
  - Reference đến User._id

---

## Examples

### Postman Collection

Bạn có thể import collection JSON này vào Postman:

```json
{
  "info": {
    "name": "CRUD API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Login",
      "request": {
        "method": "POST",
        "url": "{{base_url}}/login",
        "body": {
          "mode": "raw",
          "raw": "{\"uname\": \"admin\", \"pass\": \"123456\"}"
        }
      }
    }
  ]
}
```

### cURL Examples

#### Login
```bash
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"uname":"admin","pass":"123456"}'
```

#### Create Category (with token)
```bash
curl -X POST http://localhost:5000/api/admin/categories \
  -H "Authorization: Bearer eyJhbGc..." \
  -H "Content-Type: application/json" \
  -d '{"name":"Books"}'
```

---

## Troubleshooting

**401 Unauthorized**
- Token không được gửi hoặc không hợp lệ
- Gửi lại request với header: `Authorization: Bearer <token>`

**400 Bad Request**
- Kiểm tra dữ liệu gửi lên có hợp lệ không
- Xem lỗi message trả về

**500 Internal Server Error**
- Kiểm tra server logs
- Đảm bảo MongoDB đang chạy

---

**API Documentation cập nhật:** March 13, 2026
