import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Card,
  Button,
  Form,
  Spinner,
  Pagination,
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaSearch, FaPlus, FaStar } from 'react-icons/fa';
import api from '../services/api';
import bookService from '../services/bookService';
import { toast } from 'react-toastify';
import '../styles/Books.css';

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('-createdAt');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: 12,
        sort: sortBy,
      };

      if (searchTerm) {
        params.search = searchTerm;
      }
      if (filterStatus !== 'all') {
        params.status = filterStatus;
      }

      const response = await api.get('/books', { params });
      setBooks(response.data.books);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      toast.error('Failed to load books');
    } finally {
      setLoading(false);
    }
  }, [searchTerm, filterStatus, sortBy, page]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPage(1);
  };

  const handleDelete = async (bookId) => {
    if (!window.confirm('Delete this book permanently?')) return;
    try {
      await bookService.deleteBook(bookId);
      toast.success('Book deleted successfully');
      fetchBooks();
    } catch (error) {
      toast.error('Failed to delete book');
    }
  };

  return (
    <Container fluid className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold">Library Books</h1>
        <Link to="/books/add">
          <Button variant="success">
            <FaPlus className="me-2" /> Add Book
          </Button>
        </Link>
      </div>

      {/* Search and Filters */}
      <Card className="mb-4 filter-card">
        <Card.Body>
          <div className="filter-grid">
            <div>
              <Form.Group>
                <Form.Label className="fw-bold">Search Books</Form.Label>
                <div className="input-group">
                  <span className="input-group-text">
                    <FaSearch />
                  </span>
                  <Form.Control
                    type="text"
                    placeholder="Search by title, author, ISBN..."
                    value={searchTerm}
                    onChange={handleSearch}
                  />
                </div>
              </Form.Group>
            </div>

            <div>
              <Form.Group>
                <Form.Label className="fw-bold">Status</Form.Label>
                <Form.Select
                  value={filterStatus}
                  onChange={(e) => {
                    setFilterStatus(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="all">All Books</option>
                  <option value="available">Available</option>
                  <option value="borrowed">Borrowed</option>
                </Form.Select>
              </Form.Group>
            </div>

            <div>
              <Form.Group>
                <Form.Label className="fw-bold">Sort By</Form.Label>
                <Form.Select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="-createdAt">Newest</option>
                  <option value="title">Title (A-Z)</option>
                  <option value="author">Author (A-Z)</option>
                  <option value="-rating">Highest Rated</option>
                </Form.Select>
              </Form.Group>
            </div>
          </div>
        </Card.Body>
      </Card>

      {/* Books Grid */}
      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
        </div>
      ) : books.length > 0 ? (
        <>
          <div className="books-grid-container mb-4">
            {books.map((book) => (
              <Card className="book-card h-100 shadow-sm hover-card" key={book._id}>
                {book.coverImage && (
                  <Card.Img
                    variant="top"
                    src={book.coverImage}
                    alt={book.title}
                    className="book-image"
                  />
                )}
                <Card.Body>
                    <Card.Title className="text-truncate fw-bold">
                      {book.title}
                    </Card.Title>
                    <Card.Subtitle className="mb-2 text-muted text-truncate">
                      {book.author}
                    </Card.Subtitle>

                    <div className="mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <FaStar className="text-warning me-1" />
                        <span className="fw-bold">{book.rating || 'N/A'}</span>
                      </div>
                      <p className="text-muted small mb-2">ISBN: {book.isbn}</p>
                    </div>

                    <div className="mb-3">
                      <span
                        className={`badge ${
                          book.status === 'available'
                            ? 'bg-success'
                            : 'bg-warning'
                        }`}
                      >
                        {book.status}
                      </span>
                    </div>
                  </Card.Body>
                  <Card.Footer className="bg-white border-top">
                    <div className="d-flex gap-2">
                      <Link to={`/books/${book._id}`} className="flex-grow-1">
                        <Button variant="primary" size="sm" className="w-100">
                          View
                        </Button>
                      </Link>
                      <Link to={`/books/edit/${book._id}`} className="flex-grow-1">
                        <Button variant="warning" size="sm" className="w-100">
                          Edit
                        </Button>
                      </Link>
                      <Button
                        variant="danger"
                        size="sm"
                        className="w-100"
                        onClick={() => handleDelete(book._id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </Card.Footer>
                </Card>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-center mt-4">
              <Pagination>
                <Pagination.First
                  onClick={() => setPage(1)}
                  disabled={page === 1}
                />
                <Pagination.Prev
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                />
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <Pagination.Item
                    key={p}
                    active={p === page}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </Pagination.Item>
                ))}
                <Pagination.Next
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                />
                <Pagination.Last
                  onClick={() => setPage(totalPages)}
                  disabled={page === totalPages}
                />
              </Pagination>
            </div>
          )}
        </>
      ) : (
        <Card className="text-center py-5">
          <Card.Body>
            <h5 className="text-muted">No books found</h5>
            <p className="text-muted">Try adjusting your search filters</p>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default Books;
