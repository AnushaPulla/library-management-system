# Getting Started with Library Management Frontend

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Git

## Quick Start

### 1. Clone & Navigate to Project
```bash
cd /mnt/c/Users/anush/OneDrive/Desktop/fullstack/frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
REACT_APP_ENV=development
```

### 4. Start Development Server
```bash
npm start
```

The application will open at `http://localhost:3000`

## Project Structure Overview

```
frontend/
├── src/
│   ├── pages/              # Page components
│   ├── components/         # Reusable components
│   ├── services/           # API services
│   ├── context/            # Auth context
│   ├── styles/             # CSS files
│   ├── App.js              # Main component
│   └── index.js            # Entry point
├── public/                 # Static assets
├── package.json            # Dependencies
└── .env.example            # Environment variables
```

## Key Features Implemented

### Authentication
- Email/Password registration and login
- Google OAuth integration
- JWT token management
- Protected routes

### Books Management
- Browse all books
- Search and filter functionality
- Book details page
- Availability status

### Borrowing System
- Borrow books with custom duration
- View active loans
- Return books
- View borrowing history

### User Profile
- View user information
- Edit profile details
- Account statistics

## Available Scripts

### Development
```bash
npm start          # Start development server
npm test           # Run tests
```

### Production
```bash
npm run build      # Create production build
```

## Component Structure

### Pages
- **Login.js** - User login page with Google OAuth
- **Register.js** - User registration page
- **Dashboard.js** - Main dashboard with statistics
- **Books.js** - Browse and search books
- **BookDetail.js** - Individual book details
- **MyBorrowings.js** - User's borrowed books
- **Profile.js** - User profile management

### Components
- **Navbar.js** - Navigation bar
- **ProtectedRoute.js** - Route protection
- **BookCard.js** - Book display card
- **SearchBar.js** - Search functionality

### Services
- **api.js** - Axios configuration
- **authService.js** - Auth API calls
- **bookService.js** - Book API calls
- **borrowService.js** - Borrowing API calls

### Context
- **AuthContext.js** - User authentication state

## API Integration Notes

The frontend expects the backend API to be running on `http://localhost:5000`. Make sure your backend is running before starting the frontend.

### Key API Endpoints Used:

**Auth:**
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/google

**Books:**
- GET /api/books
- GET /api/books/{id}

**Borrowing:**
- POST /api/books/{id}/borrow
- POST /api/borrowings/{id}/return
- GET /api/borrowings

## Styling Guidelines

The project uses Bootstrap 5 with custom CSS. Color scheme:
- Primary: #667eea
- Secondary: #764ba2
- Success: #11998e / #38ef7d
- Warning: #f59e0b
- Danger: #ef4444

## Troubleshooting

### Port 3000 is already in use
```bash
PORT=3001 npm start
```

### Clear cache and reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build for production
```bash
npm run build
# Serves the build folder
npx serve -s build
```

## Browser DevTools

Use React Developer Tools browser extension for debugging:
- Chrome: React Developer Tools
- Firefox: React Developer Tools

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/your-feature

# Make changes and commit
git add .
git commit -m "Add your feature"

# Push to repository
git push origin feature/your-feature
```

## Support & Resources

- React Documentation: https://react.dev
- Bootstrap Documentation: https://getbootstrap.com
- React Router: https://reactrouter.com
- Axios: https://axios-http.com

## Next Steps

1. Make sure the backend is running on port 5000
2. Set up Google OAuth credentials
3. Start the development server
4. Test authentication flow
5. Try borrowing/returning books

Happy coding! 🚀
