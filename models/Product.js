const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  brand_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Brand',
    required: true
  },
  station_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Station',
    required: true
  },
  price_per_ml: {
    type: Number,
    required: true
  },
  stock_ml: {
    type: Number,
    required: true,
    default: 0
  },
  category: {
    type: String,
    enum: ['shampoo', 'detergent', 'cleaner', 'soap', 'other'],
    default: 'other'
  },
  description: String,
  isAvailable: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Product', productSchema);
