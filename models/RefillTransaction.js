const mongoose = require('mongoose');

const refillTransactionSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  station_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Station',
    required: true
  },
  product_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  quantity_ml: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  utr: String,
  screenshot: String,
  paymentMethod: {
    type: String,
    enum: ['upi', 'card', 'wallet'],
    default: 'upi'
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'cancelled'],
    default: 'pending'
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  rejectionReason: String,
  plasticSaved: {
    type: Number,
    default: 0
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('RefillTransaction', refillTransactionSchema);
