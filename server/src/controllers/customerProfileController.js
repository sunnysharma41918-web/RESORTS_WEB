const bcrypt = require('bcryptjs');
const Customer = require('../models/Customer');
const CustomerActivity = require('../models/CustomerActivity');
const { readDB, writeDB, isMongoReady } = require('../data/localStore');

function safeCustomer(customer) {
  const plain =
    typeof customer.toObject === 'function'
      ? customer.toObject()
      : JSON.parse(JSON.stringify(customer));
  delete plain.password;
  delete plain.passwordResetToken;
  delete plain.passwordResetExpires;
  delete plain.sessionVersion;
  delete plain.__v;
  const fields = [
    plain.name,
    plain.email,
    plain.mobile,
    plain.country,
    plain.address,
    plain.profilePicture,
  ];
  plain.profileCompletion = Math.round(
    (fields.filter((value) => Boolean(String(value || '').trim())).length / fields.length) * 100
  );
  plain.id = plain.id || plain._id;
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

async function getCustomerProfile(req, res) {
  return res.status(200).json({
    success: true,
    customer: safeCustomer(req.customer),
  });
}

async function updateCustomerProfile(req, res, next) {
  try {
    const allowed = ['name', 'mobile', 'country', 'address', 'profilePicture'];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = String(req.body[key]).trim();
    }

    if (updates.name !== undefined && updates.name.length < 2) {
      return res.status(400).json({ success: false, message: 'Name must contain at least 2 characters.' });
    }
    if (
      updates.mobile !== undefined &&
      updates.mobile &&
      !/^[+]?[\d\s-]{8,20}$/.test(updates.mobile)
    ) {
      return res.status(400).json({ success: false, message: 'Please provide a valid mobile number.' });
    }
    if (updates.address !== undefined && updates.address.length > 500) {
      return res.status(400).json({ success: false, message: 'Address is too long.' });
    }

    let customer;
    if (isMongoReady()) {
      customer = await Customer.findById(req.customer._id);
      Object.assign(customer, updates);
      await customer.save();
    } else {
      const db = readDB();
      customer = db.customers.find(
        (item) => item._id === req.customer._id || item.id === req.customer.id
      );
      if (!customer) {
        return res.status(404).json({ success: false, message: 'Customer not found.' });
      }
      Object.assign(customer, updates);
      writeDB(db);
    }

    await recordActivity(
      req.customer._id || req.customer.id,
      'profile-updated',
      'Customer profile updated'
    );
    return res.status(200).json({
      success: true,
      customer: safeCustomer(customer),
    });
  } catch (error) {
    next(error);
  }
}

async function changeCustomerPassword(req, res, next) {
  try {
    const currentPassword = String(req.body.currentPassword || '');
    const newPassword = String(req.body.newPassword || '');
    const confirmPassword = String(req.body.confirmPassword || '');

    if (newPassword.length < 8 || newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'New password must contain at least 8 characters and match confirmation.',
      });
    }

    let customer;
    if (isMongoReady()) {
      customer = await Customer.findById(req.customer._id).select('+password');
      if (customer.password && !currentPassword) {
        return res.status(400).json({
          success: false,
          message: 'Current password is required.',
        });
      }
      if (customer.password && !(await customer.matchPassword(currentPassword))) {
        return res.status(401).json({ success: false, message: 'Current password is incorrect.' });
      }
      customer.password = newPassword;
      await customer.save();
    } else {
      const db = readDB();
      customer = db.customers.find(
        (item) => item._id === req.customer._id || item.id === req.customer.id
      );
      if (!customer) {
        return res.status(404).json({ success: false, message: 'Customer not found.' });
      }
      if (customer.password && !currentPassword) {
        return res.status(400).json({
          success: false,
          message: 'Current password is required.',
        });
      }
      if (customer.password && !(await bcrypt.compare(currentPassword, customer.password))) {
        return res.status(401).json({ success: false, message: 'Current password is incorrect.' });
      }
      customer.password = await bcrypt.hash(newPassword, 12);
      writeDB(db);
    }

    await recordActivity(
      req.customer._id || req.customer.id,
      'password-changed',
      'Customer password changed'
    );
    return res.status(200).json({
      success: true,
      message: 'Password changed successfully.',
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getCustomerProfile,
  updateCustomerProfile,
  changeCustomerPassword,
};
