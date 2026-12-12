const SupportTicket = require('../models/SupportTicket');
const { readDB, writeDB, isMongoReady } = require('../data/localStore');
const { createCustomerNotification } = require('../services/notificationService');

function customerId(customer) {
  return customer._id || customer.id;
}

async function getCustomerSupportTickets(req, res, next) {
  try {
    const id = customerId(req.customer);
    let tickets;
    if (isMongoReady()) {
      tickets = await SupportTicket.find({ customer: id }).sort({ createdAt: -1 });
    } else {
      const db = readDB();
      tickets = db.supportTickets
        .filter((item) => item.customer === id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return res.status(200).json({ success: true, count: tickets.length, data: tickets });
  } catch (error) {
    next(error);
  }
}

async function createCustomerSupportTicket(req, res, next) {
  try {
    const subject = String(req.body.subject || '').trim();
    const message = String(req.body.message || '').trim();
    const category = String(req.body.category || 'general');
    if (subject.length < 3 || message.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a subject and a detailed support message.',
      });
    }
    const allowedCategories = ['general', 'booking', 'payment', 'inquiry', 'technical'];
    if (!allowedCategories.includes(category)) {
      return res.status(400).json({ success: false, message: 'Invalid support category.' });
    }

    const id = customerId(req.customer);
    let ticket;
    if (isMongoReady()) {
      ticket = await SupportTicket.create({
        customer: id,
        subject,
        category,
        message,
      });
    } else {
      const db = readDB();
      const ticketId = `support-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      ticket = {
        _id: ticketId,
        id: ticketId,
        customer: id,
        subject,
        category,
        message,
        status: 'open',
        adminResponse: '',
        createdAt: new Date().toISOString(),
      };
      db.supportTickets.unshift(ticket);
      writeDB(db);
    }

    await createCustomerNotification({
      customer: id,
      type: 'support',
      title: 'Support request received',
      message: `Your support request "${subject}" has been received.`,
      link: '/account/dashboard/support',
      metadata: { supportTicketId: ticket._id || ticket.id },
    });
    return res.status(201).json({ success: true, data: ticket });
  } catch (error) {
    next(error);
  }
}

async function getAdminSupportTickets(req, res, next) {
  try {
    let tickets;
    if (isMongoReady()) {
      tickets = await SupportTicket.find()
        .populate('customer', 'name email mobile')
        .sort({ createdAt: -1 });
    } else {
      const db = readDB();
      tickets = db.supportTickets
        .map((ticket) => ({
          ...ticket,
          customer: db.customers.find(
            (customer) =>
              customer._id === ticket.customer || customer.id === ticket.customer
          ),
        }))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return res.status(200).json({ success: true, count: tickets.length, data: tickets });
  } catch (error) {
    next(error);
  }
}

async function updateAdminSupportTicket(req, res, next) {
  try {
    const { status, adminResponse } = req.body;
    const allowedStatuses = ['open', 'in-progress', 'resolved', 'closed'];
    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid support status.' });
    }

    let ticket;
    if (isMongoReady()) {
      ticket = await SupportTicket.findById(req.params.id);
      if (!ticket) {
        return res.status(404).json({ success: false, message: 'Support ticket not found.' });
      }
      if (status) ticket.status = status;
      if (adminResponse !== undefined) ticket.adminResponse = adminResponse;
      await ticket.save();
    } else {
      const db = readDB();
      ticket = db.supportTickets.find(
        (item) => item._id === req.params.id || item.id === req.params.id
      );
      if (!ticket) {
        return res.status(404).json({ success: false, message: 'Support ticket not found.' });
      }
      if (status) ticket.status = status;
      if (adminResponse !== undefined) ticket.adminResponse = adminResponse;
      writeDB(db);
    }

    await createCustomerNotification({
      customer: ticket.customer,
      type: 'support',
      title: 'Support ticket updated',
      message: `Your support ticket is now ${ticket.status}.`,
      link: '/account/dashboard/support',
      metadata: { supportTicketId: ticket._id || ticket.id, status: ticket.status },
    });
    return res.status(200).json({ success: true, data: ticket });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getCustomerSupportTickets,
  createCustomerSupportTicket,
  getAdminSupportTickets,
  updateAdminSupportTicket,
};
