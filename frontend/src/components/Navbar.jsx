import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import './Navbar.css';

const Navbar = ({ isAuthenticated, onLogout }) => {
  const navigate = useNavigate();
  const currentUser = authService.getUser();

  const handleLogout = () => {
    authService.logout();
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          CRUD APP
        </Link>
        <ul className="navbar-menu">
          <li><Link to="/">Trang Chủ</Link></li>
          {isAuthenticated ? (
            <>
              <li><Link to="/admin/users">Quản Lý Users</Link></li>
              <li><Link to="/admin/categories">Quản Lý Categories</Link></li>
              <li><Link to="/admin/trash">🗑️ Thùng Rác</Link></li>
              <li style={{ color: '#fff', fontWeight: 'bold', padding: '0.5rem 1rem' }}>
                Xin Chào, <span style={{ color: '#fbbf24' }}>{currentUser?.uname || 'User'}</span>
              </li>
              <li><button onClick={handleLogout} className="btn-logout">Đăng Xuất</button></li>
            </>
          ) : (
            <li><Link to="/login">Đăng Nhập</Link></li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
