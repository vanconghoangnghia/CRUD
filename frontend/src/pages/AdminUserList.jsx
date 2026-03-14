import React, { useState, useEffect } from 'react';
import { adminUserService } from '../services/api';
import { showToast } from '../utils/toast';
import Modal from '../components/Modal';
import './UserList.css';  // giữ nguyên import như cũ

const AdminUserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isDeleteConfirmModalOpen, setIsDeleteConfirmModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userForConfirm, setUserForConfirm] = useState(null);
  const [userForDelete, setUserForDelete] = useState(null);
  const [formData, setFormData] = useState({ uname: '', pass: '' });
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await adminUserService.getAllUsers();
      setUsers(response.data || []);
    } catch (error) {
      showToast.error('Lỗi khi tải danh sách users');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetail = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleOpenCreateForm = () => {
    setFormData({ uname: '', pass: '' });
    setIsEditMode(false);
    setIsFormModalOpen(true);
  };

  const handleOpenEditForm = (user) => {
    setFormData({ uname: user.uname });
    setSelectedUser(user);
    setIsEditMode(true);
    setIsFormModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.uname.trim()) {
      showToast.error('Vui lòng nhập tên đăng nhập');
      return;
    }

    if (!isEditMode && !formData.pass.trim()) {
      showToast.error('Vui lòng nhập mật khẩu');
      return;
    }

    try {
      if (isEditMode) {
        await adminUserService.updateUser(selectedUser._id, formData);
        showToast.success('Cập nhật người dùng thành công!');
      } else {
        await adminUserService.createUser(formData);
        showToast.success('Tạo người dùng mới thành công!');
      }
      setIsFormModalOpen(false);
      await loadUsers();
    } catch (error) {
      showToast.error(error.response?.data?.message || 'Lỗi khi lưu người dùng');
    }
  };

  const handleToggleStatus = (user) => {
    setUserForConfirm(user);
    setIsConfirmModalOpen(true);
  };

  const handleConfirmToggle = async () => {
    if (!userForConfirm) return;
    try {
      await adminUserService.toggleUserStatus(userForConfirm._id);
      showToast.success('Cập nhật trạng thái thành công!');
      setIsConfirmModalOpen(false);
      await loadUsers();
    } catch (error) {
      showToast.error('Lỗi khi cập nhật trạng thái');
    }
  };

  const handleDelete = (user) => {
    setUserForDelete(user);
    setIsDeleteConfirmModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!userForDelete) return;
    try {
      await adminUserService.deleteUser(userForDelete._id);
      showToast.success('Xóa người dùng thành công!');
      setIsDeleteConfirmModalOpen(false);
      await loadUsers();
    } catch (error) {
      showToast.error('Lỗi khi xóa người dùng');
    }
  };

  if (loading) {
    return <div className="loader" style={{ color: '#00f0ff', textShadow: '0 0 10px #00f0ff' }}>
      ĐANG TẢI DANH SÁCH NGƯỜI DÙNG...
    </div>;
  }

  return (
    <div className="list-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{
          background: 'linear-gradient(90deg, #00f0ff, #ff00ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '2.8rem',
          textShadow: '0 0 20px rgba(0,240,255,0.6)'
        }}>
          QUẢN LÝ NGƯỜI DÙNG
        </h1>
        <button 
          className="btn-add" 
          onClick={handleOpenCreateForm}
          style={{
            background: 'linear-gradient(90deg, #00f0ff, #7df3ff)',
            color: '#000',
            boxShadow: '0 0 15px rgba(0,240,255,0.6)'
          }}
        >
          + THÊM NGƯỜI DÙNG MỚI
        </button>
      </div>

      {users.length === 0 ? (
        <p className="no-data" style={{
          background: 'rgba(20,25,45,0.5)',
          border: '1px solid rgba(0,240,255,0.3)',
          boxShadow: '0 0 15px rgba(0,240,255,0.3)'
        }}>
          Hiện tại chưa có người dùng nào trong hệ thống
        </p>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Tên Đăng Nhập</th>
                <th>Trạng Thái</th>
                <th>Ngày Tạo</th>
                <th>Hành Động</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr 
                  key={user._id} 
                  onClick={() => handleViewDetail(user)}
                  style={{ cursor: 'pointer' }}
                >
                  <td>{user.uname}</td>
                  <td>
                    <span style={{ 
                      padding: '6px 14px', 
                      borderRadius: '10px', 
                      background: user.status ? 'rgba(0,240,255,0.15)' : 'rgba(255,45,149,0.15)',
                      color: user.status ? '#00f0ff' : '#ff2d95',
                      fontWeight: 'bold',
                      boxShadow: user.status ? '0 0 12px rgba(0,240,255,0.5)' : '0 0 12px rgba(255,45,149,0.5)'
                    }}>
                      {user.status ? 'HOẠT ĐỘNG' : 'ẨN'}
                    </span>
                  </td>
                  <td>{new Date(user.created_at).toLocaleDateString('vi-VN')}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <button 
                      className="btn-view" 
                      onClick={() => handleViewDetail(user)}
                      style={{
                        background: 'linear-gradient(90deg, #00f0ff, #7df3ff)',
                        color: '#000',
                        boxShadow: '0 0 15px rgba(0,240,255,0.6)'
                      }}
                    >
                      XEM
                    </button>
                    <button 
                      className="btn-edit" 
                      onClick={() => handleOpenEditForm(user)}
                      style={{
                        background: 'linear-gradient(90deg, #ffdd00, #ffaa00)',
                        color: '#000',
                        boxShadow: '0 0 15px rgba(255,221,0,0.6)'
                      }}
                    >
                      SỬA
                    </button>
                    <button 
                      className="btn-toggle" 
                      onClick={() => handleToggleStatus(user)}
                      style={{
                        background: user.status 
                          ? 'linear-gradient(90deg, #ff2d55, #ff0055)' 
                          : 'linear-gradient(90deg, #39ff14, #00ff7f)',
                        color: '#000',
                        boxShadow: user.status 
                          ? '0 0 15px rgba(255,45,85,0.6)' 
                          : '0 0 15px rgba(57,255,20,0.6)'
                      }}
                    >
                      {user.status ? 'ẨN' : 'HIỆN'}
                    </button>
                    <button 
                      className="btn-delete" 
                      onClick={() => handleDelete(user)}
                      style={{
                        background: 'linear-gradient(90deg, #ff2d55, #dc2626)',
                        color: '#fff',
                        boxShadow: '0 0 15px rgba(220,38,38,0.6)'
                      }}
                    >
                      XÓA
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="CHI TIẾT NGƯỜI DÙNG"
      >
        {selectedUser && (
          <div className="user-detail" style={{ color: '#e0f2ff' }}>
            <p><strong style={{ color: '#00f0ff' }}>Tên Đăng Nhập:</strong> {selectedUser.uname}</p>
            <p><strong style={{ color: '#00f0ff' }}>Trạng Thái:</strong> 
              <span style={{
                padding: '6px 14px',
                borderRadius: '10px',
                background: selectedUser.status ? 'rgba(0,240,255,0.2)' : 'rgba(255,45,149,0.2)',
                color: selectedUser.status ? '#00f0ff' : '#ff2d95',
                boxShadow: selectedUser.status ? '0 0 10px rgba(0,240,255,0.5)' : '0 0 10px rgba(255,45,149,0.5)'
              }}>
                {selectedUser.status ? 'Hoạt Động' : 'Ẩn'}
              </span>
            </p>
            <p><strong style={{ color: '#00f0ff' }}>Ngày Tạo:</strong> {
              new Date(selectedUser.created_at).toLocaleDateString('vi-VN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })
            }</p>
          </div>
        )}
      </Modal>

      {/* Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={isEditMode ? 'SỬA NGƯỜI DÙNG' : 'THÊM NGƯỜI DÙNG MỚI'}
      >
        <form onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label htmlFor="uname">Tên Đăng Nhập</label>
            <input
              type="text"
              id="uname"
              value={formData.uname}
              onChange={(e) => setFormData({ ...formData, uname: e.target.value })}
              placeholder="Nhập tên đăng nhập..."
            />
          </div>

          {!isEditMode && (
            <div className="form-group">
              <label htmlFor="pass">Mật Khẩu</label>
              <input
                type="password"
                id="pass"
                value={formData.pass}
                onChange={(e) => setFormData({ ...formData, pass: e.target.value })}
                placeholder="Nhập mật khẩu..."
              />
            </div>
          )}

          <div className="form-actions">
            <button 
              type="button" 
              className="btn-cancel"
              onClick={() => setIsFormModalOpen(false)}
            >
              HỦY
            </button>
            <button type="submit" className="btn-submit">
              {isEditMode ? 'CẬP NHẬT' : 'THÊM NGƯỜI DÙNG'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Confirmation Modal cho toggle trạng thái */}
      <Modal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        title="XÁC NHẬN THAY ĐỔI TRẠNG THÁI"
      >
        {userForConfirm && (
          <div className="confirmation-container">
            <p className="confirmation-text">
              Bạn có chắc muốn <strong>{userForConfirm.status ? 'ẨN' : 'HIỂN THỊ'}</strong> người dùng <strong>"{userForConfirm.uname}"</strong> không?
            </p>
            <div className="form-actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => setIsConfirmModalOpen(false)}
              >
                HỦY
              </button>
              <button
                type="button"
                className="btn-submit"
                onClick={handleConfirmToggle}
              >
                {userForConfirm.status ? 'ẨN NGAY' : 'HIỂN NGAY'}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteConfirmModalOpen}
        onClose={() => setIsDeleteConfirmModalOpen(false)}
        title="XÁC NHẬN XÓA NGƯỜI DÙNG"
      >
        {userForDelete && (
          <div className="confirmation-container">
            <p className="confirmation-text">
              Bạn có chắc muốn <strong>XÓA VĨNH VIỄN</strong> người dùng <strong>"{userForDelete.uname}"</strong> không?
            </p>
            <div className="form-actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => setIsDeleteConfirmModalOpen(false)}
              >
                HỦY
              </button>
              <button
                type="button"
                className="btn-submit"
                onClick={handleConfirmDelete}
              >
                XÓA NGAY
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminUserList;