# Cấu Trúc Dự Án - CRUD Management System

## Tổng Quan Cấu Trúc

```
Bai1/
├── backend/
│   ├── models/
│   │   ├── User.js                 # Schema người dùng
│   │   └── Category.js             # Schema danh mục
│   ├── controllers/
│   │   ├── userController.js       # Business logic Users
│   │   └── categoryController.js   # Business logic Categories
│   ├── routes/
│   │   ├── public.js               # Routes công khai
│   │   └── protected.js            # Routes bảo vệ (cần auth)
│   ├── middleware/
│   │   └── auth.js                 # JWT authentication
│   ├── server.js                   # Entry point
│   ├── .env                        # Environment variables
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── public/
│   │   └── index.html              # HTML chính
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Navigation bar
│   │   │   ├── Navbar.css
│   │   │   ├── Modal.jsx           # Reusable modal
│   │   │   ├── Modal.css
│   │   │   └── ProtectedRoute.jsx  # Route bảo vệ
│   │   ├── pages/
│   │   │   ├── Home.jsx            # Trang chủ
│   │   │   ├── Home.css
│   │   │   ├── Login.jsx           # Đăng nhập
│   │   │   ├── Login.css
│   │   │   ├── UserList.jsx        # Danh sách users (public)
│   │   │   ├── CategoryList.jsx    # Danh sách categories (public)
│   │   │   ├── AdminUserList.jsx   # Quản lý users (admin)
│   │   │   ├── AdminCategoryList.jsx # Quản lý categories (admin)
│   │   │   └── UserList.css        # Chung cho tất cả tables
│   │   ├── services/
│   │   │   └── api.js              # API service & axios config
│   │   ├── utils/
│   │   │   └── toast.js            # Toast notification utility
│   │   ├── App.jsx                 # App component chính
│   │   ├── App.css
│   │   ├── index.js                # Entry point React
│   │   └── index.css
│   ├── .env
│   ├── package.json
│   └── .gitignore
│
├── README.md                        # Hướng dẫn chính
├── SETUP_GUIDE.md                  # Hướng dẫn setup chi tiết
├── API_DOCUMENTATION.md            # Tài liệu API
├── PROJECT_STRUCTURE.md            # File này
└── .gitignore
```

---

## Chi Tiết Từng Component

### Backend

#### 1. Models (`backend/models/`)

**User.js**
- Schema: `uname`, `pass` (hashed), `status`, `created_at`
- Methods:
  - `comparePassword(pass)` - So sánh mật khẩu
  - `toJSON()` - Ẩn password khi convert to JSON
- Middleware pre-save: Tự động hash password

**Category.js**
- Schema: `name`, `slug`, `status`, `created_by`, `created_at`
- Middleware pre-save: Tự động sinh slug từ name
- Reference: `created_by` → User._id

#### 2. Controllers (`backend/controllers/`)

**userController.js**
- `login` - Xác thực người dùng
- `getActiveUsers` - Lấy danh sách users hoạt động (public)
- `getUserById` - Lấy chi tiết user (public)
- `createUser` - Tạo user mới (admin)
- `getAllUsers` - Lấy tất cả users (admin)
- `updateUser` - Cập nhật user (admin)
- `toggleUserStatus` - Thay đổi trạng thái (admin)

**categoryController.js**
- `getActiveCategories` - Lấy danh sách categories hoạt động (public)
- `getCategoryById` - Lấy chi tiết category (public)
- `createCategory` - Tạo category mới (admin)
- `getAllCategories` - Lấy tất cả categories (admin)
- `updateCategory` - Cập nhật category (admin)
- `toggleCategoryStatus` - Thay đổi trạng thái (admin)

#### 3. Routes (`backend/routes/`)

**public.js**
```
POST   /login                  → userController.login
GET    /users                  → userController.getActiveUsers
GET    /users/:id              → userController.getUserById
GET    /categories             → categoryController.getActiveCategories
GET    /categories/:id         → categoryController.getCategoryById
```

**protected.js** (Yêu cầu JWT token)
```
POST   /users                  → userController.createUser
GET    /users                  → userController.getAllUsers
PUT    /users/:id              → userController.updateUser
PATCH  /users/:id/toggle-status → userController.toggleUserStatus

POST   /categories             → categoryController.createCategory
GET    /categories             → categoryController.getAllCategories
PUT    /categories/:id         → categoryController.updateCategory
PATCH  /categories/:id/toggle-status → categoryController.toggleCategoryStatus
```

#### 4. Middleware (`backend/middleware/`)

**auth.js**
- Kiểm tra JWT token từ header
- Lấy userId từ token
- Set vào req.userId và req.username
- Trả lỗi 401 nếu token không hợp lệ

#### 5. Server (`backend/server.js`)

- Kết nối MongoDB
- Setup Express app
- CORS configuration
- Mount routes
- Error handling

### Frontend

#### 1. Components (`frontend/src/components/`)

**Navbar.jsx**
- Hiển thị navigation menu
- Logout button (khi authenticated)
- Links đến các pages

**Modal.jsx**
- Reusable modal component
- Props: `isOpen`, `onClose`, `title`, `children`
- Overlay click để close

**ProtectedRoute.jsx**
- HOC để bảo vệ routes
- Check token trước khi render
- Redirect về /login nếu không có token

#### 2. Pages (`frontend/src/pages/`)

**Home.jsx**
- Landing page
- Tổng quan tính năng
- Links đến public pages

**Login.jsx**
- Form đăng nhập
- Validate input
- Call API login
- Lưu token + user info
- Redirect đến /admin/users

**UserList.jsx** (Public)
- Danh sách users hoạt động
- Dùng Modal để xem chi tiết
- Không hiển thị trạng thái
- Không hiển thị mật khẩu

**CategoryList.jsx** (Public)
- Danh sách categories hoạt động
- Dùng Modal để xem chi tiết
- Không hiển thị trạng thái

**AdminUserList.jsx** (Protected)
- Danh sách tất cả users (kể cả inactive)
- Hiển thị trạng thái
- CRUD operations:
  - Xem chi tiết (Modal)
  - Tạo mới (Form Modal)
  - Sửa (Form Modal)
  - Ẩn/Hiện (Toggle status)

**AdminCategoryList.jsx** (Protected)
- Danh sách tất cả categories (kể cả inactive)
- Hiển thị trạng thái
- CRUD operations:
  - Xem chi tiết (Modal)
  - Tạo mới (Form Modal)
  - Sửa (Form Modal)
  - Ẩn/Hiện (Toggle status)

#### 3. Services (`frontend/src/services/`)

**api.js**
- Axios instance configuration
- Request interceptor (thêm token)
- API methods:
  - `authService` - login, logout, getToken, getUser
  - `publicUserService` - getActiveUsers, getUserById
  - `publicCategoryService` - getActiveCategories, getCategoryById
  - `adminUserService` - CRUD operations
  - `adminCategoryService` - CRUD operations

#### 4. Utils (`frontend/src/utils/`)

**toast.js**
- Toast notification wrapper
- Methods: `success`, `error`, `info`

#### 5. App Component (`frontend/src/App.jsx`)

- Router setup (BrowserRouter)
- Routes definition:
  - Public: `/`, `/login`, `/users`, `/categories`
  - Protected: `/admin/users`, `/admin/categories`
- State management (authentication)
- Navbar rendering
- Toast container

---

## Data Flow

### Public User Flow

1. User vào `/users`
2. Component gọi `publicUserService.getActiveUsers()`
3. API call: `GET /api/users`
4. Backend return danh sách users (status=true)
5. Render table + button "Xem"
6. Click "Xem" → Modal hiển thị chi tiết

### Authentication Flow

1. User nhập uname/pass → form submit
2. Frontend call `authService.login(uname, pass)`
3. API call: `POST /api/login`
4. Backend verify password → tạo JWT token
5. Frontend nhận token + user info
6. Store token + user vào localStorage
7. Update state (isAuthenticated = true)
8. Redirect đến `/admin/users`

### Admin CRUD Flow

1. Click "Thêm" → Form Modal mở
2. Nhập dữ liệu → Submit
3. Frontend call API (create/update)
4. API gửi token trong header
5. Backend middleware check token
6. Nếu OK → execute controller
7. Return success/error → Toast notification
8. Reload danh sách

---

## Authentication & Security

### JWT Token
- Generate khi login thành công
- Expires: 24 hours
- Store: localStorge (frontend)
- Send: Authorization header (protected routes)

### Password Security
- Hash: bcryptjs (10 salt rounds)
- Never return password trong API response
- toJSON() method ẩn password

### Protected Routes
- Frontend: ProtectedRoute component check token
- Backend: auth middleware check JWT
- Double protection

---

## Database Schema

### users collection
```javascript
{
  _id: ObjectId,
  uname: String,           // unique, required
  pass: String,            // hashed
  status: Boolean,         // default: true
  created_at: Date
}
```

### categories collection
```javascript
{
  _id: ObjectId,
  name: String,            // unique, required
  slug: String,            // unique, auto-generated
  status: Boolean,         // default: true
  created_by: ObjectId,    // ref to users._id
  created_at: Date
}
```

---

## Styling Strategy

- CSS Modules: Mỗi component có CSS riêng
- Global styles: `App.css`
- Responsive: Media queries cho mobile
- Color scheme:
  - Primary: #667eea
  - Success: #4CAF50
  - Error: #f44336
  - Dark: #333

---

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/crud_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Error Handling

### Backend
- Try-catch trong controllers
- Consistent error responses
- Status codes: 400, 401, 404, 500

### Frontend
- Axios interceptors (if needed)
- Try-catch khi call API
- Toast notification cho errors
- User-friendly messages

---

## Mở Rộng

### Có thể thêm:
1. Search & Filter
2. Pagination
3. Sorting
4. User roles/permissions
5. Audit log
6. File upload
7. Two-factor authentication
8. Email verification
9. Password reset
10. User profile page

### Files cần modify:
- Thêm pagination: models, controllers, frontend pages
- Search: add query parameters, backend filtering
- Roles: add role field in User schema, update controllers

---

**Document cập nhật:** March 13, 2026
**Tổng files:** 29 files
**Framework:** MERN Stack
**Database:** MongoDB
