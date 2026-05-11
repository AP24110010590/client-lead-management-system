const Admin = require('../models/Admin');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Seed Default Admin
exports.seedAdmin = async () => {
  try {
    const adminCount = await Admin.countDocuments();

    if (adminCount === 0) {
      const hashedPassword = await bcrypt.hash(
        process.env.ADMIN_PASSWORD,
        10
      );

      await Admin.create({
        username: process.env.ADMIN_USERNAME,
        password: hashedPassword,
        role: 'super_admin'
      });

      console.log('Default admin seeded.');
    }
  } catch (err) {
    console.error('Error seeding admin:', err);
  }
};

// Register New Admin
exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingAdmin = await Admin.findOne({
      username,
    });

    if (existingAdmin) {
      return res.status(400).json({
        message: 'Admin already exists',
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const admin = await Admin.create({
      username,
      password: hashedPassword,
    });

    res.status(201).json({
      message: 'Admin created successfully',
      admin,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Login Admin
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const admin = await Admin.findOne({
      username,
    });

    if (!admin) {
      return res.status(404).json({
        message: 'User Not found.',
      });
    }

    const passwordIsValid = await bcrypt.compare(
      password,
      admin.password
    );

    if (!passwordIsValid) {
      return res.status(401).json({
        message: 'Invalid Password!',
      });
    }

    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      {
        expiresIn: 86400,
      }
    );

    res.status(200).json({
      id: admin._id,
      username: admin.username,
      accessToken: token,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};