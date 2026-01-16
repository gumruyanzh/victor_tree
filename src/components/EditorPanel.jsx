import React, { memo } from 'react';

/**
 * EditorPanel component - Optimized with React.memo
 * Handles user input for bio page content
 */
const EditorPanel = memo(({
  name,
  title,
  content,
  links,
  onNameChange,
  onTitleChange,
  onContentChange,
  onLinksChange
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
      </div>
    </div>
  );
});

EditorPanel.displayName = 'EditorPanel';

export default EditorPanel;
