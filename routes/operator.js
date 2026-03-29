const express = require('express');
const router = express.Router();
const { authMiddleware, roleCheck } = require('../middleware/auth');
const {
  getPendingRequests,
  approveRequest,
  rejectRequest,
  getOperatorDashboard,
  getTransactionLogs,
  manageProduct
} = require('../controllers/operatorController');

router.get('/dashboard', authMiddleware, roleCheck(['operator']), getOperatorDashboard);
router.get('/requests', authMiddleware, roleCheck(['operator']), getPendingRequests);
router.post('/requests/:requestId/approve', authMiddleware, roleCheck(['operator']), approveRequest);
router.post('/requests/:requestId/reject', authMiddleware, roleCheck(['operator']), rejectRequest);
router.get('/logs', authMiddleware, roleCheck(['operator']), getTransactionLogs);
router.post('/products/:productId?', authMiddleware, roleCheck(['operator']), manageProduct);

module.exports = router;
