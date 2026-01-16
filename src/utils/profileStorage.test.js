/**
 * Tests for Profile Storage Utilities
 */

import { saveProfile, loadProfile, clearProfile, exportProfile, importProfile } from './profileStorage';

describe('Profile Storage', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  describe('saveProfile', () => {
    it('should save profile data to localStorage', () => {
      const profileData = {
        name: 'John Doe',
        title: 'Software Engineer',
        email: 'john@example.com'
      };

      saveProfile(profileData);
      const saved = localStorage.getItem('victorTreeProfile');
      expect(saved).toBeTruthy();
      expect(JSON.parse(saved)).toEqual(profileData);
    });

    it('should handle errors gracefully', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      // Mock localStorage.setItem to throw an error
      Storage.prototype.setItem = jest.fn(() => {
        throw new Error('Storage full');
      });

      saveProfile({ name: 'Test' });
      expect(consoleSpy).toHaveBeenCalled();

      consoleSpy.mockRestore();
    });
  });

  describe('loadProfile', () => {
    it('should load profile data from localStorage', () => {
      const profileData = {
        name: 'Jane Smith',
        title: 'Designer',
        location: 'New York'
      };

      localStorage.setItem('victorTreeProfile', JSON.stringify(profileData));
      const loaded = loadProfile();
      expect(loaded).toEqual(profileData);
    });

    it('should return null if no profile exists', () => {
      const loaded = loadProfile();
      expect(loaded).toBeNull();
    });

    it('should handle corrupted data gracefully', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      localStorage.setItem('victorTreeProfile', 'invalid json');

      const loaded = loadProfile();
      expect(loaded).toBeNull();
      expect(consoleSpy).toHaveBeenCalled();

      consoleSpy.mockRestore();
    });
  });

  describe('clearProfile', () => {
    it('should remove profile data from localStorage', () => {
      localStorage.setItem('victorTreeProfile', JSON.stringify({ name: 'Test' }));
      clearProfile();
      expect(localStorage.getItem('victorTreeProfile')).toBeNull();
    });
  });

  describe('exportProfile', () => {
    it('should export profile as formatted JSON string', () => {
      const profileData = {
        name: 'Test User',
        email: 'test@example.com'
      };

      const exported = exportProfile(profileData);
      expect(exported).toContain('"name"');
      expect(exported).toContain('"email"');
      expect(JSON.parse(exported)).toEqual(profileData);
    });
  });

  describe('importProfile', () => {
    it('should import profile from JSON string', () => {
      const profileData = {
        name: 'Import Test',
        title: 'Tester'
      };

      const jsonString = JSON.stringify(profileData);
      const imported = importProfile(jsonString);
      expect(imported).toEqual(profileData);
    });

    it('should return null for invalid JSON', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      const imported = importProfile('invalid json');
      expect(imported).toBeNull();
      expect(consoleSpy).toHaveBeenCalled();
      consoleSpy.mockRestore();
    });
  });
});
