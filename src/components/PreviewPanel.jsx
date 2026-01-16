import React, { memo, useEffect, useRef } from 'react';
import { setupLazyLoading, markPerformance, measurePerformance } from '../utils/performance';

/**
 * PreviewPanel component - Optimized for performance
 * Uses React.memo to prevent unnecessary re-renders
 * Implements lazy loading for images
 * Measures rendering performance
 */
const PreviewPanel = memo(({ content, name, title, links }) => {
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
  }, [content, name, title, links]);

  return (
    <div className="preview-panel" ref={previewRef}>
      {/* Prominent Preview Mode Banner */}
      <div className="preview-mode-banner">
        <div className="preview-mode-banner-content">
          <svg className="preview-mode-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" fill="currentColor"/>
          </svg>
          <div className="preview-mode-text">
            <strong>Preview Mode Active</strong>
            <span className="preview-mode-description">You're viewing this profile as it appears to you in edit mode</span>
          </div>
        </div>
      </div>

      <div className="preview-header">
        <h2>Preview</h2>
        <span className="preview-indicator">Live Preview</span>
      </div>

      <div className="preview-content">
        <div className="bio-preview">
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

          {/* Bio Content Section */}
          {content && (
            <div className="bio-content">
              <p>{content}</p>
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
          {!name && !title && !content && (!links || links.length === 0) && (
            <div className="bio-empty-state">
              <p>Start typing to see your bio preview...</p>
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
    JSON.stringify(prevProps.links) === JSON.stringify(nextProps.links)
  );
});

PreviewPanel.displayName = 'PreviewPanel';

export default PreviewPanel;
