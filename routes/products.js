const express = require('express');
const router = express.Router();
const { getStations, getProducts, getProduct, searchProducts } = require('../controllers/productController');

router.get('/stations', getStations);
router.get('/search', searchProducts);
router.get('/:stationId/products', getProducts);
router.get('/product/:productId', getProduct);

module.exports = router;
