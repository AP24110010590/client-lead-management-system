const express = require('express');

const router = express.Router();

const authController = require('../controllers/authController');

const { sendOtpEmail } = require('../utils/emailService');

// Login Admin
router.post('/login', authController.login);

// Register Admin
router.post('/register', authController.register);

// Send OTP
router.post('/send-otp', async (req, res) => {

  const { email } = req.body;

  // Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000);

  try {

    // Send OTP Email
    await sendOtpEmail(email, otp);

    res.status(200).json({
      success: true,
      message: "OTP sent successfully",
      otp,
    });

  } catch (error) {

    console.log("OTP ERROR:");
    console.log(error);

    res.status(500).json({
      success: false,
      message: "OTP sending failed",
    });
  }
});

module.exports = router;