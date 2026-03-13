require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function setupDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('Connected to MongoDB');

    // Kiểm tra nếu user admin đã tồn tại
    const existingUser = await User.findOne({ uname: 'admin' });
    
    if (existingUser) {
      console.log('User admin đã tồn tại');
      process.exit(0);
    }

    // Tạo user admin mới
    const newUser = new User({
      uname: 'admin',
      pass: '123456', // Sẽ được hash tự động
      status: true
    });

    await newUser.save();
    console.log('✅ User admin được tạo thành công!');
    console.log('Username: admin');
    console.log('Password: 123456');

    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
    process.exit(1);
  }
}

setupDatabase();
