/**
 * Performance optimization utilities for the bio page editor
 */

/**
 * Lazy load images in preview mode to improve initial render performance
 * @param {HTMLElement} container - The container element to observe
 */
export function setupLazyLoading(container) {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
          }
        }
      });
    });

    const images = container.querySelectorAll('img[data-src]');
    images.forEach(img => imageObserver.observe(img));

    return () => {
      images.forEach(img => imageObserver.unobserve(img));
    };
  }
}

/**
 * Measure and log performance metrics for preview rendering
 * @param {string} markName - Name of the performance mark
 */
export function markPerformance(markName) {
  if ('performance' in window && performance.mark) {
    performance.mark(markName);
  }
}

/**
 * Measure time between two performance marks
 * @param {string} measureName - Name of the measure
 * @param {string} startMark - Start mark name
 * @param {string} endMark - End mark name
 */
export function measurePerformance(measureName, startMark, endMark) {
  if ('performance' in window && performance.measure) {
    try {
      performance.measure(measureName, startMark, endMark);
      const measure = performance.getEntriesByName(measureName)[0];
      console.log(`${measureName}: ${measure.duration.toFixed(2)}ms`);
    } catch (e) {
      console.warn('Performance measurement failed:', e);
    }
  }
}

/**
 * Throttle function to limit execution rate
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} - Throttled function
 */
export function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Request idle callback wrapper with fallback
 * Schedules non-critical updates during browser idle time
 * @param {Function} callback - Function to execute during idle time
 * @returns {number} - Request ID
 */
export function requestIdleCallback(callback) {
  if ('requestIdleCallback' in window) {
    return window.requestIdleCallback(callback);
  }
  // Fallback for browsers that don't support requestIdleCallback
  return setTimeout(callback, 1);
}

/**
 * Cancel idle callback
 * @param {number} id - Request ID to cancel
 */
export function cancelIdleCallback(id) {
  if ('cancelIdleCallback' in window) {
    window.cancelIdleCallback(id);
  } else {
    clearTimeout(id);
  }
}

/**
 * Check if content is large and might impact performance
 * @param {string} content - Content to check
 * @returns {boolean} - True if content is considered large
 */
export function isLargeContent(content) {
  return content.length > 10000; // 10KB threshold
}

/**
 * Sanitize HTML to prevent XSS and improve performance
 * @param {string} html - HTML string to sanitize
 * @returns {string} - Sanitized HTML
 */
export function sanitizeHTML(html) {
  const div = document.createElement('div');
  div.textContent = html;
  return div.innerHTML;
}
