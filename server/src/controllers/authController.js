const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const { readDB, writeDB, isMongoReady } = require('../data/localStore');

const generateToken = (id) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('Server configuration error: JWT_SECRET is not defined.');
  }
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

// @desc    Auth admin & get token
// @route   POST /api/v1/auth/login
// @access  Public
const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password',
      });
    }

    const searchKey = String(email).trim().toLowerCase();

    if (!isMongoReady()) {
      const db = readDB();
      const localUser = db.users.find((u) => u.email.toLowerCase() === searchKey);
      if (!localUser || localUser.password !== password) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials. Please verify your Administrator ID and Password.',
        });
      }
      localUser.lastLogin = new Date().toISOString();
      writeDB(db);
      const token = generateToken(localUser._id);
      return res.status(200).json({
        success: true,
        token,
        user: {
          id: localUser._id,
          name: localUser.name,
          email: localUser.email,
          role: localUser.role,
        },
      });
    }

    const user = await User.findOne({ email: searchKey }).select('+password');

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Please verify your Administrator ID and Password.',
      });
    }

    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current logged in user
// @route   GET /api/v1/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    if (!isMongoReady()) {
      return res.status(200).json({
        success: true,
        user: req.user,
      });
    }
    const user = await User.findById(req.user.id);
    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  loginAdmin,
  getMe,
};
