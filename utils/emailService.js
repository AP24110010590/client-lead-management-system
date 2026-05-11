const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendOtpEmail = async (email, otp) => {

  try {

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Mini CRM OTP",
      text: `Your OTP is ${otp}`,
    });

    console.log("EMAIL SENT:", info.response);

  } catch (error) {

    console.log("EMAIL ERROR:");
    console.log(error);

    throw error;
  }
};

module.exports = { sendOtpEmail };