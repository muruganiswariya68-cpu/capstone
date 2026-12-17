// Creates the admin account once.  Usage: npm run create-admin
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

(async () => {
  const { MONGO_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!MONGO_URI || !ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error('Set MONGO_URI, ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in .env');
    process.exit(1);
  }
  try {
    await mongoose.connect(MONGO_URI);
    if (await Admin.findOne({ email: ADMIN_EMAIL.toLowerCase() })) {
      console.log('Admin already exists, nothing to do.');
    } else {
      if (ADMIN_PASSWORD.length < 6) throw new Error('ADMIN_PASSWORD must be at least 6 characters');
      const password = await bcrypt.hash(ADMIN_PASSWORD, 10);
      await Admin.create({ name: ADMIN_NAME, email: ADMIN_EMAIL, password, role: 'admin' });
      console.log('Admin created:', ADMIN_EMAIL);
    }
  } catch (err) {
    console.error('Failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
})();
