import React, { useState, useEffect } from 'react';
import { publicCategoryService } from '../services/api';
import { showToast } from '../utils/toast';
import Modal from '../components/Modal';
import './UserList.css';  // giữ nguyên import như bản gốc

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
      setCategories(response.data || []);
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
    return <div className="loader" style={{ color: '#00f0ff', textShadow: '0 0 10px #00f0ff' }}>
      ĐANG TẢI DANH MỤC...
    </div>;
  }

  return (
    <div className="list-container">
      <h1 style={{
        textAlign: 'center',
        background: 'linear-gradient(90deg, #00f0ff, #ff00ff)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontSize: '2.8rem',
        marginBottom: '2.5rem',
        textShadow: '0 0 20px rgba(0,240,255,0.5)'
      }}>
        DANH SÁCH DANH MỤC
      </h1>
      
      {categories.length === 0 ? (
        <p className="no-data" style={{
          background: 'rgba(20,25,45,0.5)',
          border: '1px solid rgba(0,240,255,0.3)',
          boxShadow: '0 0 15px rgba(0,240,255,0.3)'
        }}>
          Hiện tại chưa có danh mục nào đang hoạt động
        </p>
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
                <tr 
                  key={category._id} 
                  onClick={() => handleViewDetail(category)}
                  style={{ cursor: 'pointer' }}
                >
                  <td>{category.name}</td>
                  <td>{category.slug || '—'}</td>
                  <td>{category.created_by?.uname || '—'}</td>
                  <td>
                    {new Date(category.created_at).toLocaleDateString('vi-VN', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric'
                    })}
                  </td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <button 
                      className="btn-view"
                      onClick={() => handleViewDetail(category)}
                      style={{
                        background: 'linear-gradient(90deg, #00f0ff, #7df3ff)',
                        color: '#000',
                        boxShadow: '0 0 15px rgba(0,240,255,0.6)'
                      }}
                    >
                      XEM CHI TIẾT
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
          <div className="category-detail" style={{ color: '#e0f2ff' }}>
            <p><strong style={{ color: '#00f0ff' }}>Tên:</strong> {selectedCategory.name}</p>
            <p><strong style={{ color: '#00f0ff' }}>Slug:</strong> {selectedCategory.slug || '—'}</p>
            <p><strong style={{ color: '#00f0ff' }}>Người Tạo:</strong> {selectedCategory.created_by?.uname || '—'}</p>
            <p><strong style={{ color: '#00f0ff' }}>Ngày Tạo:</strong> {
              new Date(selectedCategory.created_at).toLocaleDateString('vi-VN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })
            }</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CategoryList;