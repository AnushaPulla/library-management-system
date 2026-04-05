# Library Management Frontend

A Modern React-based Frontend for a Library Management System with user authentication, book browsing, borrowing system, and user profile management.

## Features

- ✅ **User Authentication** - Login/Register with Email and Google OAuth
- ✅ **Dashboard** - Welcome dashboard with library statistics
- ✅ **Book Management** - Browse, search, and filter books
- ✅ **Borrowing System** - Borrow and return books with due date management
- ✅ **User Profile** - Manage user profile and account details
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ✅ **Modern UI** - Built with Bootstrap 5 and custom CSS

## Tech Stack

- **Frontend Framework** - React 18
- **Routing** - React Router v6
- **Styling** - Bootstrap 5 + Custom CSS
- **HTTP Client** - Axios
- **State Management** - React Context API
- **Toast Notifications** - React Toastify
- **Icons** - React Icons
- **Authentication** - JWT with Google OAuth

## Project Structure

```
frontend/
├── public/                 # Static files
├── src/
│   ├── components/        # Reusable components
│   │   ├── Navbar.js
│   │   ├── ProtectedRoute.js
│   │   ├── BookCard.js
│   │   └── SearchBar.js
│   ├── pages/            # Page components
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Dashboard.js
│   │   ├── Books.js
│   │   ├── BookDetail.js
│   │   ├── BorrowedBooks.js
│   │   ├── MyBorrowings.js
│   │   └── Profile.js
│   ├── services/         # API services
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── bookService.js
│   │   └── borrowService.js
│   ├── context/          # Context API
│   │   └── AuthContext.js
│   ├── styles/           # CSS files
│   │   ├── index.css
│   │   ├── Auth.css
│   │   ├── Dashboard.css
│   │   ├── Books.css
│   │   ├── Navbar.css
│   │   ├── Profile.css
│   │   ├── MyBorrowings.css
│   │   └── ...
│   ├── App.js           # Main app component
│   └── index.js         # Entry point
├── package.json         # Dependencies
└── .env.example         # Environment variables template
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Configure environment variables:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
```

## Running the Application

### Development Mode
```bash
npm start
```
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Production Build
```bash
npm run build
```
Builds the app for production to the `build` folder.

### Testing
```bash
npm test
```
Launches the test runner in interactive watch mode.

## Available Routes

- `/` - Home (redirects to dashboard or login)
- `/login` - User login page
- `/register` - User registration page
- `/dashboard` - Dashboard (authenticated)
- `/books` - Browse all books (authenticated)
- `/books/:id` - Book details (authenticated)
- `/my-borrowings` - User's borrowed books (authenticated)
- `/profile` - User profile (authenticated)

## API Integration

The frontend expects a backend API running on `http://localhost:5000`. Key endpoints:

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/google` - Google login
- `GET /api/auth/verify` - Verify token

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get book details
- `POST /api/books` - Create book (admin)
- `PUT /api/books/:id` - Update book (admin)
- `DELETE /api/books/:id` - Delete book (admin)

### Borrowing
- `POST /api/books/:id/borrow` - Borrow book
- `POST /api/borrowings/:id/return` - Return book
- `GET /api/borrowings` - Get user borrowings

### Profile
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

## Key Features Explained

### Authentication
- JWT-based authentication with cookies
- Google OAuth integration
- Automatic token refresh
- Protected routes

### Book Management
- Search and filter books
- Pagination support
- Book details with rating and description
- Book availability status

### Borrowing System
- Borrow with custom duration
- Due date tracking
- Renewal functionality
- Return book management

### User Profile
- View and edit user information
- Account statistics
- Member since date

## Styling

The application uses Bootstrap 5 for base styling with custom CSS for enhanced design:

- **Color Scheme**: Purple gradient (Primary: #667eea, Secondary: #764ba2)
- **Responsive**: Mobile-first design approach
- **Animations**: Smooth transitions and hover effects
- **Accessibility**: WCAG 2.1 AA compliant

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API URL | `http://localhost:5000/api` |
| `REACT_APP_GOOGLE_CLIENT_ID` | Google OAuth Client ID | `your_client_id.apps.googleusercontent.com` |

## Contributing

1. Create a feature branch
2. Commit your changes
3. Push to the branch
4. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email support@library.com or open an issue on GitHub.
