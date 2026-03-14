import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import { showToast } from '../utils/toast';
import './Login.css';

const Login = ({ onLoginSuccess }) => {
  const [uname, setUname] = useState('');
  const [pass, setPass] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!uname || !pass) {
      showToast.error('Vui lòng nhập đầy đủ thông tin');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.login(uname, pass);
      const { token, user } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      showToast.success('Đăng nhập thành công!');
      onLoginSuccess();
      navigate('/admin/users');
    } catch (error) {
      showToast.error(error.response?.data?.message || 'Đăng nhập thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>ĐĂNG NHẬP</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="uname">Tên Đăng Nhập</label>
            <input
              type="text"
              id="uname"
              className="neon-input"
              value={uname}
              onChange={(e) => setUname(e.target.value)}
              placeholder="Nhập username..."
              disabled={loading}
              autoFocus
            />
          </div>

          <div className="form-group password-group">
            <label htmlFor="pass">Mật Khẩu</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="pass"
                className="neon-input"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                placeholder="Nhập mật khẩu..."
                disabled={loading}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn-login"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span> ĐANG XỬ LÝ...
              </>
            ) : (
              'ĐĂNG NHẬP'
            )}
          </button>
        </form>

        <p className="demo-text">
          Nghia - 22687851
        </p>
      </div>
    </div>
  );
};

export default Login;