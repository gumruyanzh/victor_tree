# victor_tree

A profile link tree application with secure preview mode authentication.

## Overview

Victor Tree is a link-in-bio style application that allows users to create profile pages with multiple links. The application includes a secure preview mode that only allows profile owners to view unpublished or hidden links.

## Key Feature: Preview Mode Authentication (VT-253)

This implementation addresses **VT-253**: Add authentication check for preview access.

### Security Implementation

The preview mode is secured through a multi-layered authentication approach:

1. **URL Parameter Detection**: Preview mode is activated via `?preview=true` URL parameter
2. **Authentication Check**: Users must be logged in to access preview mode
3. **Authorization Check**: Only the profile owner can access their own preview mode
4. **Link Filtering**:
   - Public mode: Shows only visible links
   - Preview mode: Shows all links (including hidden/draft links)

### How It Works

```
Public Access:
GET /api/profile/johndoe
→ Returns profile with only visible links (no authentication required)

Preview Access (Unauthorized):
GET /api/profile/johndoe?preview=true
→ Returns 401 Unauthorized (authentication required)

Preview Access (Wrong User):
GET /api/profile/johndoe?preview=true
Authorization: Bearer <janedoe-token>
→ Returns 403 Forbidden (only owner can preview)

Preview Access (Owner):
GET /api/profile/johndoe?preview=true
Authorization: Bearer <johndoe-token>
→ Returns profile with all links including hidden ones
```

## Architecture

### Middleware Stack

1. **optionalAuth**: Attempts to authenticate user from token (doesn't block if no token)
2. **checkPreviewAccess**: Validates preview mode authorization
   - Checks if preview mode is requested
   - Verifies user is authenticated
   - Confirms user is the profile owner

### File Structure

```
src/
├── middleware/
│   ├── auth.js              # Authentication middleware
│   └── previewAuth.js       # Preview mode authorization (VT-253 implementation)
├── controllers/
│   ├── authController.js    # Authentication logic
│   └── profileController.js # Profile and preview logic
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   └── profileRoutes.js     # Profile endpoints
└── server.js                # Express app setup

__tests__/
├── previewAuth.test.js      # Preview authentication tests
└── auth.test.js             # General authentication tests
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Profiles

- `GET /api/profile/:username` - Get public profile
- `GET /api/profile/:username?preview=true` - Get preview (owner only)
- `PUT /api/profile/:username` - Update profile (authenticated)

## Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Update JWT_SECRET in .env
```

## Running the Application

```bash
# Development mode
npm run dev

# Production mode
npm start

# Run tests
npm test
```

## Testing

The test suite includes comprehensive tests for preview mode authentication:

- Public access without authentication
- Preview access denial without authentication
- Preview access denial for non-owners
- Preview access success for owners
- Link visibility in different modes
- Edge cases (expired tokens, malformed tokens, etc.)

Run tests with:
```bash
npm test
```

## Security Considerations

1. **JWT Authentication**: Secure token-based authentication
2. **HTTP-only Cookies**: Prevents XSS attacks
3. **Owner Verification**: Multiple layers of ownership verification
4. **Password Hashing**: bcrypt for secure password storage
5. **Token Expiration**: 7-day token lifetime

## Environment Variables

- `PORT`: Server port (default: 3000)
- `JWT_SECRET`: Secret key for JWT signing (required in production)
- `NODE_ENV`: Environment (development/production/test)

## Future Enhancements

- Database integration (currently using in-memory storage)
- Social authentication (OAuth)
- Custom domains for profiles
- Analytics for link clicks
- Theme customization
- Link scheduling

## License

MIT