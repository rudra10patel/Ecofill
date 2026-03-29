const express = require('express');
const router = express.Router();
const { signup, login, getCurrentUser } = require('../controllers/localAuthController');
const { authMiddleware } = require('../middleware/auth');

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', authMiddleware, getCurrentUser);

module.exports = router;
