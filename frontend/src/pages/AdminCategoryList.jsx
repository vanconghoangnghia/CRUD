import React, { useState, useEffect } from 'react';
import { adminCategoryService } from '../services/api';
import { showToast } from '../utils/toast';
import Modal from '../components/Modal';
import './UserList.css';  // giữ nguyên import như cũ

const AdminCategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isDeleteConfirmModalOpen, setIsDeleteConfirmModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryForConfirm, setCategoryForConfirm] = useState(null);
  const [categoryForDelete, setCategoryForDelete] = useState(null);
  const [formData, setFormData] = useState({ name: '' });
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const response = await adminCategoryService.getAllCategories();
      setCategories(response.data);
    } catch (error) {
      showToast.error('Lỗi khi tải danh sách danh mục');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetail = (category) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const handleOpenCreateForm = () => {
    setFormData({ name: '' });
    setIsEditMode(false);
    setIsFormModalOpen(true);
  };

  const handleOpenEditForm = (category) => {
    setFormData({ name: category.name });
    setSelectedCategory(category);
    setIsEditMode(true);
    setIsFormModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      showToast.error('Vui lòng nhập tên danh mục');
      return;
    }

    try {
      if (isEditMode) {
        await adminCategoryService.updateCategory(selectedCategory._id, formData);
        showToast.success('Cập nhật danh mục thành công!');
      } else {
        await adminCategoryService.createCategory(formData);
        showToast.success('Tạo danh mục thành công!');
      }
      setIsFormModalOpen(false);
      await loadCategories();
    } catch (error) {
      showToast.error(error.response?.data?.message || 'Lỗi khi lưu danh mục');
    }
  };

  const handleToggleStatus = (category) => {
    setCategoryForConfirm(category);
    setIsConfirmModalOpen(true);
  };

  const handleConfirmToggle = async () => {
    if (!categoryForConfirm) return;
    try {
      await adminCategoryService.toggleCategoryStatus(categoryForConfirm._id);
      showToast.success('Cập nhật trạng thái thành công!');
      setIsConfirmModalOpen(false);
      await loadCategories();
    } catch (error) {
      showToast.error('Lỗi khi cập nhật trạng thái');
    }
  };

  const handleDelete = (category) => {
    setCategoryForDelete(category);
    setIsDeleteConfirmModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!categoryForDelete) return;
    try {
      await adminCategoryService.deleteCategory(categoryForDelete._id);
      showToast.success('Xóa danh mục thành công!');
      setIsDeleteConfirmModalOpen(false);
      await loadCategories();
    } catch (error) {
      showToast.error('Lỗi khi xóa danh mục');
    }
  };

  if (loading) {
    return <div className="loader">ĐANG TẢI DANH MỤC...</div>;
  }

  return (
    <div className="list-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>QUẢN LÝ DANH MỤC</h1>
        <button className="btn-add" onClick={handleOpenCreateForm}>
          + THÊM DANH MỤC MỚI
        </button>
      </div>

      {categories.length === 0 ? (
        <p className="no-data">Chưa có danh mục nào trong hệ thống</p>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Tên Danh Mục</th>
                <th>Slug</th>
                <th>Trạng Thái</th>
                <th>Người Tạo</th>
                <th>Ngày Tạo</th>
                <th>Hành Động</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat._id}>
                  <td>{cat.name}</td>
                  <td>{cat.slug || '—'}</td>
                  <td>
                    <span style={{ 
                      padding: '6px 12px', 
                      borderRadius: '8px', 
                      background: cat.status ? 'rgba(0,240,255,0.15)' : 'rgba(255,45,149,0.15)',
                      color: cat.status ? '#00f0ff' : '#ff2d95',
                      fontWeight: 'bold',
                      boxShadow: cat.status ? '0 0 10px rgba(0,240,255,0.4)' : '0 0 10px rgba(255,45,149,0.4)'
                    }}>
                      {cat.status ? 'HOẠT ĐỘNG' : 'ẨN'}
                    </span>
                  </td>
                  <td>{cat.created_by?.uname || '—'}</td>
                  <td>{new Date(cat.created_at).toLocaleDateString('vi-VN')}</td>
                  <td>
                    <button 
                      className="btn-view" 
                      onClick={() => handleViewDetail(cat)}
                    >
                      XEM
                    </button>
                    <button 
                      className="btn-edit" 
                      onClick={() => handleOpenEditForm(cat)}
                    >
                      SỬA
                    </button>
                    <button 
                      className="btn-toggle" 
                      onClick={() => handleToggleStatus(cat)}
                    >
                      {cat.status ? 'ẨN' : 'HIỆN'}
                    </button>
                    <button 
                      className="btn-delete" 
                      onClick={() => handleDelete(cat)}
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
        title="CHI TIẾT DANH MỤC"
      >
        {selectedCategory && (
          <div className="user-detail">  {/* dùng class cũ để tái sử dụng style */}
            <p><strong>Tên:</strong> {selectedCategory.name}</p>
            <p><strong>Slug:</strong> {selectedCategory.slug || '—'}</p>
            <p><strong>Trạng Thái:</strong> {selectedCategory.status ? 'Hoạt Động' : 'Ẩn'}</p>
            <p><strong>Người Tạo:</strong> {selectedCategory.created_by?.uname || '—'}</p>
            <p><strong>Ngày Tạo:</strong> {new Date(selectedCategory.created_at).toLocaleDateString('vi-VN')}</p>
          </div>
        )}
      </Modal>

      {/* Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={isEditMode ? 'SỬA DANH MỤC' : 'THÊM DANH MỤC'}
      >
        <form onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label htmlFor="name">Tên Danh Mục</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Nhập tên danh mục..."
            />
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="btn-cancel"
              onClick={() => setIsFormModalOpen(false)}
            >
              HỦY
            </button>
            <button type="submit" className="btn-submit">
              {isEditMode ? 'CẬP NHẬT' : 'THÊM MỚI'}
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
        {categoryForConfirm && (
          <div className="confirmation-container">
            <p className="confirmation-text">
              Bạn có chắc muốn <strong>{categoryForConfirm.status ? 'ẨN' : 'HIỂN THỊ'}</strong> danh mục <strong>"{categoryForConfirm.name}"</strong> không?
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
                {categoryForConfirm.status ? 'ẨN NGAY' : 'HIỂN NGAY'}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteConfirmModalOpen}
        onClose={() => setIsDeleteConfirmModalOpen(false)}
        title="XÁC NHẬN XÓA DANH MỤC"
      >
        {categoryForDelete && (
          <div className="confirmation-container">
            <p className="confirmation-text">
              Bạn có chắc muốn <strong>XÓA VĨNH VIỄN</strong> danh mục <strong>"{categoryForDelete.name}"</strong> không?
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

export default AdminCategoryList;