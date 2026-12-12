const jwt = require('jsonwebtoken');
const Customer = require('../models/Customer');
const { readDB, isMongoReady } = require('../data/localStore');

function getRequestToken(req) {
  if (req.cookies?.customer_token) return req.cookies.customer_token;
  if (req.headers.authorization?.startsWith('Bearer ')) {
    return req.headers.authorization.split(' ')[1];
  }
  return null;
}

async function resolveCustomer(req) {
  const token = getRequestToken(req);
  if (!token) return null;
  if (!process.env.JWT_SECRET) {
    const error = new Error('Server configuration error: JWT_SECRET is not defined.');
    error.statusCode = 500;
    throw error;
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  if (decoded.role !== 'customer') return null;

  if (isMongoReady()) {
    const customer = await Customer.findById(decoded.id).select('-password +sessionVersion');
    if (!customer) return null;
    const tokenVersion = decoded.sessionVersion ?? 0;
    if (customer.sessionVersion !== tokenVersion) return null;
    return customer;
  }

  const db = readDB();
  const customer = db.customers?.find(
    (item) => item._id === decoded.id || item.id === decoded.id
  );
  if (!customer || customer.isActive === false) return null;
  const tokenVersion = decoded.sessionVersion ?? 0;
  if ((customer.sessionVersion ?? 0) !== tokenVersion) return null;
  const {
    password: _password,
    passwordResetToken: _reset,
    sessionVersion: _sessionVersion,
    ...safeCustomer
  } = customer;
  return safeCustomer;
}

const protectCustomer = async (req, res, next) => {
  try {
    const customer = await resolveCustomer(req);
    if (!customer) {
      return res.status(401).json({
        success: false,
        message: 'Customer authentication required',
      });
    }
    req.customer = customer;
    next();
  } catch (error) {
    return res.status(error.statusCode || 401).json({
      success: false,
      message: error.statusCode === 500 ? error.message : 'Invalid or expired customer session',
    });
  }
};

const optionalProtectCustomer = async (req, _res, next) => {
  try {
    req.customer = await resolveCustomer(req);
  } catch (_error) {
    req.customer = null;
  }
  next();
};

module.exports = {
  protectCustomer,
  optionalProtectCustomer,
  resolveCustomer,
};
