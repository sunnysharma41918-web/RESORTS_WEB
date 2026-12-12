const nodemailer = require('nodemailer');

function createTransport() {
  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });
  }

  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || 'false') === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

async function sendPasswordResetOtpEmail({ email, otp, name }) {
  const transport = createTransport();
  if (!transport) {
    const error = new Error('SMTP is not configured. Set GMAIL_USER and GMAIL_APP_PASSWORD.');
    error.statusCode = 503;
    throw error;
  }

  await transport.sendMail({
    from: process.env.EMAIL_FROM || process.env.GMAIL_USER || process.env.SMTP_USER,
    to: email,
    subject: 'Your Country Holidays password reset OTP',
    text: `Hello ${name || 'there'},\n\nYour password reset OTP is ${otp}. It expires in 5 minutes and can only be used once.`,
    html: `
      <p>Hello ${name || 'there'},</p>
      <p>Your password reset OTP is:</p>
      <p style="font-size:28px;font-weight:bold;letter-spacing:6px;color:#134E39">${otp}</p>
      <p>This OTP expires in 5 minutes and can only be used once.</p>
      <p>If you did not request a password reset, you can ignore this email.</p>
    `,
  });
}

async function sendPasswordResetEmail({ email, resetUrl, name }) {
  const transport = createTransport();
  if (!transport) {
    const error = new Error('SMTP is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS.');
    error.statusCode = 503;
    throw error;
  }

  await transport.sendMail({
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
    to: email,
    subject: 'Reset your Country Holidays account password',
    text: `Hello ${name || 'there'},\n\nUse this link to reset your password:\n${resetUrl}\n\nThis link expires in 30 minutes.`,
    html: `
      <p>Hello ${name || 'there'},</p>
      <p>Use the button below to reset your Country Holidays account password.</p>
      <p><a href="${resetUrl}" style="display:inline-block;padding:12px 20px;background:#134E39;color:#fff;text-decoration:none;border-radius:999px">Reset password</a></p>
      <p>This link expires in 30 minutes.</p>
    `,
  });
}

module.exports = { sendPasswordResetEmail, sendPasswordResetOtpEmail };
