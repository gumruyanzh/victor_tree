/**
 * Middleware to check preview mode access authorization
 * Ensures only the profile owner can access preview mode via URL parameters
 *
 * This addresses VT-253: Add authentication check for preview access
 *
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const checkPreviewAccess = (req, res, next) => {
  const isPreviewMode = req.query.preview === 'true';

  // If not in preview mode, allow access (regular profile view)
  if (!isPreviewMode) {
    return next();
  }

  // Preview mode requested - must be authenticated
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required to access preview mode.',
      code: 'PREVIEW_AUTH_REQUIRED'
    });
  }

  // Check if authenticated user is the profile owner
  const { username } = req.params;
  const authenticatedUser = req.user.username;

  if (authenticatedUser !== username) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Only the profile owner can access preview mode.',
      code: 'PREVIEW_ACCESS_DENIED'
    });
  }

  // User is authenticated and is the owner - allow preview access
  req.isPreviewMode = true;
  next();
};

module.exports = {
  checkPreviewAccess
};
