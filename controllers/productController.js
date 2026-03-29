const localDb = require('../localDb');

// Get all stations
const getStations = async (req, res) => {
  try {
    const stations = localDb.find('stations', { isApproved: true });
    res.json(stations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get products by station
const getProducts = async (req, res) => {
  try {
    const { stationId } = req.params;
    const products = localDb.find('products', { station_id: stationId, isAvailable: true });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get product details
const getProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const product = localDb.findById('products', productId);
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Search products
const searchProducts = async (req, res) => {
  try {
    const { query, category } = req.query;
    let products = localDb.getAll('products');

    if (query) {
      products = products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (category) {
      products = products.filter(p => p.category === category);
    }

    res.json(products.slice(0, 20));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getStations,
  getProducts,
  getProduct,
  searchProducts
};
