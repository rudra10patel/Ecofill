// ============================================
// LOCAL AUTH CONTROLLER
// ============================================

const localDb = require('../localDb');
const jwt = require('jwt-simple');
const bcrypt = require('bcryptjs');

/**
 * Sign Up - Works with local database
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

    // Check if user exists
    const existingUser = localDb.findOne('users', { email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const user = localDb.create('users', {
      name,
      email,
      phone,
      password: hashedPassword,
      role: role || 'customer',
      totalRefills: 0,
      totalSpent: 0,
      plasticSaved: 0,
      subscriptionActive: false
    });

    // Generate JWT token
    const token = jwt.encode(
      {
        id: user._id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET
    );

    res.status(201).json({
      message: 'Account created successfully',
      token,
      user: {
        id: user._id,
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
 * Login - Works with local database
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    // Find user
    const user = localDb.findOne('users', { email });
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
        id: user._id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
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
    const user = localDb.findById('users', req.user.id);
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
