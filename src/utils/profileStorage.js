/**
 * Profile Storage Utilities
 * Handles saving and loading user profile data to/from localStorage
 */

const PROFILE_STORAGE_KEY = 'victorTreeProfile';

/**
 * Save profile data to localStorage
 * @param {Object} profileData - The profile data to save
 */
export const saveProfile = (profileData) => {
  try {
    const serializedData = JSON.stringify(profileData);
    localStorage.setItem(PROFILE_STORAGE_KEY, serializedData);
  } catch (error) {
    console.error('Error saving profile to localStorage:', error);
  }
};

/**
 * Load profile data from localStorage
 * @returns {Object|null} The saved profile data or null if not found
 */
export const loadProfile = () => {
  try {
    const serializedData = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (serializedData === null) {
      return null;
    }
    return JSON.parse(serializedData);
  } catch (error) {
    console.error('Error loading profile from localStorage:', error);
    return null;
  }
};

/**
 * Clear profile data from localStorage
 */
export const clearProfile = () => {
  try {
    localStorage.removeItem(PROFILE_STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing profile from localStorage:', error);
  }
};

/**
 * Export profile data as JSON string
 * @param {Object} profileData - The profile data to export
 * @returns {string} JSON string of the profile data
 */
export const exportProfile = (profileData) => {
  return JSON.stringify(profileData, null, 2);
};

/**
 * Import profile data from JSON string
 * @param {string} jsonString - The JSON string to parse
 * @returns {Object|null} The parsed profile data or null if invalid
 */
export const importProfile = (jsonString) => {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('Error importing profile:', error);
    return null;
  }
};
