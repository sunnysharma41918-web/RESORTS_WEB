const Notification = require('../models/Notification');
const { readDB, writeDB, isMongoReady } = require('../data/localStore');

async function createCustomerNotification({
  customer,
  type = 'announcement',
  title,
  message,
  link = '',
  metadata = {},
}) {
  const customerId = customer?._id || customer?.id || customer;
  if (!customerId || !title || !message) return null;

  if (isMongoReady()) {
    return Notification.create({
      customer: customerId,
      type,
      title,
      message,
      link,
      metadata,
    });
  }

  const db = readDB();
  const notification = {
    _id: `notification-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    id: `notification-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    customer: customerId,
    type,
    title,
    message,
    link,
    metadata,
    read: false,
    createdAt: new Date().toISOString(),
  };
  db.notifications.unshift(notification);
  writeDB(db);
  return notification;
}

module.exports = { createCustomerNotification };
