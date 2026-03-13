const Category = require('../models/Category');

// PUBLIC - Lấy danh sách categories hoạt động
const getActiveCategories = async (req, res) => {
  try {
    const categories = await Category.find({ status: true, deleted_at: null }).populate('created_by', 'uname');
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi lấy danh sách categories' });
  }
};

// PUBLIC - Lấy chi tiết category theo ID
const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id).populate('created_by', 'uname');
    if (!category) {
      return res.status(404).json({ message: 'Danh mục không tồn tại' });
    }
    res.status(200).json(category);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi lấy thông tin category' });
  }
};

// PRIVATE - Tạo category mới
const createCategory = async (req, res) => {
  try {
    const { name, status } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Vui lòng nhập tên danh mục' });
    }

    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      return res.status(400).json({ message: 'Danh mục đã tồn tại' });
    }

    const category = new Category({
      name,
      status: status !== undefined ? status : true,
      created_by: req.userId
    });

    await category.save();
    await category.populate('created_by', 'uname');

    res.status(201).json({
      message: 'Tạo danh mục thành công',
      category
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi tạo danh mục' });
  }
};

// PRIVATE - Lấy tất cả categories (bao gồm inactive, nhưng không xóa mềm)
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({ deleted_at: null }).populate('created_by', 'uname');
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi lấy danh sách categories' });
  }
};

// PRIVATE - Cập nhật category
const updateCategory = async (req, res) => {
  try {
    const { name, status } = req.body;
    const categoryId = req.params.id;

    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({ message: 'Danh mục không tồn tại' });
    }

    if (name && name !== category.name) {
      const existingCategory = await Category.findOne({ name });
      if (existingCategory) {
        return res.status(400).json({ message: 'Tên danh mục đã tồn tại' });
      }
      category.name = name;
    }

    if (status !== undefined) {
      category.status = status;
    }

    await category.save();
    await category.populate('created_by', 'uname');

    res.status(200).json({
      message: 'Cập nhật danh mục thành công',
      category
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi cập nhật danh mục' });
  }
};

// PRIVATE - Cập nhật trạng thái category (toggle)
const toggleCategoryStatus = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Danh mục không tồn tại' });
    }

    category.status = !category.status;
    await category.save();
    await category.populate('created_by', 'uname');

    res.status(200).json({
      message: `Cập nhật trạng thái thành công`,
      category
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi cập nhật trạng thái' });
  }
};

// PRIVATE - Xóa mềm category (soft delete)
const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Danh mục không tồn tại' });
    }

    if (category.deleted_at) {
      return res.status(400).json({ message: 'Danh mục này đã bị xóa' });
    }

    category.deleted_at = new Date();
    await category.save();

    res.status(200).json({
      message: 'Xóa danh mục thành công',
      category: category.toObject ? category.toObject() : category
    });
  } catch (error) {
    console.error('Delete category error:', error.message);
    res.status(500).json({ message: 'Lỗi khi xóa danh mục' });
  }
};

const getDeletedCategories = async (req, res) => {
  try {
    const categories = await Category.find({ deleted_at: { $ne: null } })
      .populate('created_by', 'uname')
      .sort({ deleted_at: -1 });
    res.status(200).json(categories);
  } catch (error) {
    console.error('Get deleted categories error:', error.message);
    res.status(500).json({ message: 'Lỗi khi lấy danh sách danh mục đã xóa' });
  }
};

const restoreCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Danh mục không tồn tại' });
    }

    if (!category.deleted_at) {
      return res.status(400).json({ message: 'Danh mục này chưa bị xóa' });
    }

    category.deleted_at = null;
    await category.save();

    res.status(200).json({
      message: 'Khôi phục danh mục thành công',
      category: category.toObject ? category.toObject() : category
    });
  } catch (error) {
    console.error('Restore category error:', error.message);
    res.status(500).json({ message: 'Lỗi khi khôi phục danh mục' });
  }
};

module.exports = {
  getActiveCategories,
  getCategoryById,
  createCategory,
  getAllCategories,
  updateCategory,
  toggleCategoryStatus,
  deleteCategory,
  getDeletedCategories,
  restoreCategory
};
