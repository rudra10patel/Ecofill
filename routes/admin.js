const express = require('express');
const router = express.Router();
const { authMiddleware, roleCheck } = require('../middleware/auth');
const {
  createBrand,
  getBrands,
  approveStation,
  getAnalytics,
  getPendingStations
} = require('../controllers/adminController');

router.post('/brands', authMiddleware, roleCheck(['admin']), createBrand);
router.get('/brands', getBrands);
router.post('/stations/:stationId/approve', authMiddleware, roleCheck(['admin']), approveStation);
router.get('/analytics', authMiddleware, roleCheck(['admin']), getAnalytics);
router.get('/pending-stations', authMiddleware, roleCheck(['admin']), getPendingStations);

module.exports = router;
