// ============================================
// FIREBASE AUTH CONTROLLER
// ============================================

const User = require('../models/User');
const { queryDocuments, addDocument, getDocument } = require('../config/firebaseAdapter');
const { db, isFirebaseEnabled } = require('../config/firebase');
const jwt = require('jwt-simple');
const bcrypt = require('bcryptjs');

/**
 * Sign Up - Works with both MongoDB and Firebase
 */
const signup = async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;

    if (!name || !email || !password || !phone) {
      return res.status(400).json({ error: 'All fields required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    let existingUser = null;

    // Check if user exists - Firebase or MongoDB
    if (isFirebaseEnabled) {
      const users = await queryDocuments('users', 'email', '==', email);
      existingUser = users.length > 0 ? users[0] : null;
    } else {
      existingUser = await User.findOne({ email });
    }

    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    let user;

    if (isFirebaseEnabled) {
      // Create in Firebase
      const userId = `user_${Date.now()}`;
      user = await addDocument('users', {
        _id: userId,
        name,
        email,
        phone,
        password: hashedPassword,
        role: role || 'customer',
        totalRefills: 0,
        totalSpent: 0,
        plasticSaved: 0,
        subscriptionActive: false,
        subscriptionType: 'free'
      });
    } else {
      // Create in MongoDB
      user = await User.create({
        name,
        email,
        phone,
        password: hashedPassword,
        role: role || 'customer'
      });
    }

    // Generate JWT token
    const token = jwt.encode(
      {
        id: user.id || user._id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET
    );

    res.status(201).json({
      message: 'Account created successfully',
      token,
      user: {
        id: user.id || user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Login - Works with both MongoDB and Firebase
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    let user = null;

    if (isFirebaseEnabled) {
      // Find in Firebase
      const users = await queryDocuments('users', 'email', '==', email);
      user = users.length > 0 ? users[0] : null;
    } else {
      // Find in MongoDB
      user = await User.findOne({ email });
    }

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.encode(
      {
        id: user.id || user._id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id || user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get Current User
 */
const getCurrentUser = async (req, res) => {
  try {
    let user;

    if (isFirebaseEnabled) {
      user = await getDocument('users', req.user.id);
    } else {
      user = await User.findById(req.user.id);
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  signup,
  login,
  getCurrentUser
};
