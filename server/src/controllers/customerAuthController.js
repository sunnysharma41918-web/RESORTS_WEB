const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const Customer = require('../models/Customer');
const CustomerActivity = require('../models/CustomerActivity');
const { readDB, writeDB, isMongoReady } = require('../data/localStore');
const { sendPasswordResetEmail } = require('../services/emailService');

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function generateToken(customer) {
  if (!process.env.JWT_SECRET) {
    throw new Error('Server configuration error: JWT_SECRET is not defined.');
  }
  return jwt.sign(
    {
      id: customer._id || customer.id,
      role: 'customer',
      sessionVersion: customer.sessionVersion ?? 0,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_CUSTOMER_EXPIRES_IN || '7d' }
  );
}

function setCustomerCookie(res, token) {
  const maxAgeDays = Number(process.env.JWT_COOKIE_EXPIRES_DAYS || 7);
  const sameSite = process.env.COOKIE_SAME_SITE || 'lax';
  res.cookie('customer_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite,
    maxAge: maxAgeDays * 24 * 60 * 60 * 1000,
    path: '/',
  });
}

function clearCustomerCookie(res) {
  res.clearCookie('customer_token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.COOKIE_SAME_SITE || 'lax',
    path: '/',
  });
}

function calculateProfileCompletion(customer) {
  const fields = [
    customer.name,
    customer.email,
    customer.mobile,
    customer.country,
    customer.address,
    customer.profilePicture,
  ];
  return Math.round(
    (fields.filter((value) => Boolean(String(value || '').trim())).length / fields.length) * 100
  );
}

function safeCustomer(customer) {
  if (!customer) return null;
  const plain =
    typeof customer.toObject === 'function'
      ? customer.toObject()
      : JSON.parse(JSON.stringify(customer));
  delete plain.password;
  delete plain.passwordResetToken;
  delete plain.passwordResetExpires;
  delete plain.sessionVersion;
  delete plain.__v;
  plain.id = plain.id || plain._id;
  plain.profileCompletion = calculateProfileCompletion(plain);
  return plain;
}

async function recordActivity(customerId, action, description, metadata = {}) {
  if (isMongoReady()) {
    await CustomerActivity.create({ customer: customerId, action, description, metadata });
    return;
  }
  const db = readDB();
  db.customerActivities.unshift({
    _id: `activity-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    customer: customerId,
    action,
    description,
    metadata,
    createdAt: new Date().toISOString(),
  });
  writeDB(db);
}

function validateRegistration({ name, email, mobile, password, confirmPassword, termsAccepted }) {
  if (!name || String(name).trim().length < 2) {
    return 'Please provide your full name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim())) {
    return 'Please provide a valid email address.';
  }
  if (!/^[+]?[\d\s-]{8,20}$/.test(String(mobile || '').trim())) {
    return 'Please provide a valid mobile number.';
  }
  if (!password || password.length < 8) {
    return 'Password must contain at least 8 characters.';
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match.';
  }
  if (!termsAccepted) {
    return 'Please accept the Terms and Privacy Policy.';
  }
  return null;
}

async function registerCustomer(req, res, next) {
  try {
    const { name, email, mobile, password, confirmPassword, country = '', termsAccepted } =
      req.body;
    const validationError = validateRegistration({
      name,
      email,
      mobile,
      password,
      confirmPassword,
      termsAccepted,
    });
    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const normalizedEmail = normalizeEmail(email);
    if (isMongoReady()) {
      const existing = await Customer.findOne({ email: normalizedEmail });
      if (existing) {
        return res.status(409).json({
          success: false,
          message: 'An account already exists for this email address.',
        });
      }

      const customer = await Customer.create({
        name: String(name).trim(),
        email: normalizedEmail,
        mobile: String(mobile).trim(),
        password,
        country: String(country).trim(),
        termsAcceptedAt: new Date(),
        authProvider: 'email',
      });
      await recordActivity(customer._id, 'account-created', 'Customer account created');
      const token = generateToken(customer);
      setCustomerCookie(res, token);
      return res.status(201).json({
        success: true,
        customer: safeCustomer(customer),
      });
    }

    const db = readDB();
    if (db.customers.some((item) => normalizeEmail(item.email) === normalizedEmail)) {
      return res.status(409).json({
        success: false,
        message: 'An account already exists for this email address.',
      });
    }
    const id = `customer-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const customer = {
      _id: id,
      id,
      name: String(name).trim(),
      email: normalizedEmail,
      mobile: String(mobile).trim(),
      password: await bcrypt.hash(password, 12),
      country: String(country).trim(),
      address: '',
      profilePicture: '',
      googleId: '',
      authProvider: 'email',
      emailVerified: false,
      termsAcceptedAt: new Date().toISOString(),
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    db.customers.unshift(customer);
    writeDB(db);
    await recordActivity(id, 'account-created', 'Customer account created');
    const token = generateToken(customer);
    setCustomerCookie(res, token);
    return res.status(201).json({ success: true, customer: safeCustomer(customer) });
  } catch (error) {
    next(error);
  }
}

async function loginCustomer(req, res, next) {
  try {
    const email = normalizeEmail(req.body.email);
    const password = String(req.body.password || '');
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password.',
      });
    }

    let customer;
    if (isMongoReady()) {
      customer = await Customer.findOne({ email }).select('+password');
      if (!customer || !(await customer.matchPassword(password))) {
        return res.status(401).json({ success: false, message: 'Invalid email or password.' });
      }
      customer.lastLogin = new Date();
      await customer.save({ validateBeforeSave: false });
    } else {
      const db = readDB();
      customer = db.customers.find((item) => normalizeEmail(item.email) === email);
      if (
        !customer ||
        !customer.password ||
        !(await bcrypt.compare(password, customer.password))
      ) {
        return res.status(401).json({ success: false, message: 'Invalid email or password.' });
      }
      customer.lastLogin = new Date().toISOString();
      writeDB(db);
    }

    await recordActivity(customer._id || customer.id, 'login', 'Customer logged in');
    const token = generateToken(customer);
    setCustomerCookie(res, token);
    return res.status(200).json({ success: true, customer: safeCustomer(customer) });
  } catch (error) {
    next(error);
  }
}

async function googleCustomer(req, res, next) {
  try {
    const credential = String(req.body.credential || '');
    if (!credential) {
      return res.status(400).json({ success: false, message: 'Google credential is required.' });
    }
    if (!process.env.GOOGLE_CLIENT_ID) {
      return res.status(503).json({
        success: false,
        message: 'Google authentication is not configured on the server.',
      });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    if (!payload?.email_verified || !payload.email) {
      return res.status(401).json({
        success: false,
        message: 'Google account email could not be verified.',
      });
    }

    const email = normalizeEmail(payload.email);
    let customer;
    let isNew = false;
    if (isMongoReady()) {
      customer = await Customer.findOne({ email });
      if (!customer) {
        isNew = true;
        customer = await Customer.create({
          name: payload.name || email.split('@')[0],
          email,
          googleId: payload.sub,
          authProvider: 'google',
          emailVerified: true,
          profilePicture: payload.picture || '',
          termsAcceptedAt: new Date(),
        });
      } else if (!customer.googleId) {
        customer.googleId = payload.sub;
        customer.authProvider = customer.password ? customer.authProvider : 'google';
        customer.emailVerified = true;
        if (!customer.profilePicture && payload.picture) customer.profilePicture = payload.picture;
        await customer.save({ validateBeforeSave: false });
      }
      customer.lastLogin = new Date();
      await customer.save({ validateBeforeSave: false });
    } else {
      const db = readDB();
      customer = db.customers.find((item) => normalizeEmail(item.email) === email);
      if (!customer) {
        isNew = true;
        const id = `customer-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        customer = {
          _id: id,
          id,
          name: payload.name || email.split('@')[0],
          email,
          mobile: '',
          password: '',
          country: '',
          address: '',
          profilePicture: payload.picture || '',
          googleId: payload.sub,
          authProvider: 'google',
          emailVerified: true,
          termsAcceptedAt: new Date().toISOString(),
          isActive: true,
          createdAt: new Date().toISOString(),
        };
        db.customers.unshift(customer);
      } else {
        customer.googleId = customer.googleId || payload.sub;
        customer.emailVerified = true;
        if (!customer.profilePicture && payload.picture) customer.profilePicture = payload.picture;
      }
      customer.lastLogin = new Date().toISOString();
      writeDB(db);
    }

    await recordActivity(
      customer._id || customer.id,
      isNew ? 'google-account-created' : 'google-login',
      isNew ? 'Customer account created with Google' : 'Customer logged in with Google'
    );
    const token = generateToken(customer);
    setCustomerCookie(res, token);
    return res.status(200).json({ success: true, customer: safeCustomer(customer) });
  } catch (error) {
    if (error.message?.includes('Token used too late') || error.message?.includes('invalid_token')) {
      return res.status(401).json({ success: false, message: 'Google credential is invalid or expired.' });
    }
    next(error);
  }
}

async function getCustomerMe(req, res) {
  return res.status(200).json({ success: true, customer: safeCustomer(req.customer) });
}

async function logoutCustomer(req, res) {
  clearCustomerCookie(res);
  return res.status(200).json({ success: true, message: 'Logged out successfully.' });
}

async function forgotCustomerPassword(req, res, next) {
  try {
    const email = normalizeEmail(req.body.email);
    if (!email) {
      return res.status(400).json({ success: false, message: 'Please provide your email address.' });
    }

    let customer;
    if (isMongoReady()) {
      customer = await Customer.findOne({ email }).select('+passwordResetToken +passwordResetExpires');
    } else {
      const db = readDB();
      customer = db.customers.find((item) => normalizeEmail(item.email) === email);
    }

    if (customer) {
      const rawToken = crypto.randomBytes(32).toString('hex');
      const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');
      const expires = new Date(Date.now() + 30 * 60 * 1000);

      if (isMongoReady()) {
        customer.passwordResetToken = hashedToken;
        customer.passwordResetExpires = expires;
        await customer.save({ validateBeforeSave: false });
      } else {
        const db = readDB();
        const localCustomer = db.customers.find((item) => normalizeEmail(item.email) === email);
        localCustomer.passwordResetToken = hashedToken;
        localCustomer.passwordResetExpires = expires.toISOString();
        writeDB(db);
      }

      const clientUrl = (process.env.CLIENT_URL || 'http://localhost:3001').replace(/\/+$/, '');
      const resetUrl = `${clientUrl}/account/reset-password/${rawToken}`;
      try {
        await sendPasswordResetEmail({
          email,
          resetUrl,
          name: customer.name,
        });
      } catch (error) {
        if (process.env.NODE_ENV === 'production') throw error;
        console.warn('[Customer Auth] SMTP unavailable:', error.message);
      }

      if (process.env.NODE_ENV !== 'production') {
        return res.status(200).json({
          success: true,
          message: 'If the account exists, a reset link has been sent.',
          resetUrl,
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: 'If the account exists, a reset link has been sent.',
    });
  } catch (error) {
    next(error);
  }
}

async function resetCustomerPassword(req, res, next) {
  try {
    const token = String(req.body.token || req.params.token || '');
    const password = String(req.body.password || '');
    const confirmPassword = String(req.body.confirmPassword || '');
    if (!token || password.length < 8 || password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'A valid reset token and matching 8-character password are required.',
      });
    }

    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    let customer;
    if (isMongoReady()) {
      customer = await Customer.findOne({
        passwordResetToken: hashedToken,
        passwordResetExpires: { $gt: new Date() },
      }).select('+password +passwordResetToken +passwordResetExpires');
    } else {
      const db = readDB();
      customer = db.customers.find(
        (item) =>
          item.passwordResetToken === hashedToken &&
          new Date(item.passwordResetExpires).getTime() > Date.now()
      );
    }

    if (!customer) {
      return res.status(400).json({
        success: false,
        message: 'Reset link is invalid or expired.',
      });
    }

    if (isMongoReady()) {
      customer.password = password;
      customer.passwordResetToken = undefined;
      customer.passwordResetExpires = undefined;
      await customer.save();
    } else {
      const db = readDB();
      const localCustomer = db.customers.find(
        (item) => item._id === customer._id || item.id === customer.id
      );
      localCustomer.password = await bcrypt.hash(password, 12);
      delete localCustomer.passwordResetToken;
      delete localCustomer.passwordResetExpires;
      writeDB(db);
    }

    await recordActivity(
      customer._id || customer.id,
      'password-reset',
      'Customer password reset successfully'
    );
    return res.status(200).json({
      success: true,
      message: 'Password reset successfully. You can now log in.',
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  registerCustomer,
  loginCustomer,
  googleCustomer,
  getCustomerMe,
  logoutCustomer,
  forgotCustomerPassword,
  resetCustomerPassword,
};
