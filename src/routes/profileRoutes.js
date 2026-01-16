const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const { verifyToken, optionalAuth } = require('../middleware/auth');
const { checkPreviewAccess } = require('../middleware/previewAuth');

/**
 * GET /:username
 * Get user profile
 * - Public access for normal view
 * - Requires authentication and ownership for preview mode (?preview=true)
 *
 * This route implements VT-253: Authentication check for preview access
 */
router.get(
  '/:username',
  optionalAuth, // Try to authenticate if token is present
  checkPreviewAccess, // Check if preview mode is authorized
  profileController.getProfile
);

/**
 * PUT /:username
 * Update user profile
 * Requires authentication and ownership
 */
router.put(
  '/:username',
  verifyToken, // Require authentication
  profileController.updateProfile
);

module.exports = router;
