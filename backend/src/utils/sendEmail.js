const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  try {
    // Agar credentials configure nahi hain, toh warning dekar exit ho jao
    if (!process.env.SMTP_MAIL || !process.env.SMTP_PASSWORD) {
      console.warn('⚠️ SMTP_MAIL or SMTP_PASSWORD is not configured in .env. Skipping email alert.');
      return;
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '465'),
      secure: true, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_MAIL,
        pass: process.env.SMTP_PASSWORD
      }
    });

    const mailOptions = {
      from: `"Parth Rental Booking Alert" <${process.env.SMTP_MAIL}>`,
      to: options.email,
      subject: options.subject,
      html: options.htmlContent
    };

    await transporter.sendMail(mailOptions);
    console.log('✉️ Alert email sent successfully to:', options.email);
  } catch (error) {
    console.error('❌ Nodemailer failed to send email:', error.message);
    // Don't throw error to prevent main booking API from crashing
  }
};

module.exports = sendEmail;
