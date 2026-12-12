const mongoose = require('mongoose');

const supportTicketSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
      index: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
      maxlength: 180,
    },
    category: {
      type: String,
      enum: ['general', 'booking', 'payment', 'inquiry', 'technical'],
      default: 'general',
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 3000,
    },
    status: {
      type: String,
      enum: ['open', 'in-progress', 'resolved', 'closed'],
      default: 'open',
      index: true,
    },
    adminResponse: {
      type: String,
      trim: true,
      default: '',
      maxlength: 3000,
    },
  },
  {
    timestamps: true,
  }
);

supportTicketSchema.virtual('id').get(function () {
  return this._id.toHexString();
});

supportTicketSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('SupportTicket', supportTicketSchema);
