import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>HỆ THỐNG QUẢN LÝ</h1>

        <div className="home-links">
          <Link to="/users" className="btn-primary">
            DANH SÁCH USERS
          </Link>
          <Link to="/categories" className="btn-primary">
            DANH SÁCH PRODUCT 
          </Link>
        </div>

        <div className="home-info">
          <h2>Tính Năng Chính</h2>
          <ul>
            <li>
              <svg viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
              </svg>
              Quản lý người dùng (Users)
            </li>
            <li>
              <svg viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 10h2v7H7zm4-3h2v10h-2zm4 6h2v4h-2z"/>
              </svg>
              Quản lý danh mục (Categories)
            </li>
            <li>
              <svg viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
              </svg>
              Xác thực với JWT Token
            </li>
            <li>
              <svg viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              Giao diện thân thiện, hiện đại
            </li>
            <li>
              <svg viewBox="0 0 24 24">
                <path d="M20 8h-2.81c-.51 0-.99-.25-1.28-.68L12 2 8.09 7.32C7.8 7.75 7.31 8 6.81 8H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H4v-8h2.81l3.91-5.32L16 12h4v8z"/>
              </svg>
              Thông báo Toast mượt mà
            </li>
            <li>
              <svg viewBox="0 0 24 24">
                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
              </svg>
              Hỗ trợ Soft Delete (xóa mềm)
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;