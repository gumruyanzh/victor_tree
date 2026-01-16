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
