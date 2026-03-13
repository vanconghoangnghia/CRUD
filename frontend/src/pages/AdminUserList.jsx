import React, { useState, useEffect } from 'react';
import { adminUserService } from '../services/api';
import { showToast } from '../utils/toast';
import Modal from '../components/Modal';
import './UserList.css';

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
      setUsers(response.data);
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
    setFormData({ uname: '', pass: '', status: true });
    setIsEditMode(false);
    setIsFormModalOpen(true);
  };

  const handleOpenEditForm = (user) => {
    setFormData({ uname: user.uname, status: user.status });
    setSelectedUser(user);
    setIsEditMode(true);
    setIsFormModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.uname) {
      showToast.error('Vui lòng nhập tên đăng nhập');
      return;
    }

    if (!isEditMode && !formData.pass) {
      showToast.error('Vui lòng nhập mật khẩu');
      return;
    }

    try {
      if (isEditMode) {
        await adminUserService.updateUser(selectedUser._id, formData);
        showToast.success('Cập nhật user thành công');
      } else {
        await adminUserService.createUser(formData);
        showToast.success('Tạo user thành công');
      }
      setIsFormModalOpen(false);
      await loadUsers();
    } catch (error) {
      showToast.error(error.response?.data?.message || 'Lỗi khi lưu user');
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
      showToast.success('Cập nhật trạng thái thành công');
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
      showToast.success('Xóa người dùng thành công');
      setIsDeleteConfirmModalOpen(false);
      await loadUsers();
    } catch (error) {
      showToast.error('Lỗi khi xóa người dùng');
    }
  };

  if (loading) {
    return <div className="loader">Đang tải...</div>;
  }

  return (
    <div className="list-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Quản Lý Người Dùng</h1>
        <button className="btn-add" onClick={handleOpenCreateForm}>
           Thêm User
        </button>
      </div>

      {users.length === 0 ? (
        <p className="no-data">Không có người dùng nào</p>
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
                <tr key={user._id}>
                  <td>{user.uname}</td>
                  <td>
                    <span style={{
                      color: user.status ? 'green' : 'red',
                      fontWeight: 'bold'
                    }}>
                      {user.status ? 'Hoạt Động' : 'Không Hoạt Động'}
                    </span>
                  </td>
                  <td>{new Date(user.created_at).toLocaleDateString('vi-VN')}</td>
                  <td>
                    <button 
                      className="btn-view"
                      onClick={() => handleViewDetail(user)}
                    >
                      Xem
                    </button>
                    <button 
                      className="btn-edit"
                      onClick={() => handleOpenEditForm(user)}
                    >
                      Sửa
                    </button>
                    <button 
                      className="btn-toggle"
                      onClick={() => handleToggleStatus(user)}
                    >
                      {user.status ? 'Ẩn' : 'Hiện'}
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDelete(user)}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Chi Tiết Người Dùng"
      >
        {selectedUser && (
          <div className="user-detail">
            <p><strong>Tên Đăng Nhập:</strong> {selectedUser.uname}</p>
            <p><strong>Trạng Thái:</strong> {selectedUser.status ? 'Hoạt Động' : 'Không Hoạt Động'}</p>
            <p><strong>Ngày Tạo:</strong> {new Date(selectedUser.created_at).toLocaleDateString('vi-VN')}</p>
          </div>
        )}
      </Modal>

      {/* Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={isEditMode ? 'Sửa Người Dùng' : 'Thêm Người Dùng'}
      >
        <form onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label htmlFor="uname">Tên Đăng Nhập</label>
            <input
              type="text"
              id="uname"
              value={formData.uname}
              onChange={(e) => setFormData({ ...formData, uname: e.target.value })}
              placeholder="Nhập tên đăng nhập"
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
                placeholder="Nhập mật khẩu"
              />
            </div>
          )}

          <div className="form-group">
            <label>Trạng Thái Hiển Thị</label>
            <div className="status-toggle">
              <button
                type="button"
                className={`status-btn ${formData.status ? 'active' : ''}`}
                onClick={() => setFormData({ ...formData, status: true })}
              >
                ✓ Hiển Thị
              </button>
              <button
                type="button"
                className={`status-btn ${!formData.status ? 'active' : ''}`}
                onClick={() => setFormData({ ...formData, status: false })}
              >
                ✕ Ẩn
              </button>
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="btn-cancel"
              onClick={() => setIsFormModalOpen(false)}
            >
              Hủy
            </button>
            <button type="submit" className="btn-submit">
              {isEditMode ? 'Cập Nhật' : 'Thêm'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Confirmation Modal */}
      <Modal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        title="Xác Nhận Hiển Thị Người Dùng"
      >
        {userForConfirm && (
          <div className="confirmation-container">
            <p className="confirmation-text">
              Bạn có chắc muốn <strong>{userForConfirm.status ? 'ẨN' : 'HIỆN'}</strong> người dùng <strong>"{userForConfirm.uname}"</strong> không?
            </p>
            <div className="form-actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => setIsConfirmModalOpen(false)}
              >
                Hủy
              </button>
              <button
                type="button"
                className="btn-submit"
                onClick={handleConfirmToggle}
              >
                {userForConfirm.status ? 'Ẩn' : 'Hiện'}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteConfirmModalOpen}
        onClose={() => setIsDeleteConfirmModalOpen(false)}
        title="Xác Nhận Xóa Người Dùng"
      >
        {userForDelete && (
          <div className="confirmation-container">
            <p className="confirmation-text">
              Bạn có chắc muốn <strong>XÓA</strong> người dùng <strong>"{userForDelete.uname}"</strong> không?
            </p>
            <div className="form-actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => setIsDeleteConfirmModalOpen(false)}
              >
                Hủy
              </button>
              <button
                type="button"
                className="btn-submit"
                onClick={handleConfirmDelete}
              >
                Xóa
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminUserList;
