import React, { useState, useEffect } from 'react';
import { adminCategoryService } from '../services/api';
import { showToast } from '../utils/toast';
import Modal from '../components/Modal';
import './UserList.css';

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
    setFormData({ name: '', status: true });
    setIsEditMode(false);
    setIsFormModalOpen(true);
  };

  const handleOpenEditForm = (category) => {
    setFormData({ name: category.name, status: category.status });
    setSelectedCategory(category);
    setIsEditMode(true);
    setIsFormModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name) {
      showToast.error('Vui lòng nhập tên danh mục');
      return;
    }

    try {
      if (isEditMode) {
        await adminCategoryService.updateCategory(selectedCategory._id, formData);
        showToast.success('Cập nhật danh mục thành công');
      } else {
        await adminCategoryService.createCategory(formData);
        showToast.success('Tạo danh mục thành công');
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
      showToast.success('Cập nhật trạng thái thành công');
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
      showToast.success('Xóa danh mục thành công');
      setIsDeleteConfirmModalOpen(false);
      await loadCategories();
    } catch (error) {
      showToast.error('Lỗi khi xóa danh mục');
    }
  };

  if (loading) {
    return <div className="loader">Đang tải...</div>;
  }

  return (
    <div className="list-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Quản Lý Danh Mục</h1>
        <button className="btn-add" onClick={handleOpenCreateForm}>
          Thêm Danh Mục
        </button>
      </div>

      {categories.length === 0 ? (
        <p className="no-data">Không có danh mục nào</p>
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
              {categories.map((category) => (
                <tr key={category._id}>
                  <td>{category.name}</td>
                  <td>{category.slug}</td>
                  <td>
                    <span style={{
                      color: category.status ? 'green' : 'red',
                      fontWeight: 'bold'
                    }}>
                      {category.status ? 'Hoạt Động' : 'Không Hoạt Động'}
                    </span>
                  </td>
                  <td>{category.created_by?.uname}</td>
                  <td>{new Date(category.created_at).toLocaleDateString('vi-VN')}</td>
                  <td>
                    <button 
                      className="btn-view"
                      onClick={() => handleViewDetail(category)}
                    >
                      Xem
                    </button>
                    <button 
                      className="btn-edit"
                      onClick={() => handleOpenEditForm(category)}
                    >
                      Sửa
                    </button>
                    <button 
                      className="btn-toggle"
                      onClick={() => handleToggleStatus(category)}
                    >
                      {category.status ? 'Ẩn' : 'Hiện'}
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDelete(category)}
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
        title="Chi Tiết Danh Mục"
      >
        {selectedCategory && (
          <div className="category-detail">
            <p><strong>Tên:</strong> {selectedCategory.name}</p>
            <p><strong>Slug:</strong> {selectedCategory.slug}</p>
            <p><strong>Trạng Thái:</strong> {selectedCategory.status ? 'Hoạt Động' : 'Không Hoạt Động'}</p>
            <p><strong>Người Tạo:</strong> {selectedCategory.created_by?.uname}</p>
            <p><strong>Ngày Tạo:</strong> {new Date(selectedCategory.created_at).toLocaleDateString('vi-VN')}</p>
          </div>
        )}
      </Modal>

      {/* Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={isEditMode ? 'Sửa Danh Mục' : 'Thêm Danh Mục'}
      >
        <form onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label htmlFor="name">Tên Danh Mục</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Nhập tên danh mục"
            />
          </div>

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
        title="Xác Nhận Hiển Thị Danh Mục"
      >
        {categoryForConfirm && (
          <div className="confirmation-container">
            <p className="confirmation-text">
              Bạn có chắc muốn <strong>{categoryForConfirm.status ? 'ẨN' : 'HIỆN'}</strong> danh mục <strong>"{categoryForConfirm.name}"</strong> không?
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
                {categoryForConfirm.status ? 'Ẩn' : 'Hiện'}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteConfirmModalOpen}
        onClose={() => setIsDeleteConfirmModalOpen(false)}
        title="Xác Nhận Xóa Danh Mục"
      >
        {categoryForDelete && (
          <div className="confirmation-container">
            <p className="confirmation-text">
              Bạn có chắc muốn <strong>XÓA</strong> danh mục <strong>"{categoryForDelete.name}"</strong> không?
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

export default AdminCategoryList;
