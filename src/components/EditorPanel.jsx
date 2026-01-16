import React, { memo } from 'react';

/**
 * EditorPanel component - Optimized with React.memo
 * Handles user input for bio page content and personalized profile
 */
const EditorPanel = memo(({
  name,
  title,
  content,
  links,
  profilePicture,
  location,
  email,
  phone,
  socialMedia,
  onNameChange,
  onTitleChange,
  onContentChange,
  onLinksChange,
  onProfilePictureChange,
  onLocationChange,
  onEmailChange,
  onPhoneChange,
  onSocialMediaChange
}) => {
  const handleLinkChange = (index, field, value) => {
    const newLinks = [...links];
    newLinks[index][field] = value;
    onLinksChange(newLinks);
  };

  const addLink = () => {
    onLinksChange([...links, { label: '', url: '' }]);
  };

  const removeLink = (index) => {
    const newLinks = links.filter((_, i) => i !== index);
    onLinksChange(newLinks);
  };

  const handleSocialMediaChange = (platform, value) => {
    onSocialMediaChange({ ...socialMedia, [platform]: value });
  };

  return (
    <div className="editor-panel">
      <div className="editor-header">
        <h2>Edit Bio</h2>
        <span className="editor-indicator">Editing</span>
      </div>

      <div className="editor-content">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Enter your name"
            className="form-control"
            aria-label="Name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="e.g., Software Engineer, Designer"
            className="form-control"
            aria-label="Title"
          />
        </div>

        <div className="form-group">
          <label htmlFor="profilePicture">Profile Picture URL</label>
          <input
            id="profilePicture"
            type="url"
            value={profilePicture}
            onChange={(e) => onProfilePictureChange(e.target.value)}
            placeholder="https://example.com/photo.jpg"
            className="form-control"
            aria-label="Profile Picture URL"
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            type="text"
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            placeholder="e.g., San Francisco, CA"
            className="form-control"
            aria-label="Location"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="your.email@example.com"
            className="form-control"
            aria-label="Email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder="+1 (555) 123-4567"
            className="form-control"
            aria-label="Phone"
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Bio</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => onContentChange(e.target.value)}
            placeholder="Tell us about yourself..."
            className="form-control"
            rows="8"
            aria-label="Bio content"
          />
          <div className="character-count">
            {content.length} characters
          </div>
        </div>

        <div className="form-group">
          <div className="links-header">
            <label>Links</label>
            <button
              type="button"
              onClick={addLink}
              className="btn-add-link"
              aria-label="Add link"
            >
              + Add Link
            </button>
          </div>

          {links.map((link, index) => (
            <div key={index} className="link-item">
              <input
                type="text"
                value={link.label}
                onChange={(e) => handleLinkChange(index, 'label', e.target.value)}
                placeholder="Link label"
                className="form-control"
                aria-label={`Link ${index + 1} label`}
              />
              <input
                type="url"
                value={link.url}
                onChange={(e) => handleLinkChange(index, 'url', e.target.value)}
                placeholder="https://example.com"
                className="form-control"
                aria-label={`Link ${index + 1} URL`}
              />
              <button
                type="button"
                onClick={() => removeLink(index)}
                className="btn-remove-link"
                aria-label={`Remove link ${index + 1}`}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="form-group">
          <label>Social Media</label>
          <div className="social-media-fields">
            <div className="social-media-item">
              <label htmlFor="twitter">Twitter</label>
              <input
                id="twitter"
                type="text"
                value={socialMedia?.twitter || ''}
                onChange={(e) => handleSocialMediaChange('twitter', e.target.value)}
                placeholder="@username"
                className="form-control"
                aria-label="Twitter username"
              />
            </div>
            <div className="social-media-item">
              <label htmlFor="linkedin">LinkedIn</label>
              <input
                id="linkedin"
                type="text"
                value={socialMedia?.linkedin || ''}
                onChange={(e) => handleSocialMediaChange('linkedin', e.target.value)}
                placeholder="linkedin.com/in/username"
                className="form-control"
                aria-label="LinkedIn profile"
              />
            </div>
            <div className="social-media-item">
              <label htmlFor="github">GitHub</label>
              <input
                id="github"
                type="text"
                value={socialMedia?.github || ''}
                onChange={(e) => handleSocialMediaChange('github', e.target.value)}
                placeholder="github.com/username"
                className="form-control"
                aria-label="GitHub profile"
              />
            </div>
            <div className="social-media-item">
              <label htmlFor="instagram">Instagram</label>
              <input
                id="instagram"
                type="text"
                value={socialMedia?.instagram || ''}
                onChange={(e) => handleSocialMediaChange('instagram', e.target.value)}
                placeholder="@username"
                className="form-control"
                aria-label="Instagram username"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

EditorPanel.displayName = 'EditorPanel';

export default EditorPanel;
