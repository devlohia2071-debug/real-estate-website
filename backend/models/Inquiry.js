const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property',
      required: true
    },
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    to: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    subject: String,
    message: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'viewed', 'replied', 'closed'],
      default: 'pending'
    },
    responses: [{
      from: mongoose.Schema.Types.ObjectId,
      message: String,
      createdAt: Date
    }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Inquiry', inquirySchema);
