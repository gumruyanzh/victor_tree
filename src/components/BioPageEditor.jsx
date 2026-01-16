import React, { useState, useCallback, useMemo } from 'react';
import EditorPanel from './EditorPanel';
import PreviewPanel from './PreviewPanel';
import { useDebounce } from '../hooks/useDebounce';
import { isLargeContent } from '../utils/performance';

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

  // Debounced values for preview - KEY PERFORMANCE OPTIMIZATION
  // This prevents the preview from updating on every keystroke
  // Instead, it waits 300ms after the user stops typing
  const debouncedName = useDebounce(name, 300);
  const debouncedTitle = useDebounce(title, 300);
  const debouncedContent = useDebounce(content, 300);
  const debouncedLinks = useDebounce(links, 300);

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

  // Memoized performance warning - only recalculates when content changes
  const showPerformanceWarning = useMemo(() => {
    return isLargeContent(content);
  }, [content]);

  return (
    <div className="bio-editor-container">
      <header className="app-header">
        <h1>Bio Page Editor</h1>
        <p>Create your bio page with real-time optimized preview</p>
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
          onNameChange={handleNameChange}
          onTitleChange={handleTitleChange}
          onContentChange={handleContentChange}
          onLinksChange={handleLinksChange}
        />

        <PreviewPanel
          name={debouncedName}
          title={debouncedTitle}
          content={debouncedContent}
          links={debouncedLinks}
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
