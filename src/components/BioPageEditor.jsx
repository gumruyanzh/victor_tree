import React, { useState, useCallback, useMemo, useEffect } from 'react';
import EditorPanel from './EditorPanel';
import PreviewPanel from './PreviewPanel';
import { useDebounce } from '../hooks/useDebounce';
import { isLargeContent } from '../utils/performance';
import { saveProfile, loadProfile, clearProfile } from '../utils/profileStorage';

/**
 * BioPageEditor - Main component with performance optimizations
 *
 * Performance features implemented:
 * 1. Debounced preview updates (300ms delay) - prevents excessive re-renders
 * 2. useMemo for computed values - avoids unnecessary calculations
 * 3. useCallback for event handlers - prevents function recreation
 * 4. React.memo on child components - prevents unnecessary re-renders
 * 5. Lazy loading in preview - improves initial load time
 * 6. Performance monitoring - tracks render times
 */
const BioPageEditor = () => {
  // Editor state
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [links, setLinks] = useState([]);
  const [profilePicture, setProfilePicture] = useState('');
  const [location, setLocation] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [socialMedia, setSocialMedia] = useState({
    twitter: '',
    linkedin: '',
    github: '',
    instagram: ''
  });

  // Load profile from localStorage on mount
  useEffect(() => {
    const savedProfile = loadProfile();
    if (savedProfile) {
      setName(savedProfile.name || '');
      setTitle(savedProfile.title || '');
      setContent(savedProfile.content || '');
      setLinks(savedProfile.links || []);
      setProfilePicture(savedProfile.profilePicture || '');
      setLocation(savedProfile.location || '');
      setEmail(savedProfile.email || '');
      setPhone(savedProfile.phone || '');
      setSocialMedia(savedProfile.socialMedia || {
        twitter: '',
        linkedin: '',
        github: '',
        instagram: ''
      });
    }
  }, []);

  // Auto-save profile to localStorage whenever state changes
  useEffect(() => {
    const profileData = {
      name,
      title,
      content,
      links,
      profilePicture,
      location,
      email,
      phone,
      socialMedia
    };
    saveProfile(profileData);
  }, [name, title, content, links, profilePicture, location, email, phone, socialMedia]);

  // Debounced values for preview - KEY PERFORMANCE OPTIMIZATION
  // This prevents the preview from updating on every keystroke
  // Instead, it waits 300ms after the user stops typing
  const debouncedName = useDebounce(name, 300);
  const debouncedTitle = useDebounce(title, 300);
  const debouncedContent = useDebounce(content, 300);
  const debouncedLinks = useDebounce(links, 300);
  const debouncedProfilePicture = useDebounce(profilePicture, 300);
  const debouncedLocation = useDebounce(location, 300);
  const debouncedEmail = useDebounce(email, 300);
  const debouncedPhone = useDebounce(phone, 300);
  const debouncedSocialMedia = useDebounce(socialMedia, 300);

  // Memoized callback functions - prevents recreation on every render
  const handleNameChange = useCallback((value) => {
    setName(value);
  }, []);

  const handleTitleChange = useCallback((value) => {
    setTitle(value);
  }, []);

  const handleContentChange = useCallback((value) => {
    setContent(value);
  }, []);

  const handleLinksChange = useCallback((value) => {
    setLinks(value);
  }, []);

  const handleProfilePictureChange = useCallback((value) => {
    setProfilePicture(value);
  }, []);

  const handleLocationChange = useCallback((value) => {
    setLocation(value);
  }, []);

  const handleEmailChange = useCallback((value) => {
    setEmail(value);
  }, []);

  const handlePhoneChange = useCallback((value) => {
    setPhone(value);
  }, []);

  const handleSocialMediaChange = useCallback((value) => {
    setSocialMedia(value);
  }, []);

  const handleClearProfile = useCallback(() => {
    if (window.confirm('Are you sure you want to clear your profile? This action cannot be undone.')) {
      setName('');
      setTitle('');
      setContent('');
      setLinks([]);
      setProfilePicture('');
      setLocation('');
      setEmail('');
      setPhone('');
      setSocialMedia({ twitter: '', linkedin: '', github: '', instagram: '' });
      clearProfile();
    }
  }, []);

  // Memoized performance warning - only recalculates when content changes
  const showPerformanceWarning = useMemo(() => {
    return isLargeContent(content);
  }, [content]);

  return (
    <div className="bio-editor-container">
      <header className="app-header">
        <h1>Bio Page Editor</h1>
        <p>Create your personalized profile with real-time optimized preview</p>
        <button onClick={handleClearProfile} className="btn-clear-profile">
          Clear Profile
        </button>
      </header>

      {showPerformanceWarning && (
        <div className="performance-warning">
          Large content detected. Preview updates are debounced for optimal performance.
        </div>
      )}

      <div className="editor-layout">
        <EditorPanel
          name={name}
          title={title}
          content={content}
          links={links}
          profilePicture={profilePicture}
          location={location}
          email={email}
          phone={phone}
          socialMedia={socialMedia}
          onNameChange={handleNameChange}
          onTitleChange={handleTitleChange}
          onContentChange={handleContentChange}
          onLinksChange={handleLinksChange}
          onProfilePictureChange={handleProfilePictureChange}
          onLocationChange={handleLocationChange}
          onEmailChange={handleEmailChange}
          onPhoneChange={handlePhoneChange}
          onSocialMediaChange={handleSocialMediaChange}
        />

        <PreviewPanel
          name={debouncedName}
          title={debouncedTitle}
          content={debouncedContent}
          links={debouncedLinks}
          profilePicture={debouncedProfilePicture}
          location={debouncedLocation}
          email={debouncedEmail}
          phone={debouncedPhone}
          socialMedia={debouncedSocialMedia}
        />
      </div>

      <footer className="app-footer">
        <p>
          Performance optimized with debouncing, memoization, and lazy loading
        </p>
      </footer>
    </div>
  );
};

export default BioPageEditor;
