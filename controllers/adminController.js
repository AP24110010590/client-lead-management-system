const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken');

const Admin =
  require('../models/Admin');

/* Register */
exports.registerAdmin =
  async (req, res) => {

    try {

      const {
        username,
        password,
      } = req.body;

      const existingAdmin =
        await Admin.findOne({
          username,
        });

      if (existingAdmin) {

        return res.status(400).json({
          message:
            'Admin already exists',
        });
      }

      const hashedPassword =
        await bcrypt.hash(
          password,
          10
        );

      const admin =
        await Admin.create({
          username,
          password:
            hashedPassword,
        });

      res.status(201).json({
        message:
          'Admin created successfully',
        admin,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message:
          'Server Error',
      });
    }
  };

/* Login */
exports.loginAdmin =
  async (req, res) => {

    try {

      const {
        username,
        password,
      } = req.body;

      const admin =
        await Admin.findOne({
          username,
        });

      if (!admin) {

        return res.status(400).json({
          message:
            'Invalid Credentials',
        });
      }

      const isMatch =
        await bcrypt.compare(
          password,
          admin.password
        );

      if (!isMatch) {

        return res.status(400).json({
          message:
            'Invalid Credentials',
        });
      }

      const token = jwt.sign(
        {
          id: admin._id,
        },

        process.env.JWT_SECRET,

        {
          expiresIn: '7d',
        }
      );

      res.json({
        token,

        admin: {
          id: admin._id,
          username:
            admin.username,
        },
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message:
          'Server Error',
      });
    }
  };