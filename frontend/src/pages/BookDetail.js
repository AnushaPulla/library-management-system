import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,

  Card,
  Button,
  Spinner,
  Badge,
  Modal,
  Form,
} from 'react-bootstrap';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { FaStar, FaArrowLeft } from 'react-icons/fa';
import api from '../services/api';
import bookService from '../services/bookService';
import { toast } from 'react-toastify';
import '../styles/BookDetail.css';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBorrowModal, setShowBorrowModal] = useState(false);
  const [borrowPeriod, setBorrowPeriod] = useState('14');
  const [borrowing, setBorrowing] = useState(false);

  const fetchBookDetail = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get(`/books/${id}`);
      setBook(response.data);
    } catch (error) {
      toast.error('Failed to load book details');
      navigate('/books');
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    fetchBookDetail();
  }, [fetchBookDetail]);

  const handleBorrow = async () => {
    try {
      setBorrowing(true);
      await api.post(`/books/${id}/borrow`, {
        borrowPeriodDays: parseInt(borrowPeriod),
      });
      toast.success('Book borrowed successfully!');
      setShowBorrowModal(false);
      fetchBookDetail();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to borrow book');
    } finally {
      setBorrowing(false);
    }
  };

  const handleReturn = async () => {
    try {
      await api.post(`/books/${id}/return`);
      toast.success('Book returned successfully!');
      fetchBookDetail();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to return book');
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
        <Spinner animation="border" />
      </div>
    );
  }

  if (!book) {
    return (
      <Container className="py-5">
        <h3 className="text-center text-muted">Book not found</h3>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Button
        variant="link"
        className="mb-4 p-0"
        onClick={() => navigate('/books')}
      >
        <FaArrowLeft className="me-2" /> Back to Books
      </Button>

      <div className="book-detail-layout">
        {/* Book Image */}
        <div>
          {book.coverImage ? (
            <Card className="book-cover-card">
              <Card.Img src={book.coverImage} alt={book.title} />
            </Card>
          ) : (
            <Card className="book-cover-placeholder">
              <Card.Body className="d-flex align-items-center justify-content-center">
                <span className="text-muted">No Cover Image</span>
              </Card.Body>
            </Card>
          )}
        </div>

        {/* Book Details */}
        <div>
          <Card className="mb-4">
            <Card.Body>
              <h2 className="fw-bold mb-2">{book.title}</h2>
              <h5 className="text-muted mb-4">by {book.author}</h5>

              <div className="mb-3">
                <div className="d-flex align-items-center mb-2">
                  <FaStar className="text-warning me-2" />
                  <span className="fw-bold">{book.rating || 'Not rated'}</span>
                </div>
              </div>

              <div className="mb-3">
                <p>
                  <strong>ISBN:</strong> {book.isbn}
                </p>
                <p>
                  <strong>Publication Year:</strong> {book.publicationYear}
                </p>
                <p>
                  <strong>Publisher:</strong> {book.publisher || 'N/A'}
                </p>
                <p>
                  <strong>Category:</strong> {book.category || 'N/A'}
                </p>
                <p>
                  <strong>Pages:</strong> {book.pages || 'N/A'}
                </p>
              </div>

              <div className="mb-4">
                <Badge
                  bg={book.status === 'available' ? 'success' : 'warning'}
                  className="p-2"
                >
                  {book.status.toUpperCase()}
                </Badge>
              </div>

              <div className="d-flex flex-wrap gap-2">
                <Link to={`/books/edit/${book._id}`}>
                  <Button variant="warning" size="lg">
                    Edit
                  </Button>
                </Link>
                <Button
                  variant="danger"
                  size="lg"
                  onClick={async () => {
                    if (window.confirm('Delete this book?')) {
                      try {
                        await bookService.deleteBook(book._id);
                        toast.success('Book deleted');
                        navigate('/books');
                      } catch (error) {
                        toast.error('Failed to delete book');
                      }
                    }
                  }}
                >
                  Delete
                </Button>
                {book.status === 'available' ? (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => setShowBorrowModal(true)}
                  >
                    Borrow Book
                  </Button>
                ) : (
                  <>
                    <Button variant="secondary" size="lg" disabled>
                      Out of Stock
                    </Button>
                    {book.borrowedBy && (
                      <Button
                        variant="warning"
                        size="lg"
                        onClick={handleReturn}
                      >
                        Return Book
                      </Button>
                    )}
                  </>
                )}
              </div>
            </Card.Body>
          </Card>

          {/* Description */}
          {book.description && (
            <Card>
              <Card.Header className="bg-light">
                <h5 className="mb-0">Description</h5>
              </Card.Header>
              <Card.Body>
                <p>{book.description}</p>
              </Card.Body>
            </Card>
          )}
        </div>
      </div>

      {/* Borrow Modal */}
      <Modal show={showBorrowModal} onHide={() => setShowBorrowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Borrow Book</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label className="fw-bold">Borrow Period (Days)</Form.Label>
              <Form.Select
                value={borrowPeriod}
                onChange={(e) => setBorrowPeriod(e.target.value)}
              >
                <option value="7">7 days</option>
                <option value="14">14 days</option>
                <option value="21">21 days</option>
                <option value="30">30 days</option>
              </Form.Select>
              <Form.Text className="d-block mt-2">
                Note: You can renew the book before the due date if needed.
              </Form.Text>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowBorrowModal(false)}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleBorrow}
            disabled={borrowing}
          >
            {borrowing ? 'Processing...' : 'Confirm Borrow'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default BookDetail;
