const mongoose = require('mongoose');

const passwordResetOtpSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    otpHash: {
      type: String,
      required: true,
      select: false,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expireAfterSeconds: 0 },
    },
    attempts: {
      type: Number,
      default: 0,
    },
    resendCount: {
      type: Number,
      default: 1,
    },
    resendAvailableAt: {
      type: Date,
      required: true,
    },
    verifiedAt: {
      type: Date,
    },
    usedAt: {
      type: Date,
    },
    resetChallengeHash: {
      type: String,
      select: false,
    },
    resetChallengeExpiresAt: {
      type: Date,
    },
    resetChallengeUsedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

passwordResetOtpSchema.index({ customer: 1, createdAt: -1 });

module.exports = mongoose.model('PasswordResetOtp', passwordResetOtpSchema);
