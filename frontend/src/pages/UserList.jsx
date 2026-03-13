import React, { useState, useEffect } from 'react';
import { publicUserService } from '../services/api';
import { showToast } from '../utils/toast';
import Modal from '../components/Modal';
import './UserList.css';

const UserList = ({ isAuthenticated }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await publicUserService.getActiveUsers();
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

  if (loading) {
    return <div className="loader">Đang tải...</div>;
  }

  return (
    <div className="list-container">
      <h1>Danh Sách Người Dùng</h1>
      
      {users.length === 0 ? (
        <p className="no-data">Không có người dùng nào</p>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Tên Đăng Nhập</th>
                <th>Ngày Tạo</th>
                <th>Hành Động</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.uname}</td>
                  <td>{new Date(user.created_at).toLocaleDateString('vi-VN')}</td>
                  <td>
                    <button 
                      className="btn-view"
                      onClick={() => handleViewDetail(user)}
                    >
                      Xem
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
        title="Chi Tiết Người Dùng"
      >
        {selectedUser && (
          <div className="user-detail">
            <p><strong>Tên Đăng Nhập:</strong> {selectedUser.uname}</p>
            <p><strong>Ngày Tạo:</strong> {new Date(selectedUser.created_at).toLocaleDateString('vi-VN')}</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default UserList;
