const express = require('express');
const router = express.Router();
const { authMiddleware, roleCheck } = require('../middleware/auth');
const {
  createRefillRequest,
  getRefillHistory,
  updateRefillPayment,
  getUserStats
} = require('../controllers/refillController');

router.post('/request', authMiddleware, roleCheck(['customer']), createRefillRequest);
router.get('/history', authMiddleware, roleCheck(['customer']), getRefillHistory);
router.patch('/:transactionId/payment', authMiddleware, roleCheck(['customer']), updateRefillPayment);
router.get('/stats', authMiddleware, roleCheck(['customer']), getUserStats);

module.exports = router;
