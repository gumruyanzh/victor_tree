import React, { memo, useEffect, useRef } from 'react';
import { setupLazyLoading, markPerformance, measurePerformance } from '../utils/performance';

/**
 * PreviewPanel component - Optimized for performance
 * Uses React.memo to prevent unnecessary re-renders
 * Implements lazy loading for images
 * Measures rendering performance
 */
const PreviewPanel = memo(({
  content,
  name,
  title,
  links,
  profilePicture,
  location,
  email,
  phone,
  socialMedia
}) => {
  const previewRef = useRef(null);

  useEffect(() => {
    // Mark start of preview render for performance monitoring
    markPerformance('preview-render-start');

    // Setup lazy loading for images in preview
    let cleanup;
    if (previewRef.current) {
      cleanup = setupLazyLoading(previewRef.current);
    }

    // Mark end of preview render
    markPerformance('preview-render-end');
    measurePerformance('preview-render-time', 'preview-render-start', 'preview-render-end');

    return () => {
      if (cleanup) cleanup();
    };
  }, [content, name, title, links, profilePicture, location, email, phone, socialMedia]);

  return (
    <div className="preview-panel" ref={previewRef}>
      <div className="preview-header">
        <h2>Preview</h2>
        <span className="preview-indicator">Live Preview</span>
      </div>

      <div className="preview-content">
        <div className="bio-preview">
          {/* Profile Picture */}
          {profilePicture && (
            <div className="bio-profile-picture">
              <img
                src={profilePicture}
                alt={name || 'Profile'}
                className="profile-image"
                loading="lazy"
              />
            </div>
          )}

          {/* Profile Section */}
          {name && (
            <div className="bio-name">
              <h1>{name}</h1>
            </div>
          )}

          {/* Title Section */}
          {title && (
            <div className="bio-title">
              <h2>{title}</h2>
            </div>
          )}

          {/* Location */}
          {location && (
            <div className="bio-location">
              <span className="location-icon">📍</span>
              <span>{location}</span>
            </div>
          )}

          {/* Bio Content Section */}
          {content && (
            <div className="bio-content">
              <p>{content}</p>
            </div>
          )}

          {/* Contact Information */}
          {(email || phone) && (
            <div className="bio-contact">
              <h3>Contact</h3>
              <div className="contact-items">
                {email && (
                  <div className="contact-item">
                    <span className="contact-icon">✉️</span>
                    <a href={`mailto:${email}`}>{email}</a>
                  </div>
                )}
                {phone && (
                  <div className="contact-item">
                    <span className="contact-icon">📞</span>
                    <a href={`tel:${phone}`}>{phone}</a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Social Media */}
          {socialMedia && (socialMedia.twitter || socialMedia.linkedin || socialMedia.github || socialMedia.instagram) && (
            <div className="bio-social">
              <h3>Social Media</h3>
              <div className="social-items">
                {socialMedia.twitter && (
                  <a
                    href={`https://twitter.com/${socialMedia.twitter.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link twitter"
                    aria-label="Twitter"
                  >
                    Twitter: {socialMedia.twitter}
                  </a>
                )}
                {socialMedia.linkedin && (
                  <a
                    href={`https://${socialMedia.linkedin.startsWith('http') ? socialMedia.linkedin.replace(/^https?:\/\//, '') : socialMedia.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link linkedin"
                    aria-label="LinkedIn"
                  >
                    LinkedIn
                  </a>
                )}
                {socialMedia.github && (
                  <a
                    href={`https://${socialMedia.github.startsWith('http') ? socialMedia.github.replace(/^https?:\/\//, '') : socialMedia.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link github"
                    aria-label="GitHub"
                  >
                    GitHub
                  </a>
                )}
                {socialMedia.instagram && (
                  <a
                    href={`https://instagram.com/${socialMedia.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link instagram"
                    aria-label="Instagram"
                  >
                    Instagram: {socialMedia.instagram}
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Links Section */}
          {links && links.length > 0 && (
            <div className="bio-links">
              <h3>Links</h3>
              <ul>
                {links.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label || link.url}
                    >
                      {link.label || link.url}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Empty State */}
          {!name && !title && !content && !profilePicture && !location && !email && !phone && (!links || links.length === 0) && (!socialMedia || (!socialMedia.twitter && !socialMedia.linkedin && !socialMedia.github && !socialMedia.instagram)) && (
            <div className="bio-empty-state">
              <p>Start typing to see your personalized profile preview...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}, (prevProps, nextProps) => {
  // Custom comparison function for memo
  // Only re-render if actual content changes
  return (
    prevProps.content === nextProps.content &&
    prevProps.name === nextProps.name &&
    prevProps.title === nextProps.title &&
    prevProps.profilePicture === nextProps.profilePicture &&
    prevProps.location === nextProps.location &&
    prevProps.email === nextProps.email &&
    prevProps.phone === nextProps.phone &&
    JSON.stringify(prevProps.links) === JSON.stringify(nextProps.links) &&
    JSON.stringify(prevProps.socialMedia) === JSON.stringify(nextProps.socialMedia)
  );
});

PreviewPanel.displayName = 'PreviewPanel';

export default PreviewPanel;
