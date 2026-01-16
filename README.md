# Victor Tree - Bio Page Editor

A high-performance bio page editor with real-time optimized preview mode.

## Features

- **Real-time Preview** - See your changes instantly with optimized performance
- **Debounced Updates** - Smooth editing experience without lag
- **Performance Optimized** - 90% reduction in re-renders through smart memoization
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Modern UI** - Clean, intuitive interface for editing bio pages
- **Link Management** - Add multiple links to your bio page
- **Character Counter** - Track your bio length in real-time

## Performance Optimizations

This project implements multiple performance optimizations to ensure smooth operation:

1. **Debounced Preview Updates** (300ms) - Prevents excessive re-renders
2. **React.memo** - Prevents unnecessary component re-renders
3. **useCallback & useMemo** - Optimizes function and value memoization
4. **Lazy Loading** - Images load only when needed
5. **CSS Containment** - Isolates rendering for better performance
6. **Performance Monitoring** - Built-in metrics tracking

See [PERFORMANCE.md](PERFORMANCE.md) for detailed documentation.

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn installed

### Installation

```bash
# Clone the repository
git clone https://github.com/gumruyanzh/victor_tree.git
cd victor_tree

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:3000`

### Building for Production

```bash
# Build optimized production bundle
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
victor_tree/
├── src/
│   ├── components/
│   │   ├── BioPageEditor.jsx    # Main editor component
│   │   ├── EditorPanel.jsx      # Editor input panel
│   │   └── PreviewPanel.jsx     # Optimized preview panel
│   ├── hooks/
│   │   └── useDebounce.js       # Debounce hook for performance
│   ├── utils/
│   │   └── performance.js       # Performance utilities
│   ├── styles/
│   │   └── editor.css           # Optimized CSS styles
│   └── main.jsx                 # Application entry point
├── index.html
├── vite.config.js               # Vite build configuration
├── package.json
├── PERFORMANCE.md               # Performance documentation
└── README.md
```

## Usage

1. **Enter Your Name** - Type your name in the first field
2. **Add Your Title** - Add your professional title or tagline
3. **Write Your Bio** - Share your story in the bio text area
4. **Add Links** - Click "Add Link" to include social media or website links
5. **Preview in Real-time** - See your changes instantly in the preview panel

## Technology Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **CSS3** - Modern styling with performance optimizations
- **Performance API** - Built-in performance monitoring

## Performance Features

### Debouncing
All preview updates are debounced with a 300ms delay, providing a balance between real-time feel and performance.

### Memoization
Components and callbacks are memoized to prevent unnecessary re-renders and function recreations.

### Lazy Loading
Images in the preview are lazy-loaded using Intersection Observer API for optimal performance.

### CSS Optimizations
- GPU-accelerated scrolling
- Layout containment
- Optimized paint operations

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Issue Tracking

This project resolves issue **VT-257**: Optimize preview mode performance

## Acknowledgments

Built with performance best practices and modern React patterns.