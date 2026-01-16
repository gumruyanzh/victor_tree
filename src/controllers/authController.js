const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Mock user database - in production, use a real database
const users = {
  'johndoe': {
    username: 'johndoe',
    password: '$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // hashed password
    email: 'john@example.com'
  },
  'janedoe': {
    username: 'janedoe',
    password: '$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // hashed password
    email: 'jane@example.com'
  }
};

/**
 * Register a new user
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const register = async (req, res) => {
  try {
    const { username, password, email } = req.body;

    // Validation
    if (!username || !password || !email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide username, password, and email.'
      });
    }

    // Check if user already exists
    if (users[username]) {
      return res.status(409).json({
        success: false,
        message: 'Username already exists.'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    users[username] = {
      username,
      password: hashedPassword,
      email
    };

    // Generate token
    const token = jwt.sign(
      { username, email },
      process.env.JWT_SECRET || 'default_secret',
      { expiresIn: '7d' }
    );

    return res.status(201).json({
      success: true,
      message: 'User registered successfully.',
      data: { username, email, token }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error registering user.'
    });
  }
};

/**
 * Login user
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validation
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide username and password.'
      });
    }

    // Check if user exists
    const user = users[username];
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials.'
      });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials.'
      });
    }

    // Generate token
    const token = jwt.sign(
      { username: user.username, email: user.email },
      process.env.JWT_SECRET || 'default_secret',
      { expiresIn: '7d' }
    );

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      data: { username: user.username, email: user.email, token }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error logging in.'
    });
  }
};

/**
 * Logout user
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const logout = (req, res) => {
  res.clearCookie('token');
  return res.status(200).json({
    success: true,
    message: 'Logout successful.'
  });
};

module.exports = {
  register,
  login,
  logout
};
