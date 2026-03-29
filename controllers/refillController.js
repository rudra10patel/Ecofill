const localDb = require('../localDb');

// Create refill request
const createRefillRequest = async (req, res) => {
  try {
    const { product_id, station_id, quantity_ml } = req.body;
    const user_id = req.user.id;

    if (!product_id || !station_id || !quantity_ml) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Get product details
    const product = localDb.findById('products', product_id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.stock_ml < quantity_ml) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    const price = product.price_per_ml * quantity_ml;

    // Create transaction
    const transaction = localDb.create('transactions', {
      user_id,
      station_id,
      product_id,
      quantity_ml,
      price,
      status: 'pending',
      paymentStatus: 'pending',
      createdAt: new Date().toISOString()
    });

    res.status(201).json({
      message: 'Refill request created',
      transaction: transaction
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user refill history
const getRefillHistory = async (req, res) => {
  try {
    const user_id = req.user.id;

    const transactions = localDb.find('transactions', { user_id }).reverse();

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update refill status (with payment)
const updateRefillPayment = async (req, res) => {
  try {
    const { transactionId } = req.params;
    const { utr, paymentMethod } = req.body;

    const transaction = localDb.updateById('transactions', transactionId, {
      utr,
      paymentMethod,
      paymentStatus: 'pending'
    });

    res.json({
      message: 'Payment submitted for approval',
      transaction
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user dashboard stats
const getUserStats = async (req, res) => {
  try {
    const user_id = req.user.id;
    const user = localDb.findById('users', user_id);

    const transactions = localDb.find('transactions', { user_id });
    const completedTransactions = transactions.filter(t => t.status === 'completed');
    
    const totalRefills = completedTransactions.length;
    const totalSpent = completedTransactions.reduce((sum, t) => sum + t.price, 0);

    res.json({
      totalRefills: user?.totalRefills || totalRefills,
      totalSpent: user?.totalSpent || totalSpent,
      plasticSaved: user?.plasticSaved || 0,
      subscriptionActive: user?.subscriptionActive || false
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createRefillRequest,
  getRefillHistory,
  updateRefillPayment,
  getUserStats
};
