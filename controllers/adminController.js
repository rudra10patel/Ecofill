const localDb = require('../localDb');

// Create brand
const createBrand = async (req, res) => {
  try {
    const { name, description, category } = req.body;

    const brand = localDb.create('brands', {
      name,
      description,
      category,
      isApproved: true
    });

    res.status(201).json({ message: 'Brand created', brand });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all brands
const getBrands = async (req, res) => {
  try {
    const brands = localDb.getAll('brands');
    res.json(brands);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Approve station
const approveStation = async (req, res) => {
  try {
    const { stationId } = req.params;

    const station = localDb.updateById('stations', stationId, { 
      isApproved: true, 
      updatedAt: new Date().toISOString()
    });

    res.json({ message: 'Station approved', station });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get analytics
const getAnalytics = async (req, res) => {
  try {
    const transactions = localDb.getAll('transactions');
    const users = localDb.getAll('users');
    const stations = localDb.getAll('stations');

    const approvedTransactions = transactions.filter(t => t.status === 'approved');
    
    const totalRefills = approvedTransactions.length;
    const totalRevenue = approvedTransactions.reduce((sum, t) => sum + t.price, 0);
    const totalUsers = users.filter(u => u.role === 'customer').length;
    const totalStations = stations.filter(s => s.isApproved).length;
    const plasticSaved = approvedTransactions.reduce((sum, t) => sum + (t.quantity_ml * 0.0005), 0);

    res.json({
      totalRefills,
      totalRevenue,
      totalUsers,
      totalStations,
      plasticSaved: Math.round(plasticSaved * 1000) / 1000
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get pending stations
const getPendingStations = async (req, res) => {
  try {
    const stations = localDb.find('stations', { isApproved: false });
    res.json(stations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createBrand,
  getBrands,
  approveStation,
  getAnalytics,
  getPendingStations
};
