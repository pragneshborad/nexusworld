const express = require('express');
const nodemailer = require('nodemailer');
const db = require('../config/db');
require('dotenv').config();

const router = express.Router();

router.post('/', async (req, res) => {
  const { name, email, company, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, message: 'All required fields must be filled.' });
  }

  let dbSaved = false;
  let emailSent = false;
  let dbError = null;
  let emailError = null;

  // --- Save to database ---
  try {
    await db.execute(
      "INSERT INTO contacts (name, email, company, subject, message, created_at) VALUES (?, ?, ?, ?, ?, NOW())",
      [name, email, company || null, subject, message]
    );
    dbSaved = true;
  } catch (err) {
    dbError = err;
    console.error('Database error:', err);
  }

  // --- Send email ---
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `[Contact Form] ${subject}`,
      text: `From: ${name} (${email})\nCompany: ${company || 'N/A'}\n\n${message}`
    });

    emailSent = true;
  } catch (err) {
    emailError = err;
    console.error('Email error:', err);
  }

  // --- Check results ---
  if (!dbSaved && !emailSent) {
    return res.status(500).json({
      success: false,
      message: 'Unable to process contact form.',
      errors: {
        database: dbError ? dbError.message : null,
        email: emailError ? emailError.message : null
      }
    });
  }

  res.json({
    success: true,
    message: 'Your message has been sent successfully!',
    warnings: {
      database: dbSaved ? null : (dbError ? dbError.message : 'Unknown DB error'),
      email: emailSent ? null : (emailError ? emailError.message : 'Unknown email error')
    }
  });
});

module.exports = router;
