const Notification = require('../models/Notification');
const { readDB, writeDB, isMongoReady } = require('../data/localStore');

function customerId(customer) {
  return customer._id || customer.id;
}

async function getCustomerNotifications(req, res, next) {
  try {
    const id = customerId(req.customer);
    let notifications;
    if (isMongoReady()) {
      notifications = await Notification.find({ customer: id }).sort({ createdAt: -1 }).limit(100);
    } else {
      const db = readDB();
      notifications = db.notifications
        .filter((item) => item.customer === id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 100);
    }
    return res.status(200).json({
      success: true,
      count: notifications.length,
      unreadCount: notifications.filter((item) => !item.read).length,
      data: notifications,
    });
  } catch (error) {
    next(error);
  }
}

async function markCustomerNotificationRead(req, res, next) {
  try {
    const id = customerId(req.customer);
    if (isMongoReady()) {
      const notification = await Notification.findOneAndUpdate(
        { _id: req.params.id, customer: id },
        { read: true },
        { new: true }
      );
      if (!notification) {
        return res.status(404).json({ success: false, message: 'Notification not found.' });
      }
      return res.status(200).json({ success: true, data: notification });
    }

    const db = readDB();
    const notification = db.notifications.find(
      (item) =>
        item.customer === id &&
        (item._id === req.params.id || item.id === req.params.id)
    );
    if (!notification) {
      return res.status(404).json({ success: false, message: 'Notification not found.' });
    }
    notification.read = true;
    writeDB(db);
    return res.status(200).json({ success: true, data: notification });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getCustomerNotifications,
  markCustomerNotificationRead,
};
