const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      index: true,
    },
    guestName: {
      type: String,
      required: [true, 'Please provide the guest or host name'],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      default: '',
    },
    phone: {
      type: String,
      required: [true, 'Please provide a valid phone or WhatsApp number'],
      trim: true,
    },
    property: {
      type: String,
      default: 'Celebration Booking',
      trim: true,
    },
    inquiryType: {
      type: String,
      trim: true,
      default: 'Stay Inquiry',
    },
    budget: {
      type: String,
      default: 'Custom Quote',
      trim: true,
    },
    city: {
      type: String,
      default: 'India',
      trim: true,
    },
    guestCount: {
      type: String,
      default: '',
      trim: true,
    },
    roomCount: {
      type: String,
      default: '',
      trim: true,
    },
    eventDuration: {
      type: String,
      default: '',
      trim: true,
    },
    eventDate: {
      type: String,
      default: '',
      trim: true,
    },
    preferredContact: {
      type: String,
      default: 'WhatsApp Priority',
      trim: true,
    },
    message: {
      type: String,
      default: '',
      trim: true,
    },
    status: {
      type: String,
      enum: [
        'submitted',
        'under-review',
        'contacted',
        'quotation-sent',
        'confirmed',
        'closed',
        'new',
        'in-progress',
        'resolved',
      ],
      default: 'submitted',
    },
    notes: {
      type: String,
      default: '',
    },
    adminNotes: {
      type: String,
      default: '',
      maxlength: 3000,
    },
    customerResponse: {
      type: String,
      default: '',
      maxlength: 3000,
    },
    source: {
      type: String,
      enum: ['website', 'chatbot', 'direct', 'admin'],
      default: 'website',
    },
    destination: {
      type: String,
      default: '',
      trim: true,
    },
    travellers: {
      type: String,
      default: '',
      trim: true,
    },
    language: {
      type: String,
      default: 'en',
      trim: true,
    },
    conversationSummary: {
      type: String,
      default: '',
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

inquirySchema.index({ customer: 1, createdAt: -1 });

// Virtual id for frontend compatibility
inquirySchema.virtual('id').get(function () {
  return this._id.toHexString();
});

inquirySchema.set('toJSON', {
  virtuals: true,
});

module.exports = mongoose.model('Inquiry', inquirySchema);
