import React, { useState, useEffect } from 'react';
import { publicCategoryService } from '../services/api';
import { showToast } from '../utils/toast';
import Modal from '../components/Modal';
import './UserList.css';

const CategoryList = ({ isAuthenticated }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const response = await publicCategoryService.getActiveCategories();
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

  if (loading) {
    return <div className="loader">Đang tải...</div>;
  }

  return (
    <div className="list-container">
      <h1>Danh Sách Danh Mục</h1>
      
      {categories.length === 0 ? (
        <p className="no-data">Không có danh mục nào</p>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Tên Danh Mục</th>
                <th>Slug</th>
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
                  <td>{category.created_by?.uname}</td>
                  <td>{new Date(category.created_at).toLocaleDateString('vi-VN')}</td>
                  <td>
                    <button 
                      className="btn-view"
                      onClick={() => handleViewDetail(category)}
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
        title="Chi Tiết Danh Mục"
      >
        {selectedCategory && (
          <div className="category-detail">
            <p><strong>Tên:</strong> {selectedCategory.name}</p>
            <p><strong>Slug:</strong> {selectedCategory.slug}</p>
            <p><strong>Người Tạo:</strong> {selectedCategory.created_by?.uname}</p>
            <p><strong>Ngày Tạo:</strong> {new Date(selectedCategory.created_at).toLocaleDateString('vi-VN')}</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CategoryList;
