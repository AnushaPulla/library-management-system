# Library Management Frontend - Deployment Guide

## Prerequisites for Running Frontend

1. **Node.js** (v14 or higher)
2. **npm** or **yarn**
3. **Backend API** running on `http://localhost:5000` (see backend setup)
4. **Google OAuth Credentials** (for Google login feature)

## Setup Instructions

### Step 1: Install Dependencies

```bash
cd /mnt/c/Users/anush/OneDrive/Desktop/fullstack/frontend
npm install
```

This will install all required packages:
- react & react-dom
- react-router-dom (routing)
- axios (HTTP client)
- bootstrap & react-bootstrap (UI framework)
- react-toastify (notifications)
- js-cookie (cookie management)
- react-icons (icons)

### Step 2: Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cat > .env << EOF
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
REACT_APP_ENV=development
EOF
```

**Important:** Get your Google OAuth Client ID from [Google Cloud Console](https://console.cloud.google.com/)

### Step 3: Verify Backend is Running

The frontend expects the backend API at `http://localhost:5000/api`. Make sure:

```bash
# Check if backend is running
curl http://localhost:5000/api/health

# Expected response: {"status": "ok"}
```

If backend is not running, start it first:

```bash
cd ../backend
npm install
npm start
# Should run on port 5000
```

### Step 4: Start Frontend Development Server

```bash
npm start
```

The application will:
- Start on `http://localhost:3000`
- Auto-reload when you make changes
- Show compilation errors in the browser

## Testing the Application

### 1. Test Registration
- Navigate to `/register`
- Create a new account
- Should redirect to `/dashboard`

### 2. Test Login
- Navigate to `/login`
- Use your created credentials
- Should display dashboard

### 3. Test Google OAuth
- Click "Sign in with Google"
- Should authenticate and redirect

### 4. Test Book Browsing
- Navigate to `/books`
- Search for books
- Apply filters

### 5. Test Borrowing
- Click on a book
- Click "Borrow Book"
- Select duration
- Should appear in "My Borrowings"

### 6. Test Profile
- Navigate to `/profile`
- Edit and save profile information

## Production Build

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `build/` folder:
- Minified JavaScript
- Optimized CSS
- Optimized images
- Production environment variables

### Serve Production Build Locally

```bash
npm install -g serve
serve -s build
```

Access at `http://localhost:3000`

### Deploy to Hosting Services

#### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
# Follow prompts
```

#### Option 2: Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

#### Option 3: Docker
```dockerfile
FROM node:16 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:16
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/build ./build
EXPOSE 3000
CMD ["serve", "-s", "build", "-l", "3000"]
```

Build and run:
```bash
docker build -t library-frontend .
docker run -p 3000:3000 library-frontend
```

## Configuration for Different Environments

### Development (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
REACT_APP_GOOGLE_CLIENT_ID=your_dev_google_id
```

### Staging (.env.staging)
```
REACT_APP_API_URL=https://staging-api.yourdomain.com/api
REACT_APP_ENV=staging
REACT_APP_GOOGLE_CLIENT_ID=your_staging_google_id
```

### Production (.env.production)
```
REACT_APP_API_URL=https://api.yourdomain.com/api
REACT_APP_ENV=production
REACT_APP_GOOGLE_CLIENT_ID=your_prod_google_id
```

Load environment:
```bash
# For staging
REACT_APP_API_URL=https://staging-api.yourdomain.com/api npm start

# For production
npm run build
```

## Backend API Requirements

The backend must provide these endpoints:

### Authentication
```
POST   /auth/login              # User login
POST   /auth/register           # User registration
POST   /auth/google             # Google OAuth login
GET    /auth/verify             # Verify JWT token
```

### Books
```
GET    /books                   # Get all books (with pagination)
GET    /books/{id}              # Get book details
POST   /books                   # Create book (admin)
PUT    /books/{id}              # Update book (admin)
DELETE /books/{id}              # Delete book (admin)
GET    /books/search            # Search books
```

### Borrowing
```
POST   /books/{id}/borrow       # Borrow book
POST   /borrowings/{id}/return  # Return book
GET    /borrowings              # Get user borrowings
GET    /borrowings/{id}         # Get borrowing details
POST   /borrowings/{id}/renew   # Renew book
```

### Users
```
GET    /users/profile           # Get user profile
PUT    /users/profile           # Update profile
```

## Troubleshooting

### Issue: Cannot connect to backend
```
Error: Failed to fetch from http://localhost:5000/api
```
**Solution:**
1. Check backend is running: `curl http://localhost:5000`
2. Check CORS is enabled in backend
3. Verify API_URL in .env

### Issue: Google OAuth not working
```
Error: Google login failed
```
**Solution:**
1. Verify GOOGLE_CLIENT_ID is correct
2. Check Google Console for authorized URLs
3. Ensure redirect URI matches: `http://localhost:3000`

### Issue: Build fails
```
Error: webpack compilation failed
```
**Solution:**
1. Clear cache: `rm -rf node_modules && npm install`
2. Check Node version: `node --version`
3. Check for syntax errors in code

### Issue: Blank page after login
```
Page shows blank or infinite spinner
```
**Solution:**
1. Check browser console for errors
2. Verify JWT token is in cookies
3. Check AuthContext is wrapping app
4. Clear browser cache and cookies

## Performance Optimization

### Code Splitting
Routes are automatically code-split for better performance.

### Image Optimization
Book cover images should be optimized:
- Format: WebP or JPEG
- Size: < 500KB
- Dimensions: 250x350 (book card)

### Bundle Analysis
```bash
npm install --save-dev @craco/craco webpack-bundle-analyzer
```

## Security Checklist

- [ ] HTTPS enabled in production
- [ ] Cross-Origin Resource Sharing (CORS) configured
- [ ] API rate limiting enabled
- [ ] Input validation implemented
- [ ] XSS protection enabled
- [ ] CSRF tokens used
- [ ] Secrets not committed to repository
- [ ] Environment variables properly configured

## Monitoring & Debugging

### Browser DevTools
1. Press F12 to open DevTools
2. Use React DevTools extension
3. Check Network tab for API calls
4. Monitor Console for errors

### Network Requests
All API calls are logged. Check Network tab in DevTools:
- Status codes
- Response times
- Request/Response headers
- Payload data

### Local Storage
Profile data is cached in localStorage:
```javascript
localStorage.getItem('user') // Get cached user
localStorage.clear()         // Clear all storage
```

## Performance Tips

1. **Use Production Build**: `npm run build`
2. **Enable Gzip Compression**: Configure in web server
3. **Cache Static Assets**: Set appropriate cache headers
4. **Optimize Images**: Use WebP format
5. **Lazy Load Components**: Already implemented in routes

## Backup & Recovery

### Database Backups
The frontend doesn't handle backups (backend responsibility), but ensure:
- Backend database is regularly backed up
- User data is secure
- Images/files are stored safely

### state Recovery
User session is stored in:
- JWT token in cookies (7-day expiry)
- User data in localStorage
- Session data in React state

Clear all:
```javascript
localStorage.clear();
Cookies.clear();
// Then reload page
```

## Support & Resources

- **React Docs**: https://react.dev
- **Bootstrap Docs**: https://getbootstrap.com
- **Axios Docs**: https://axios-http.com
- **React Router**: https://reactrouter.com
- **Issue Reports**: Check GitHub Issues

## Next Steps

1. ✅ Install dependencies (`npm install`)
2. ✅ Configure `.env` file
3. ✅ Start backend API
4. ✅ Start frontend (`npm start`)
5. ✅ Test all features
6. ✅ Build for production (`npm run build`)
7. ✅ Deploy to hosting service

Happy deploying! 🚀
