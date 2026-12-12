const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
      index: true,
    },
    inquiry: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Inquiry',
    },
    resortName: {
      type: String,
      required: true,
      trim: true,
    },
    destination: {
      type: String,
      trim: true,
      default: '',
    },
    checkIn: {
      type: Date,
    },
    checkOut: {
      type: Date,
    },
    guests: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
      index: true,
    },
    paymentStatus: {
      type: String,
      enum: ['not-applicable', 'unpaid', 'pending', 'paid', 'refunded'],
      default: 'not-applicable',
    },
    details: {
      type: String,
      trim: true,
      default: '',
      maxlength: 3000,
    },
    adminNotes: {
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

bookingSchema.virtual('id').get(function () {
  return this._id.toHexString();
});

bookingSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Booking', bookingSchema);
