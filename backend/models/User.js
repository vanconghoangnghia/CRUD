const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  uname: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3
  },
  pass: {
    type: String,
    required: true,
    minlength: 6
  },
  status: {
    type: Boolean,
    default: true
  },
  deleted_at: {
    type: Date,
    default: null
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

// Hash password trước khi save
UserSchema.pre('save', async function(next) {
  if (!this.isModified('pass')) {
    return next();
  }
  
  try {
    const salt = await bcryptjs.genSalt(10);
    this.pass = await bcryptjs.hash(this.pass, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method để compare password
UserSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.pass);
};

// Không return password khi convert to JSON
UserSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.pass;
  return user;
};

module.exports = mongoose.model('User', UserSchema);
