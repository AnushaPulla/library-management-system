# Library Management Backend

This is a Spring Boot backend for a library management system.

## Features

- Manage Authors, Books, Users, and Loans
- RESTful APIs
- H2 file-based database
- Book cover image support through `imageUrl`
- CORS enabled for frontend integration

## API Endpoints

### Authors
- GET /api/authors - Get all authors
- GET /api/authors/{id} - Get author by ID
- POST /api/authors - Create author
- PUT /api/authors/{id} - Update author
- DELETE /api/authors/{id} - Delete author

### Books
- GET /api/books - Get all books
- GET /api/books/available - Get available books
- GET /api/books/{id} - Get book by ID
- POST /api/books - Create book
- PUT /api/books/{id} - Update book
- DELETE /api/books/{id} - Delete book

### Users
- GET /api/users - Get all users
- GET /api/users/{id} - Get user by ID
- POST /api/users - Create user
- PUT /api/users/{id} - Update user
- DELETE /api/users/{id} - Delete user

### Loans
- GET /api/loans - Get all loans
- GET /api/loans/{id} - Get loan by ID
- POST /api/loans - Create loan
- POST /api/loans/borrow?userId={userId}&bookId={bookId} - Borrow book
- POST /api/loans/return/{loanId} - Return book
- DELETE /api/loans/{id} - Delete loan

## Running the Application

1. Ensure Java 17 and Maven are installed.
2. Run `mvn spring-boot:run`
3. The application will start on http://localhost:5050
4. H2 Console: http://localhost:5050/h2-console

## Database

Uses an H2 file-based database.

- Database file is created automatically at `data/librarydb.mv.db`
- Tables are created automatically from the JPA entities
- Data is preserved between application restarts
- Sample books are inserted automatically the first time the app starts

## Book CRUD Examples

Create a book:

```json
POST /api/books
Content-Type: application/json

{
  "title": "Atomic Habits",
  "isbn": "9780735211292",
  "imageUrl": "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
  "available": true,
  "author": {
    "id": 1
  }
}
```

Update a book:

```json
PUT /api/books/1
Content-Type: application/json

{
  "title": "Atomic Habits - Updated",
  "isbn": "9780735211292",
  "imageUrl": "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
  "available": false,
  "author": {
    "id": 1
  }
}
```

Delete a book:

```text
DELETE /api/books/1
```
