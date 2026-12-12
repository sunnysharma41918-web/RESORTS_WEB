const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const Customer = require('../models/Customer');
const PasswordResetOtp = require('../models/PasswordResetOtp');
const CustomerActivity = require('../models/CustomerActivity');
const { readDB, writeDB, isMongoReady } = require('../data/localStore');
const { sendPasswordResetOtpEmail } = require('../services/emailService');

const OTP_TTL_MS = 5 * 60 * 1000;
const OTP_RESEND_COOLDOWN_MS = 60 * 1000;
const OTP_MAX_ATTEMPTS = 5;
const OTP_MAX_RESENDS = 3;
const RESET_CHALLENGE_TTL_MS = 10 * 60 * 1000;

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function hashValue(value) {
  return crypto.createHash('sha256').update(String(value)).digest('hex');
}

function constantTimeMatch(hash, value) {
  const candidate = Buffer.from(hashValue(value), 'hex');
  const expected = Buffer.from(hash, 'hex');
  return (
    candidate.length === expected.length &&
    crypto.timingSafeEqual(candidate, expected)
  );
}

function generateOtp() {
  return crypto.randomInt(100000, 1000000).toString();
}

function genericSendResponse(res) {
  return res.status(200).json({
    success: true,
    message: 'If the account exists, a 6-digit OTP has been sent.',
  });
}

async function findCustomer(email) {
  if (isMongoReady()) {
    return Customer.findOne({ email, isActive: true });
  }
  const db = readDB();
  return db.customers.find(
    (customer) =>
      normalizeEmail(customer.email) === email && customer.isActive !== false
  );
}

async function recordActivity(customerId, action, description) {
  if (isMongoReady()) {
    await CustomerActivity.create({ customer: customerId, action, description });
    return;
  }
  const db = readDB();
  db.customerActivities.unshift({
    _id: `activity-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    customer: customerId,
    action,
    description,
    createdAt: new Date().toISOString(),
  });
  writeDB(db);
}

async function createOtpRecord(customer, email, resendCount = 1) {
  const otp = generateOtp();
  const now = Date.now();
  const record = {
    otpHash: hashValue(otp),
    expiresAt: new Date(now + OTP_TTL_MS),
    attempts: 0,
    resendCount,
    resendAvailableAt: new Date(now + OTP_RESEND_COOLDOWN_MS),
    verifiedAt: null,
    usedAt: null,
    resetChallengeHash: null,
    resetChallengeExpiresAt: null,
    resetChallengeUsedAt: null,
  };

  if (isMongoReady()) {
    await PasswordResetOtp.updateMany(
      {
        customer: customer._id,
        usedAt: null,
        verifiedAt: null,
      },
      { $set: { usedAt: new Date() } }
    );
    const created = await PasswordResetOtp.create({
      customer: customer._id,
      email,
      ...record,
    });
    return { otp, record: created };
  }

  const db = readDB();
  db.passwordResetOtps.forEach((item) => {
    if (
      item.customer === (customer._id || customer.id) &&
      !item.usedAt &&
      !item.verifiedAt
    ) {
      item.usedAt = new Date().toISOString();
    }
  });
  const id = `otp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const created = {
    _id: id,
    id,
    customer: customer._id || customer.id,
    email,
    otpHash: record.otpHash,
    expiresAt: record.expiresAt.toISOString(),
    attempts: 0,
    resendCount,
    resendAvailableAt: record.resendAvailableAt.toISOString(),
    verifiedAt: null,
    usedAt: null,
    resetChallengeHash: null,
    resetChallengeExpiresAt: null,
    resetChallengeUsedAt: null,
    createdAt: new Date().toISOString(),
  };
  db.passwordResetOtps.unshift(created);
  writeDB(db);
  return { otp, record: created };
}

async function sendOtp(req, res, next) {
  try {
    const email = normalizeEmail(req.body.email);
    if (!email) {
      return genericSendResponse(res);
    }

    const customer = await findCustomer(email);
    if (customer) {
      const { otp } = await createOtpRecord(customer, email);
      try {
        await sendPasswordResetOtpEmail({
          email,
          otp,
          name: customer.name,
        });
      } catch (error) {
        console.error('[Customer OTP] Email delivery failed:', error.message);
        return res.status(503).json({
          success: false,
          message: 'Password reset email service is temporarily unavailable.',
        });
      }
    }

    return genericSendResponse(res);
  } catch (error) {
    next(error);
  }
}

async function latestOtp(email) {
  if (isMongoReady()) {
    return PasswordResetOtp.findOne({
      email,
      usedAt: null,
      verifiedAt: null,
      expiresAt: { $gt: new Date() },
    })
      .select('+otpHash')
      .sort({ createdAt: -1 });
  }
  const db = readDB();
  return db.passwordResetOtps
    .filter(
      (item) =>
        item.email === email &&
        !item.usedAt &&
        !item.verifiedAt &&
        new Date(item.expiresAt).getTime() > Date.now()
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
}

async function verifyOtp(req, res, next) {
  try {
    const email = normalizeEmail(req.body.email);
    const otp = String(req.body.otp || '').trim();
    if (!email || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid 6-digit OTP.',
      });
    }

    const record = await latestOtp(email);
    if (!record) {
      return res.status(400).json({
        success: false,
        message: 'OTP is invalid or expired.',
      });
    }

    if (record.attempts >= OTP_MAX_ATTEMPTS) {
      return res.status(429).json({
        success: false,
        message: 'Too many incorrect attempts. Please request a new OTP.',
      });
    }

    if (!constantTimeMatch(record.otpHash, otp)) {
      if (isMongoReady()) {
        record.attempts += 1;
        if (record.attempts >= OTP_MAX_ATTEMPTS) record.usedAt = new Date();
        await record.save();
      } else {
        const db = readDB();
        const localRecord = db.passwordResetOtps.find(
          (item) => item._id === record._id || item.id === record.id
        );
        localRecord.attempts += 1;
        if (localRecord.attempts >= OTP_MAX_ATTEMPTS) localRecord.usedAt = new Date().toISOString();
        writeDB(db);
      }
      return res.status(400).json({
        success: false,
        message: 'OTP is invalid or expired.',
      });
    }

    const resetChallenge = crypto.randomBytes(32).toString('hex');
    const challengeHash = hashValue(resetChallenge);
    const challengeExpiresAt = new Date(Date.now() + RESET_CHALLENGE_TTL_MS);

    if (isMongoReady()) {
      record.verifiedAt = new Date();
      record.usedAt = new Date();
      record.resetChallengeHash = challengeHash;
      record.resetChallengeExpiresAt = challengeExpiresAt;
      await record.save();
    } else {
      const db = readDB();
      const localRecord = db.passwordResetOtps.find(
        (item) => item._id === record._id || item.id === record.id
      );
      localRecord.verifiedAt = new Date().toISOString();
      localRecord.usedAt = new Date().toISOString();
      localRecord.resetChallengeHash = challengeHash;
      localRecord.resetChallengeExpiresAt = challengeExpiresAt.toISOString();
      writeDB(db);
    }

    return res.status(200).json({
      success: true,
      resetChallenge,
      message: 'OTP verified. You can now set a new password.',
    });
  } catch (error) {
    next(error);
  }
}

async function resendOtp(req, res, next) {
  try {
    const email = normalizeEmail(req.body.email);
    if (!email) {
      return genericSendResponse(res);
    }

    const customer = await findCustomer(email);
    if (customer) {
      const record = await latestOtp(email);
      const resendCount = record?.resendCount || 0;
      const cooldownActive =
        record &&
        new Date(record.resendAvailableAt).getTime() > Date.now();

      if (!cooldownActive && resendCount < OTP_MAX_RESENDS) {
        const { otp } = await createOtpRecord(customer, email, resendCount + 1);
        try {
          await sendPasswordResetOtpEmail({
            email,
            otp,
            name: customer.name,
          });
        } catch (error) {
          console.error('[Customer OTP] Resend email failed:', error.message);
          return res.status(503).json({
            success: false,
            message: 'Password reset email service is temporarily unavailable.',
          });
        }
      }
    }

    return genericSendResponse(res);
  } catch (error) {
    next(error);
  }
}

async function resetPasswordWithOtp(req, res, next) {
  try {
    const resetChallenge = String(req.body.resetChallenge || '');
    const password = String(req.body.password || '');
    const confirmPassword = String(req.body.confirmPassword || '');
    if (
      !resetChallenge ||
      password.length < 8 ||
      password !== confirmPassword
    ) {
      return res.status(400).json({
        success: false,
        message: 'A valid OTP verification challenge and matching 8-character password are required.',
      });
    }

    const challengeHash = hashValue(resetChallenge);
    let record;
    if (isMongoReady()) {
      record = await PasswordResetOtp.findOne({
        resetChallengeHash: challengeHash,
        resetChallengeUsedAt: null,
        resetChallengeExpiresAt: { $gt: new Date() },
      }).select('+resetChallengeHash');
    } else {
      const db = readDB();
      record = db.passwordResetOtps.find(
        (item) =>
          item.resetChallengeHash === challengeHash &&
          !item.resetChallengeUsedAt &&
          new Date(item.resetChallengeExpiresAt).getTime() > Date.now()
      );
    }

    if (!record) {
      return res.status(400).json({
        success: false,
        message: 'Password reset challenge is invalid or expired.',
      });
    }

    let customer;
    if (isMongoReady()) {
      customer = await Customer.findById(record.customer).select('+password +sessionVersion');
      if (!customer) {
        return res.status(400).json({ success: false, message: 'Customer account not found.' });
      }
      customer.password = password;
      customer.passwordResetToken = undefined;
      customer.passwordResetExpires = undefined;
      customer.sessionVersion = (customer.sessionVersion || 0) + 1;
      await customer.save();
      record.resetChallengeUsedAt = new Date();
      await record.save();
    } else {
      const db = readDB();
      customer = db.customers.find(
        (item) => item._id === record.customer || item.id === record.customer
      );
      if (!customer) {
        return res.status(400).json({ success: false, message: 'Customer account not found.' });
      }
      customer.password = await bcrypt.hash(password, 12);
      customer.passwordResetToken = undefined;
      customer.passwordResetExpires = undefined;
      customer.sessionVersion = (customer.sessionVersion || 0) + 1;
      const localRecord = db.passwordResetOtps.find(
        (item) => item._id === record._id || item.id === record.id
      );
      localRecord.resetChallengeUsedAt = new Date().toISOString();
      writeDB(db);
    }

    await recordActivity(
      customer._id || customer.id,
      'password-reset-otp',
      'Password reset using email OTP'
    );
    res.clearCookie('customer_token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.COOKIE_SAME_SITE || 'lax',
      path: '/',
    });
    return res.status(200).json({
      success: true,
      message: 'Password reset successfully. Please log in again.',
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  sendOtp,
  verifyOtp,
  resendOtp,
  resetPasswordWithOtp,
};
