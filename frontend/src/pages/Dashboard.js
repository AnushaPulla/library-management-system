import React, { useState, useEffect } from 'react';
import { Container, Card, Button, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaBook, FaUsers, FaExchangeAlt, FaChartBar } from 'react-icons/fa';
import api from '../services/api';
import { toast } from 'react-toastify';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalBooks: 0,
    availableBooks: 0,
    borrowedBooks: 0,
    totalUsers: 0,
  });
  const [recentBooks, setRecentBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, booksRes] = await Promise.all([
        api.get('/dashboard/stats'),
        api.get('/books?limit=5&sort=-createdAt'),
      ]);
      setStats(statsRes.data);
      setRecentBooks(booksRes.data.books);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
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
    <Container fluid className="py-5">
      <h1 className="mb-4 fw-bold">Dashboard</h1>

      {/* Statistics Cards */}
      <div className="stats-grid mb-4">
        <Card className="stat-card stat-card-primary">
          <Card.Body>
            <FaBook className="stat-icon" />
            <h6 className="text-muted mt-3 mb-2">Total Books</h6>
            <h2 className="fw-bold">{stats.totalBooks}</h2>
          </Card.Body>
        </Card>

        <Card className="stat-card stat-card-success">
          <Card.Body>
            <FaExchangeAlt className="stat-icon" />
            <h6 className="text-muted mt-3 mb-2">Available Books</h6>
            <h2 className="fw-bold">{stats.availableBooks}</h2>
          </Card.Body>
        </Card>

        <Card className="stat-card stat-card-warning">
          <Card.Body>
            <FaChartBar className="stat-icon" />
            <h6 className="text-muted mt-3 mb-2">Borrowed Books</h6>
            <h2 className="fw-bold">{stats.borrowedBooks}</h2>
          </Card.Body>
        </Card>

        <Card className="stat-card stat-card-info">
          <Card.Body>
            <FaUsers className="stat-icon" />
            <h6 className="text-muted mt-3 mb-2">Total Users</h6>
            <h2 className="fw-bold">{stats.totalUsers}</h2>
          </Card.Body>
        </Card>
      </div>

      {/* Recent Books */}
      <div>
        <Card className="mb-4">
          <Card.Header className="bg-light">
            <h5 className="mb-0 fw-bold">Recently Added Books</h5>
          </Card.Header>
          <Card.Body>
            {recentBooks.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead className="table-light">
                    <tr>
                      <th>Title</th>
                      <th>Author</th>
                      <th>ISBN</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBooks.map((book) => (
                      <tr key={book._id}>
                        <td className="fw-bold">{book.title}</td>
                        <td>{book.author}</td>
                        <td>{book.isbn}</td>
                        <td>
                          <span
                            className={`badge ${
                              book.status === 'available'
                                ? 'bg-success'
                                : 'bg-warning'
                            }`}
                          >
                            {book.status}
                          </span>
                        </td>
                        <td>
                          <Link to={`/books/${book._id}`}>
                            <Button size="sm" variant="info">
                              View
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-muted text-center">No books available yet.</p>
            )}
          </Card.Body>
        </Card>
        <div className="text-center">
          <Link to="/books">
            <Button variant="primary" size="lg">
              Browse All Books
            </Button>
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default Dashboard;
