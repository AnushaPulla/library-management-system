import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Table, Button, Badge, Spinner, Modal } from 'react-bootstrap';
import { FaArrowLeft, FaCalendarAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import borrowService from '../services/borrowService';
import '../styles/borrowed.css';

const BorrowedBooks = () => {
  const { user } = useAuth();
  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [selectedBorrow, setSelectedBorrow] = useState(null);
  const [returning, setReturning] = useState(false);

  useEffect(() => {
    fetchUserBorrows();
  }, [user]);

  const fetchUserBorrows = async () => {
    try {
      setLoading(true);
      const response = await borrowService.getUserBorrows(user?._id);
      setBorrows(response.borrows || []);
    } catch (error) {
      toast.error('Failed to fetch borrowed books');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleReturnClick = (borrow) => {
    setSelectedBorrow(borrow);
    setShowReturnModal(true);
  };

  const handleReturnBook = async () => {
    if (!selectedBorrow) return;

    setReturning(true);
    try {
      await borrowService.returnBook(selectedBorrow._id);
      toast.success('Book returned successfully!');
      setShowReturnModal(false);
      setSelectedBorrow(null);
      fetchUserBorrows();
    } catch (error) {
      toast.error('Failed to return book');
      console.error(error);
    } finally {
      setReturning(false);
    }
  };

  const getReturnStatus = (borrow) => {
    if (borrow.returnedDate) {
      return { status: 'Returned', variant: 'success' };
    }

    const returnDate = new Date(borrow.returnDate);
    const today = new Date();
    const daysLeft = Math.ceil((returnDate - today) / (1000 * 60 * 60 * 24));

    if (daysLeft < 0) {
      return { status: 'Overdue', variant: 'danger' };
    } else if (daysLeft <= 3) {
      return { status: `Returning Soon (${daysLeft}d)`, variant: 'warning' };
    } else {
      return { status: `${daysLeft} days left`, variant: 'info' };
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <Spinner animation="border" />
      </div>
    );
  }

  const activeBorrows = borrows.filter((b) => !b.returnedDate);
  const returnedBorrows = borrows.filter((b) => b.returnedDate);

  return (
    <Container fluid className="borrowed-container py-4">
      <Row className="mb-4">
        <Col>
          <h2>My Borrowed Books</h2>
          <p className="text-muted">Manage your borrowed books and return dates</p>
        </Col>
      </Row>

      {/* Active Borrows */}
      <Row className="mb-4">
        <Col>
          <h4 className="mb-3">Active Loans</h4>
          {activeBorrows.length > 0 ? (
            <div className="table-responsive">
              <Table striped bordered hover>
                <thead className="table-light">
                  <tr>
                    <th>Book Title</th>
                    <th>Author</th>
                    <th>Borrowed Date</th>
                    <th>Return Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {activeBorrows.map((borrow) => {
                    const statusInfo = getReturnStatus(borrow);
                    return (
                      <tr key={borrow._id}>
                        <td className="fw-bold">{borrow.book?.title}</td>
                        <td>{borrow.book?.author}</td>
                        <td>{new Date(borrow.borrowDate).toLocaleDateString()}</td>
                        <td>{new Date(borrow.returnDate).toLocaleDateString()}</td>
                        <td>
                          <Badge bg={statusInfo.variant}>{statusInfo.status}</Badge>
                        </td>
                        <td>
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => handleReturnClick(borrow)}
                          >
                            <FaArrowLeft className="me-2" />
                            Return
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </div>
          ) : (
            <p className="text-muted text-center py-4">No active loans</p>
          )}
        </Col>
      </Row>

      {/* Returned Books */}
      {returnedBorrows.length > 0 && (
        <Row>
          <Col>
            <h4 className="mb-3">Return History</h4>
            <div className="table-responsive">
              <Table striped bordered>
                <thead className="table-light">
                  <tr>
                    <th>Book Title</th>
                    <th>Author</th>
                    <th>Borrowed</th>
                    <th>Returned</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {returnedBorrows.map((borrow) => {
                    const borrowDate = new Date(borrow.borrowDate);
                    const returnDate = new Date(borrow.returnedDate);
                    const daysHeld = Math.ceil((returnDate - borrowDate) / (1000 * 60 * 60 * 24));

                    return (
                      <tr key={borrow._id}>
                        <td>{borrow.book?.title}</td>
                        <td>{borrow.book?.author}</td>
                        <td>{borrowDate.toLocaleDateString()}</td>
                        <td>{returnDate.toLocaleDateString()}</td>
                        <td>{daysHeld} days</td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </div>
          </Col>
        </Row>
      )}

      {/* Return Confirmation Modal */}
      <Modal show={showReturnModal} onHide={() => setShowReturnModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Return Book</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedBorrow && (
            <>
              <h6>{selectedBorrow.book?.title}</h6>
              <p className="text-muted">by {selectedBorrow.book?.author}</p>
              <div className="return-details">
                <p>
                  <FaCalendarAlt className="me-2" />
                  <strong>Return Date:</strong>{' '}
                  {new Date(selectedBorrow.returnDate).toLocaleDateString()}
                </p>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowReturnModal(false)}
          >
            Cancel
          </Button>
          <Button
            variant="success"
            onClick={handleReturnBook}
            disabled={returning}
          >
            {returning ? 'Returning...' : 'Confirm Return'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default BorrowedBooks;
