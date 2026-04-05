import React, { useState } from 'react';
import { Card, Button, Modal, Form } from 'react-bootstrap';
import { FaDownload, FaEye } from 'react-icons/fa';
import borrowService from '../services/borrowService';
import { toast } from 'react-toastify';
import '../styles/bookcard.css';

const BookCard = ({ book, onBorrow, isBorrowed }) => {
  const [showModal, setShowModal] = useState(false);
  const [returnDate, setReturnDate] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBorrowClick = () => {
    setShowModal(true);
  };

  const handleBorrow = async () => {
    if (!returnDate) {
      toast.error('Please select a return date');
      return;
    }

    setLoading(true);
    try {
      await borrowService.borrowBook(book._id, returnDate);
      toast.success('Book borrowed successfully!');
      setShowModal(false);
      setReturnDate('');
      if (onBorrow) onBorrow();
    } catch (error) {
      toast.error(error.message || 'Failed to borrow book');
    } finally {
      setLoading(false);
    }
  };

  const getTodayDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    return today.toISOString().split('T')[0];
  };

  return (
    <>
      <Card className="book-card h-100 shadow-sm">
        <div className="book-cover">
          <img
            src={book.coverImage || 'https://via.placeholder.com/250x350?text=No+Cover'}
            alt={book.title}
            className="card-img-top"
          />
          <div className="book-overlay">
            <Button variant="primary" size="sm" className="me-2">
              <FaEye /> View
            </Button>
          </div>
        </div>
        <Card.Body>
          <Card.Title className="text-truncate">{book.title}</Card.Title>
          <Card.Text className="text-muted small">
            by {book.author}
          </Card.Text>
          <Card.Text className="text-muted small">
            Category: {book.category}
          </Card.Text>
          <div className="book-info">
            <small className="text-success">
              Available: {book.availableCopies || 0}
            </small>
          </div>
        </Card.Body>
        <Card.Footer className="bg-light">
          <Button
            variant="success"
            size="sm"
            className="w-100"
            onClick={handleBorrowClick}
            disabled={isBorrowed || (book.availableCopies === 0)}
          >
            <FaDownload className="me-2" />
            {isBorrowed ? 'Already Borrowed' : 'Borrow'}
          </Button>
        </Card.Footer>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Borrow Book</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h6>{book.title}</h6>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Return Date</Form.Label>
              <Form.Control
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={getTodayDate()}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => {
              setShowModal(false);
              setReturnDate('');
            }}
          >
            Close
          </Button>
          <Button
            variant="success"
            onClick={handleBorrow}
            disabled={loading}
          >
            {loading ? 'Borrowing...' : 'Confirm Borrow'}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default BookCard;
