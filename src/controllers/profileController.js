// Mock database - in production, this would be a real database
const profiles = {
  'johndoe': {
    username: 'johndoe',
    displayName: 'John Doe',
    bio: 'Software Developer',
    links: [
      { title: 'GitHub', url: 'https://github.com/johndoe', visible: true },
      { title: 'Twitter', url: 'https://twitter.com/johndoe', visible: true },
      { title: 'Draft Post', url: 'https://blog.example.com/draft', visible: false }
    ],
    theme: 'light'
  },
  'janedoe': {
    username: 'janedoe',
    displayName: 'Jane Doe',
    bio: 'Product Designer',
    links: [
      { title: 'Portfolio', url: 'https://janedoe.com', visible: true },
      { title: 'LinkedIn', url: 'https://linkedin.com/in/janedoe', visible: true },
      { title: 'Work in Progress', url: 'https://example.com/wip', visible: false }
    ],
    theme: 'dark'
  }
};

/**
 * Get profile by username
 * Filters links based on visibility and preview mode
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getProfile = (req, res) => {
  const { username } = req.params;
  const isPreviewMode = req.isPreviewMode || false;

  const profile = profiles[username];

  if (!profile) {
    return res.status(404).json({
      success: false,
      message: 'Profile not found.'
    });
  }

  // Filter links based on preview mode
  // In preview mode (owner only), show all links including hidden ones
  // In public mode, show only visible links
  const filteredLinks = isPreviewMode
    ? profile.links // Show all links in preview mode
    : profile.links.filter(link => link.visible); // Show only visible links in public mode

  return res.status(200).json({
    success: true,
    data: {
      ...profile,
      links: filteredLinks,
      isPreviewMode
    }
  });
};

/**
 * Create or update a profile (requires authentication)
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const updateProfile = (req, res) => {
  const { username } = req.params;
  const { displayName, bio, links, theme } = req.body;

  // Verify the authenticated user matches the profile being updated
  if (req.user.username !== username) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. You can only update your own profile.'
    });
  }

  // Update or create profile
  profiles[username] = {
    username,
    displayName: displayName || username,
    bio: bio || '',
    links: links || [],
    theme: theme || 'light'
  };

  return res.status(200).json({
    success: true,
    message: 'Profile updated successfully.',
    data: profiles[username]
  });
};

module.exports = {
  getProfile,
  updateProfile
};
