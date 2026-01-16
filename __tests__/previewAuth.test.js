const request = require('supertest');
const app = require('../src/server');
const jwt = require('jsonwebtoken');

describe('Preview Access Authentication Tests (VT-253)', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

  // Generate valid tokens for testing
  const johnToken = jwt.sign(
    { username: 'johndoe', email: 'john@example.com' },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  const janeToken = jwt.sign(
    { username: 'janedoe', email: 'jane@example.com' },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  describe('GET /api/profile/:username - Public Access (No Preview)', () => {
    it('should allow public access to profile without preview mode', async () => {
      const response = await request(app)
        .get('/api/profile/johndoe')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.username).toBe('johndoe');
      expect(response.body.data.isPreviewMode).toBe(false);

      // Should only show visible links
      const visibleLinks = response.body.data.links.filter(link => link.visible !== false);
      expect(response.body.data.links.length).toBe(visibleLinks.length);
    });

    it('should return 404 for non-existent profile', async () => {
      const response = await request(app)
        .get('/api/profile/nonexistent')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Profile not found');
    });
  });

  describe('GET /api/profile/:username?preview=true - Preview Mode Authentication', () => {
    it('should deny preview access without authentication', async () => {
      const response = await request(app)
        .get('/api/profile/johndoe?preview=true')
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Authentication required');
      expect(response.body.code).toBe('PREVIEW_AUTH_REQUIRED');
    });

    it('should deny preview access when authenticated as different user', async () => {
      const response = await request(app)
        .get('/api/profile/johndoe?preview=true')
        .set('Authorization', `Bearer ${janeToken}`)
        .expect(403);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Only the profile owner can access preview mode');
      expect(response.body.code).toBe('PREVIEW_ACCESS_DENIED');
    });

    it('should allow preview access when authenticated as profile owner', async () => {
      const response = await request(app)
        .get('/api/profile/johndoe?preview=true')
        .set('Authorization', `Bearer ${johnToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.username).toBe('johndoe');
      expect(response.body.data.isPreviewMode).toBe(true);

      // Should show all links including hidden ones
      expect(response.body.data.links.length).toBeGreaterThan(0);
    });

    it('should allow preview access with cookie authentication', async () => {
      const response = await request(app)
        .get('/api/profile/janedoe?preview=true')
        .set('Cookie', [`token=${janeToken}`])
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.username).toBe('janedoe');
      expect(response.body.data.isPreviewMode).toBe(true);
    });
  });

  describe('Preview Mode - Link Visibility', () => {
    it('should show only visible links in public mode', async () => {
      const response = await request(app)
        .get('/api/profile/johndoe')
        .expect(200);

      const allVisible = response.body.data.links.every(link => link.visible !== false);
      expect(allVisible).toBe(true);
    });

    it('should show all links (including hidden) in preview mode for owner', async () => {
      const response = await request(app)
        .get('/api/profile/johndoe?preview=true')
        .set('Authorization', `Bearer ${johnToken}`)
        .expect(200);

      expect(response.body.data.isPreviewMode).toBe(true);

      // Check that we have at least one hidden link
      const hasHiddenLinks = response.body.data.links.some(link => link.visible === false);
      expect(hasHiddenLinks).toBe(true);
    });
  });

  describe('Edge Cases', () => {
    it('should handle preview=false as public access', async () => {
      const response = await request(app)
        .get('/api/profile/johndoe?preview=false')
        .expect(200);

      expect(response.body.data.isPreviewMode).toBe(false);
    });

    it('should handle invalid preview parameter as public access', async () => {
      const response = await request(app)
        .get('/api/profile/johndoe?preview=invalid')
        .expect(200);

      expect(response.body.data.isPreviewMode).toBe(false);
    });

    it('should reject expired token for preview access', async () => {
      const expiredToken = jwt.sign(
        { username: 'johndoe', email: 'john@example.com' },
        JWT_SECRET,
        { expiresIn: '-1d' } // Expired token
      );

      const response = await request(app)
        .get('/api/profile/johndoe?preview=true')
        .set('Authorization', `Bearer ${expiredToken}`)
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Invalid or expired token');
    });

    it('should reject malformed token for preview access', async () => {
      const response = await request(app)
        .get('/api/profile/johndoe?preview=true')
        .set('Authorization', 'Bearer invalid-token')
        .expect(401);

      expect(response.body.success).toBe(false);
    });
  });
});
