const User = require('../models/User');
const jwt = require('jsonwebtoken');

// PUBLIC - Lấy danh sách users hoạt động
const getActiveUsers = async (req, res) => {
  try {
    const users = await User.find({ status: true, deleted_at: null }).select('-pass');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi lấy danh sách users' });
  }
};

// PUBLIC - Lấy chi tiết user theo ID
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-pass');
    if (!user) {
      return res.status(404).json({ message: 'Người dùng không tồn tại' });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi lấy thông tin user' });
  }
};

// PUBLIC - Đăng nhập
const login = async (req, res) => {
  try {
    const { uname, pass } = req.body;

    if (!uname || !pass) {
      return res.status(400).json({ message: 'Vui lòng nhập uname và password' });
    }

    const user = await User.findOne({ uname });
    if (!user) {
      return res.status(401).json({ message: 'Tên đăng nhập hoặc mật khẩu không đúng' });
    }

    const isPasswordValid = await user.comparePassword(pass);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Tên đăng nhập hoặc mật khẩu không đúng' });
    }

    const token = jwt.sign(
      { userId: user._id, uname: user.uname },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(200).json({
      message: 'Đăng nhập thành công',
      token,
      user: {
        _id: user._id,
        uname: user.uname,
        status: user.status
      }
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Lỗi khi đăng nhập' });
  }
};

// PRIVATE - Tạo user mới
const createUser = async (req, res) => {
  try {
    const { uname, pass, status } = req.body;

    if (!uname || !pass) {
      return res.status(400).json({ message: 'Vui lòng nhập đầy đủ thông tin' });
    }

    const existingUser = await User.findOne({ uname });
    if (existingUser) {
      return res.status(400).json({ message: 'Tên đăng nhập đã tồn tại' });
    }

    const user = new User({
      uname,
      pass,
      status: status !== undefined ? status : true
    });

    await user.save();
    res.status(201).json({
      message: 'Tạo user thành công',
      user: user.toJSON()
    });
  } catch (error) {
    console.error('Create user error:', error.message);
    res.status(500).json({ message: 'Lỗi khi tạo user: ' + error.message });
  }
};

// PRIVATE - Lấy tất cả users (bao gồm inactive, nhưng không xóa mềm)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ deleted_at: null }).select('-pass');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi lấy danh sách users' });
  }
};

// PRIVATE - Cập nhật user
const updateUser = async (req, res) => {
  try {
    const { uname, pass, status } = req.body;
    const userId = req.params.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Người dùng không tồn tại' });
    }

    if (uname && uname !== user.uname) {
      const existingUser = await User.findOne({ uname });
      if (existingUser) {
        return res.status(400).json({ message: 'Tên đăng nhập đã tồn tại' });
      }
      user.uname = uname;
    }

    if (pass) {
      user.pass = pass;
    }

    if (status !== undefined) {
      user.status = status;
    }

    await user.save();
    res.status(200).json({
      message: 'Cập nhật user thành công',
      user: user.toJSON()
    });
  } catch (error) {
    console.error('Update user error:', error.message);
    res.status(500).json({ message: 'Lỗi khi cập nhật user: ' + error.message });
  }
};

// PRIVATE - Cập nhật trạng thái user (toggle)
const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Người dùng không tồn tại' });
    }

    user.status = !user.status;
    await user.save();

    res.status(200).json({
      message: `Cập nhật trạng thái thành công`,
      user: user.toJSON()
    });
  } catch (error) {
    console.error('Toggle user status error:', error.message);
    res.status(500).json({ message: 'Lỗi khi cập nhật trạng thái' });
  }
};

// PRIVATE - Xóa mềm user (soft delete)
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Người dùng không tồn tại' });
    }

    if (user.deleted_at) {
      return res.status(400).json({ message: 'Người dùng này đã bị xóa' });
    }

    user.deleted_at = new Date();
    await user.save();

    res.status(200).json({
      message: 'Xóa người dùng thành công',
      user: user.toObject ? user.toObject() : user.toJSON()
    });
  } catch (error) {
    console.error('Delete user error:', error.message);
    res.status(500).json({ message: 'Lỗi khi xóa người dùng' });
  }
};

const getDeletedUsers = async (req, res) => {
  try {
    const users = await User.find({ deleted_at: { $ne: null } })
      .select('-pass')
      .sort({ deleted_at: -1 });
    res.status(200).json(users);
  } catch (error) {
    console.error('Get deleted users error:', error.message);
    res.status(500).json({ message: 'Lỗi khi lấy danh sách người dùng đã xóa' });
  }
};

const restoreUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Người dùng không tồn tại' });
    }

    if (!user.deleted_at) {
      return res.status(400).json({ message: 'Người dùng này chưa bị xóa' });
    }

    user.deleted_at = null;
    await user.save();

    res.status(200).json({
      message: 'Khôi phục người dùng thành công',
      user: user.toObject ? user.toObject() : user.toJSON()
    });
  } catch (error) {
    console.error('Restore user error:', error.message);
    res.status(500).json({ message: 'Lỗi khi khôi phục người dùng' });
  }
};

module.exports = {
  login,
  getActiveUsers,
  getUserById,
  createUser,
  getAllUsers,
  updateUser,
  toggleUserStatus,
  deleteUser,
  getDeletedUsers,
  restoreUser
};
