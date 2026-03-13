import React, { useState, useEffect } from 'react';
import { adminUserService, adminCategoryService } from '../services/api';
import { showToast } from '../utils/toast';
import Modal from '../components/Modal';
import './UserList.css';

const AdminTrash = () => {
  const [deletedUsers, setDeletedUsers] = useState([]);
  const [deletedCategories, setDeletedCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRestoreConfirmModalOpen, setIsRestoreConfirmModalOpen] = useState(false);
  const [itemForRestore, setItemForRestore] = useState(null);
  const [itemType, setItemType] = useState(null); // 'user' or 'category'

  useEffect(() => {
    loadTrashData();
  }, []);

  const loadTrashData = async () => {
    try {
      setLoading(true);
      const usersResponse = await adminUserService.getDeletedUsers();
      const categoriesResponse = await adminCategoryService.getDeletedCategories();
      setDeletedUsers(usersResponse.data);
      setDeletedCategories(categoriesResponse.data);
    } catch (error) {
      showToast.error('Lỗi khi tải dữ liệu thùng rác');
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = (item, type) => {
    setItemForRestore(item);
    setItemType(type);
    setIsRestoreConfirmModalOpen(true);
  };

  const handleConfirmRestore = async () => {
    if (!itemForRestore) return;
    try {
      if (itemType === 'user') {
        await adminUserService.restoreUser(itemForRestore._id);
        showToast.success('Khôi phục người dùng thành công');
      } else {
        await adminCategoryService.restoreCategory(itemForRestore._id);
        showToast.success('Khôi phục danh mục thành công');
      }
      setIsRestoreConfirmModalOpen(false);
      await loadTrashData();
    } catch (error) {
      showToast.error('Lỗi khi khôi phục');
    }
  };

  if (loading) {
    return <div className="loader">Đang tải...</div>;
  }

  const totalDeleted = deletedUsers.length + deletedCategories.length;

  return (
    <div className="list-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>🗑️ Thùng Rác ({totalDeleted})</h1>
        <button className="btn-add" onClick={loadTrashData}>
          ↻ Làm Mới
        </button>
      </div>

      {totalDeleted === 0 ? (
        <p className="no-data">Thùng rác trống</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {/* Deleted Users Section */}
          <div>
            <h2 style={{ marginBottom: '1rem', color: '#6366f1' }}>Người Dùng Đã Xóa ({deletedUsers.length})</h2>
            {deletedUsers.length === 0 ? (
              <p className="no-data">Không có người dùng nào trong thùng rác</p>
            ) : (
              <div className="table-wrapper">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Tên Đăng Nhập</th>
                      <th>Ngày Xóa</th>
                      <th>Hành Động</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deletedUsers.map((user) => (
                      <tr key={user._id}>
                        <td>{user.uname}</td>
                        <td>{new Date(user.deleted_at).toLocaleDateString('vi-VN')}</td>
                        <td>
                          <button
                            className="btn-submit"
                            onClick={() => handleRestore(user, 'user')}
                            style={{ background: 'linear-gradient(135deg, #10b981, #06b6d4)' }}
                          >
                            🔄 Khôi Phục
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Deleted Categories Section */}
          <div>
            <h2 style={{ marginBottom: '1rem', color: '#ec4899' }}>Danh Mục Đã Xóa ({deletedCategories.length})</h2>
            {deletedCategories.length === 0 ? (
              <p className="no-data">Không có danh mục nào trong thùng rác</p>
            ) : (
              <div className="table-wrapper">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Tên Danh Mục</th>
                      <th>Ngày Xóa</th>
                      <th>Hành Động</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deletedCategories.map((category) => (
                      <tr key={category._id}>
                        <td>{category.name}</td>
                        <td>{new Date(category.deleted_at).toLocaleDateString('vi-VN')}</td>
                        <td>
                          <button
                            className="btn-submit"
                            onClick={() => handleRestore(category, 'category')}
                            style={{ background: 'linear-gradient(135deg, #10b981, #06b6d4)' }}
                          >
                            🔄 Khôi Phục
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Restore Confirmation Modal */}
      <Modal
        isOpen={isRestoreConfirmModalOpen}
        onClose={() => setIsRestoreConfirmModalOpen(false)}
        title="Xác Nhận Khôi Phục"
      >
        {itemForRestore && (
          <div className="confirmation-container">
            <p className="confirmation-text">
              Bạn có chắc muốn <strong>KHÔI PHỤC</strong> {itemType === 'user' ? 'người dùng' : 'danh mục'} <strong>"{itemType === 'user' ? itemForRestore.uname : itemForRestore.name}"</strong> không?
            </p>
            <div className="form-actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => setIsRestoreConfirmModalOpen(false)}
              >
                Hủy
              </button>
              <button
                type="button"
                className="btn-submit"
                onClick={handleConfirmRestore}
              >
                Khôi Phục
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminTrash;
