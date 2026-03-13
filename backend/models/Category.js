const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  status: {
    type: Boolean,
    default: true
  },
  deleted_at: {
    type: Date,
    default: null
  },
  created_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

// Tạo slug tự động từ name trước khi save
CategorySchema.pre('save', function(next) {
  if (!this.isModified('name') && this.slug) {
    return next();
  }
  
  // Tạo slug từ name
  this.slug = this.name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Loại bỏ ký tự đặc biệt
    .replace(/\s+/g, '-')     // Thay khoảng trắng bằng dấu gạch ngang
    .replace(/-+/g, '-');      // Thay nhiều dấu gạch ngang thành một
  
  next();
});

module.exports = mongoose.model('Category', CategorySchema);
