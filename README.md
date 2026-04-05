# Library Management System

A full-stack library management website with a React frontend and a Spring Boot backend.

## Stack

- Frontend: React, Bootstrap, Axios
- Backend: Spring Boot, Spring Data JPA, H2

## Features

- Visual dashboard with live collection stats
- Searchable book catalog with availability filters
- Add, edit, and delete books
- Register authors and members
- Borrow and return books from the dashboard
- Seed data for a quick first run

## Local setup

### Backend

```bash
cd backend
mvn spring-boot:run
```

The API runs on `http://localhost:5050`.

### Frontend

```bash
cd frontend
npm install
npm start
```

The app uses `REACT_APP_API_URL=http://localhost:5050/api`.

## Production build

```bash
cd frontend
$env:BUILD_PATH='dist'; node node_modules/react-scripts/bin/react-scripts.js build
```

## Deployment notes

- Frontend can be deployed to Vercel or Netlify from the `frontend` directory.
- Backend can be deployed to Render as a Java web service from the `backend` directory.
- The backend already accepts localhost plus `vercel.app` and `netlify.app` origins.
- Set `REACT_APP_API_URL` on the frontend host to your deployed backend URL plus `/api`.
- Set `PORT` on the backend host if the platform requires it.
