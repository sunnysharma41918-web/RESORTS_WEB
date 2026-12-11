const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { readDB, isMongoReady } = require('../data/localStore');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      if (!process.env.JWT_SECRET) {
        return res.status(500).json({
          success: false,
          message: 'Server configuration error: JWT_SECRET is not defined.',
        });
      }
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (isMongoReady()) {
        req.user = await User.findById(decoded.id).select('-password');
      } else {
        const db = readDB();
        const found = db.users.find((u) => u._id === decoded.id || u.id === decoded.id);
        if (found) {
          const { password: _p, ...safeUser } = found;
          req.user = safeUser;
        }
      }
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Not authorized, user account no longer exists',
        });
      }
      return next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, invalid or expired token',
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, no session token provided',
    });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `User role '${req.user?.role}' is not authorized to access this resource`,
      });
    }
    next();
  };
};

module.exports = { protect, authorize };
