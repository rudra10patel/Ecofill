const localDb = require('../localDb');

// Get pending refill requests for operator
const getPendingRequests = async (req, res) => {
  try {
    const requests = localDb.find('transactions', { status: 'pending' });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Approve refill request
const approveRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const operator_id = req.user.id;

    const transaction = localDb.findById('transactions', requestId);
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    // Deduct from inventory
    const product = localDb.findById('products', transaction.product_id);
    if (product) {
      product.stock_ml -= transaction.quantity_ml;
      localDb.updateById('products', product._id, product);
    }

    // Update transaction
    const updated = localDb.updateById('transactions', requestId, { 
      status: 'approved',
      approvedBy: operator_id,
      updatedAt: new Date().toISOString()
    });

    // Update user stats
    const user = localDb.findById('users', transaction.user_id);
    if (user) {
      user.totalRefills = (user.totalRefills || 0) + 1;
      user.totalSpent = (user.totalSpent || 0) + transaction.price;
      user.plasticSaved = (user.plasticSaved || 0) + (transaction.quantity_ml * 0.0005);
      localDb.updateById('users', user._id, user);
    }

    // Update station stats
    const station = localDb.findById('stations', transaction.station_id);
    if (station) {
      station.totalSales = (station.totalSales || 0) + transaction.price;
      station.totalRefills = (station.totalRefills || 0) + 1;
      localDb.updateById('stations', station._id, station);
    }

    res.json({
      message: 'Request approved',
      transaction: updated
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Reject refill request
const rejectRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { reason } = req.body;

    const transaction = localDb.updateById('transactions', requestId, { 
      status: 'rejected',
      rejectionReason: reason
    });

    res.json({
      message: 'Request rejected',
      transaction
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get operator dashboard
const getOperatorDashboard = async (req, res) => {
  try {
    const all_transactions = localDb.getAll('transactions');
    
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    
    const todayRequests = all_transactions.filter(t => {
      const tDate = new Date(t.createdAt);
      return tDate >= todayStart && t.status === 'approved';
    });

    const todaySales = todayRequests.reduce((sum, t) => sum + t.price, 0);
    const pendingApprovals = all_transactions.filter(t => t.status === 'pending').length;

    const products = localDb.getAll('products');
    const inventorySummary = products.reduce((sum, p) => sum + p.stock_ml, 0);

    res.json({
      todaySales,
      pendingApprovals,
      inventorySummary,
      products: products.map(p => ({
        id: p._id,
        name: p.name,
        stock: p.stock_ml,
        price: p.price_per_ml
      }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get transaction logs
const getTransactionLogs = async (req, res) => {
  try {
    const transactions = localDb.getAll('transactions').slice(-100).reverse();
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add/Edit product
const manageProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const { name, brand_id, price_per_ml, stock_ml, description } = req.body;

    if (productId) {
      // Update existing
      const product = localDb.updateById('products', productId, { 
        name, brand_id, price_per_ml, stock_ml, description,
        updatedAt: new Date().toISOString()
      });
      res.json({ message: 'Product updated', product });
    } else {
      // Create new
      const product = localDb.create('products', {
        name,
        brand_id,
        station_id: 'st_1',
        price_per_ml,
        stock_ml,
        description,
        isAvailable: true
      });
      res.status(201).json({ message: 'Product created', product });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getPendingRequests,
  approveRequest,
  rejectRequest,
  getOperatorDashboard,
  getTransactionLogs,
  manageProduct
};
