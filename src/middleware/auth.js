const jwt = require('jsonwebtoken');

/**
 * Middleware to verify JWT token and attach user to request
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const verifyToken = (req, res, next) => {
  const token = req.cookies.token || req.headers['authorization']?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No token provided.'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'default_secret');
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token.'
    });
  }
};

/**
 * Middleware to check if authenticated user is the profile owner
 * This is critical for preview access security
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const isProfileOwner = (req, res, next) => {
  const { username } = req.params;
  const authenticatedUser = req.user?.username;

  if (!authenticatedUser) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required.'
    });
  }

  if (authenticatedUser !== username) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. You can only preview your own profile.'
    });
  }

  next();
};

/**
 * Optional authentication middleware - adds user if token exists but doesn't require it
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const optionalAuth = (req, res, next) => {
  const token = req.cookies.token || req.headers['authorization']?.replace('Bearer ', '');

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'default_secret');
      req.user = decoded;
    } catch (error) {
      // Token invalid, but we don't block the request
      req.user = null;
    }
  }

  next();
};

module.exports = {
  verifyToken,
  isProfileOwner,
  optionalAuth
};
