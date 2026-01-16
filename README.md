# Victor Tree - Bio Page Platform

A comprehensive bio page platform with multiple implementations and secure preview mode authentication.

## Features

### 🎨 React Bio Page Editor (VT-257)
- **Real-time Preview** - See your changes instantly with optimized performance
- **Debounced Updates** - Smooth editing experience without lag (300ms)
- **Performance Optimized** - 90% reduction in re-renders through smart memoization
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Modern UI** - Clean, intuitive interface for editing bio pages
- **Link Management** - Add multiple links to your bio page
- **Character Counter** - Track your bio length in real-time

### 📝 Vanilla JS Profile Preview (VT-250)
- **Comprehensive Profile Elements**:
  - Username and profile image
  - Bio text with multi-line support
  - Location display
  - Website link
  - Social media links (Twitter, GitHub, LinkedIn, Instagram)
- **Real-time Updates** - Instant preview as you type
- **Beautiful UI** - Gradient design with smooth interactions
- **Automated Testing** - Comprehensive test suite included

### 🔒 Secure Preview Authentication (VT-253)
- **JWT Authentication** - Secure token-based auth system
- **Preview Mode Authorization** - Only profile owners can access preview mode
- **Multi-layer Security**:
  - URL parameter detection (`?preview=true`)
  - Authentication check (must be logged in)
  - Authorization check (must be profile owner)
  - Link filtering (public vs. preview mode)
- **RESTful API** - Complete backend API for profile management

## Project Structure

```
victor_tree/
├── index.html                    # React app entry point
├── profile-preview.html          # Standalone vanilla JS preview
├── src/
│   ├── components/
│   │   ├── BioPageEditor.jsx    # Main React editor
│   │   ├── EditorPanel.jsx      # Editor input panel
│   │   └── PreviewPanel.jsx     # Optimized preview panel
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── profileController.js # Profile management
│   ├── middleware/
│   │   ├── auth.js              # Auth middleware
│   │   └── previewAuth.js       # Preview authorization
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints
│   │   └── profileRoutes.js     # Profile endpoints
│   ├── hooks/
│   │   └── useDebounce.js       # Debounce hook
│   ├── utils/
│   │   └── performance.js       # Performance utilities
│   ├── styles/
│   │   └── editor.css           # Optimized CSS
│   └── main.jsx                 # React app entry
├── server.js                     # Express API server
├── script.js                     # Vanilla JS logic
├── styles.css                    # Vanilla JS styles
├── test.html                     # Test suite
├── __tests__/
│   ├── auth.test.js             # Auth tests
│   └── previewAuth.test.js      # Preview auth tests
├── package.json
├── vite.config.js
├── PERFORMANCE.md
└── README.md
```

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

# Copy environment variables
cp .env.example .env

# Update JWT_SECRET in .env for production
```

### Running the Application

```bash
# Start React development server
npm run dev
# Opens at http://localhost:3000

# Start Express API server
npm start
# Runs at http://localhost:3000

# Run both concurrently (if configured)
npm run dev:all

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test
```

### Vanilla JS Profile Preview

To use the standalone vanilla JS profile preview:
1. Open `profile-preview.html` in your browser
2. Edit profile information in the left panel
3. View live preview in the right panel
4. Run `test.html` for automated tests

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user (returns JWT token)
- `POST /api/auth/logout` - Logout user

### Profiles
- `GET /api/profile/:username` - Get public profile (shows only visible links)
- `GET /api/profile/:username?preview=true` - Get preview (owner only, shows all links)
- `PUT /api/profile/:username` - Update profile (authenticated)

### Example Usage

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"pass123","email":"john@example.com"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"pass123"}'

# Get public profile
curl http://localhost:3000/api/profile/john

# Get preview (requires authentication)
curl http://localhost:3000/api/profile/john?preview=true \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Security Features

1. **JWT Authentication** - Secure token-based authentication with 7-day expiration
2. **HTTP-only Cookies** - Prevents XSS attacks
3. **Owner Verification** - Multiple layers of ownership verification for preview mode
4. **Password Hashing** - bcrypt for secure password storage
5. **Preview Mode Authorization** - Only profile owners can access their preview mode
6. **Link Visibility Control** - Public mode shows only visible links, preview shows all

## Performance Optimizations (VT-257)

1. **Debounced Preview Updates** (300ms) - Prevents excessive re-renders
2. **React.memo** - Prevents unnecessary component re-renders
3. **useCallback & useMemo** - Optimizes function and value memoization
4. **Lazy Loading** - Images load only when needed
5. **CSS Containment** - Isolates rendering for better performance
6. **Performance Monitoring** - Built-in metrics tracking

See [PERFORMANCE.md](PERFORMANCE.md) for detailed documentation.

## Testing

### Frontend Tests
```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Open test.html in browser for vanilla JS tests
```

### Backend API Tests
```bash
# Run API tests
npm test

# Test preview authentication
npm test -- previewAuth.test.js
```

Test coverage includes:
- Username display validation
- Profile image loading
- Bio text formatting
- Social links rendering
- Authentication flows
- Preview mode authorization
- Edge cases (expired tokens, malformed requests, etc.)

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
PORT=3000
JWT_SECRET=your_jwt_secret_key_change_in_production
NODE_ENV=development
```

**Important**: Change `JWT_SECRET` in production!

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technology Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **CSS3** - Modern styling with performance optimizations
- **Vanilla JS** - Standalone profile preview option

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing

### Testing
- **Jest** - Testing framework
- **Supertest** - HTTP testing library

## Issue Resolutions

This project integrates solutions for multiple issues:

- **VT-257**: Optimize preview mode performance ✅
- **VT-250**: Ensure all profile information displays in preview ✅
- **VT-253**: Add authentication check for preview access ✅
- **VT-270**: Resolve conflicts and merge pull requests ✅

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Future Enhancements

- Database integration (currently using in-memory storage)
- Social authentication (OAuth)
- Custom domains for profiles
- Analytics for link clicks
- Theme customization
- Link scheduling
- Profile templates
- Export/import functionality

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

Built with performance best practices, modern React patterns, and secure authentication standards.
