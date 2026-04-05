import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,

  Card,
  Button,
  Spinner,
  Badge,
  Tabs,
  Tab,
} from 'react-bootstrap';
import { FaCheckCircle, FaClock } from 'react-icons/fa';
import api from '../services/api';
import { toast } from 'react-toastify';
import '../styles/MyBorrowings.css';

const MyBorrowings = () => {
  const [borrowings, setBorrowings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('active');

  const fetchBorrowings = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get(`/borrowings?status=${activeTab}`);
      setBorrowings(response.data.borrowings);
    } catch (error) {
      toast.error('Failed to load borrowings');
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchBorrowings();
  }, [fetchBorrowings]);

  const handleReturnBook = async (borrowingId) => {
    try {
      await api.post(`/borrowings/${borrowingId}/return`);
      toast.success('Book returned successfully!');
      fetchBorrowings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to return book');
    }
  };

  const handleRenew = async (borrowingId) => {
    try {
      await api.post(`/borrowings/${borrowingId}/renew`);
      toast.success('Book renewed successfully!');
      fetchBorrowings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to renew book');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'info';
      case 'overdue':
        return 'danger';
      case 'returned':
        return 'success';
      default:
        return 'secondary';
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="fw-bold mb-4">My Borrowings</h1>

      <Tabs
        activeKey={activeTab}
        onSelect={(k) => setActiveTab(k)}
        className="mb-4"
      >
        <Tab eventKey="active" title="Active Borrowings">
          {borrowings.length > 0 ? (
            <div className="borrowings-grid">
              {borrowings.map((borrowing) => (
                <Card className="borrowing-card h-100" key={borrowing._id}>
                  <Card.Body>
                    <h5 className="fw-bold mb-3">{borrowing.book.title}</h5>
                    <p className="text-muted mb-2">
                      by {borrowing.book.author}
                    </p>

                    <div className="mb-3">
                      <small className="text-muted d-block mb-1">
                        Borrowed: {new Date(borrowing.borrowDate).toLocaleDateString()}
                      </small>
                      <small className="text-muted d-block">
                        Due: {new Date(borrowing.dueDate).toLocaleDateString()}
                      </small>
                    </div>

                    <Badge
                      bg={getStatusColor(borrowing.status)}
                      className="mb-3"
                    >
                      {borrowing.status.toUpperCase()}
                    </Badge>

                    <div className="d-grid gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleRenew(borrowing._id)}
                      >
                        Renew
                      </Button>
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() =>
                          handleReturnBook(borrowing._id)
                        }
                      >
                        Return Book
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center py-5">
              <Card.Body>
                <FaClock className="text-muted mb-3" size={40} />
                <h5 className="text-muted">No active borrowings</h5>
                <p className="text-muted">You haven't borrowed any books yet.</p>
              </Card.Body>
            </Card>
          )}
        </Tab>

        <Tab eventKey="returned" title="Returned Books">
          {borrowings.length > 0 ? (
            <div className="borrowings-grid">
              {borrowings.map((borrowing) => (
                <Card className="borrowing-card h-100" key={borrowing._id}>
                  <Card.Body>
                    <h5 className="fw-bold mb-3">{borrowing.book.title}</h5>
                    <p className="text-muted mb-2">
                      by {borrowing.book.author}
                    </p>

                    <div className="mb-3">
                      <small className="text-muted d-block mb-1">
                        Borrowed: {new Date(borrowing.borrowDate).toLocaleDateString()}
                      </small>
                      <small className="text-muted d-block mb-1">
                        Returned: {borrowing.returnDate
                          ? new Date(borrowing.returnDate).toLocaleDateString()
                          : 'N/A'}
                      </small>
                    </div>

                    <Badge bg="success">
                      <FaCheckCircle className="me-1" /> RETURNED
                    </Badge>
                  </Card.Body>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center py-5">
              <Card.Body>
                <FaCheckCircle className="text-muted mb-3" size={40} />
                <h5 className="text-muted">No returned books</h5>
              </Card.Body>
            </Card>
          )}
        </Tab>
      </Tabs>
    </Container>
  );
};

export default MyBorrowings;
