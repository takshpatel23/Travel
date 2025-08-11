const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');

async function seedAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/taksh_travel');

    const existingAdmin = await User.findOne({ email: 'admin@example.com' });
    if (existingAdmin) {
      console.log('Admin already exists');
      return;
    }

    const hashedPassword = await bcrypt.hash('yourAdminPassword', 10);

    const adminUser = new User({
      name: 'Admin User',        // Add this field to fix the error
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin'
    });

    await adminUser.save();
    console.log('Admin user seeded successfully');
    mongoose.disconnect();
  } catch (err) {
    console.error('Error seeding admin:', err);
  }
}

seedAdmin();
