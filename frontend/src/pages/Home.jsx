import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Chào Mừng Đến Hệ Thống Quản Lý</h1>
        <p>Hệ thống quản lý danh mục sản phẩm và người dùng</p>
        <div className="home-links">
          <Link to="/users" className="btn-primary">
            Xem Danh Sách Users
          </Link>
          <Link to="/categories" className="btn-primary">
            Xem Danh Sách Categories
          </Link>
        </div>

        <div className="home-info">
          <h2>Tính Năng</h2>
          <ul>
            <li>✓ Quản lý người dùng (Users)</li>
            <li>✓ Quản lý danh mục (Categories)</li>
            <li>✓ Xác thực với JWT Token</li>
            <li>✓ Giao diện thân thiện với người dùng</li>
            <li>✓ Thông báo Toast cho các thao tác</li>
            <li>✓ Soft Delete (Xóa mềm)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
