import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  Container,
  Form,
  Row,
  Spinner,
  Table,
} from 'react-bootstrap';
import {
  FaArrowRight,
  FaBook,
  FaBookOpen,
  FaCheckCircle,
  FaExchangeAlt,
  FaPlus,
  FaUsers,
} from 'react-icons/fa';
import api from './services/api';
import './styles/library.css';

const initialBookForm = {
  title: '',
  isbn: '',
  imageUrl: '',
  authorId: '',
};

const initialUserForm = {
  name: '',
  email: '',
};

const initialAuthorForm = {
  name: '',
};

function LibraryDashboard() {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [users, setUsers] = useState([]);
  const [loans, setLoans] = useState([]);
  const [bookForm, setBookForm] = useState(initialBookForm);
  const [userForm, setUserForm] = useState(initialUserForm);
  const [authorForm, setAuthorForm] = useState(initialAuthorForm);
  const [searchTerm, setSearchTerm] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [selectedUserId, setSelectedUserId] = useState('');
  const [editingBookId, setEditingBookId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const loadLibraryData = async () => {
    try {
      setLoading(true);
      const [authorsResponse, booksResponse, usersResponse, loansResponse] = await Promise.all([
        api.get('/authors'),
        api.get('/books'),
        api.get('/users'),
        api.get('/loans'),
      ]);

      setAuthors(authorsResponse.data);
      setBooks(booksResponse.data);
      setUsers(usersResponse.data);
      setLoans(loansResponse.data);
    } catch (error) {
      setMessage({
        type: 'danger',
        text: getErrorMessage(error, 'Unable to load the library dashboard right now.'),
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLibraryData();
  }, []);

  const activeLoans = useMemo(
    () => loans.filter((loan) => !loan.returnDate),
    [loans]
  );

  const stats = useMemo(() => {
    const availableBooks = books.filter((book) => book.available).length;
    return [
      { label: 'Titles in collection', value: books.length, icon: <FaBook /> },
      { label: 'Available right now', value: availableBooks, icon: <FaCheckCircle /> },
      { label: 'Books on loan', value: activeLoans.length, icon: <FaExchangeAlt /> },
      { label: 'Active members', value: users.length, icon: <FaUsers /> },
    ];
  }, [activeLoans.length, books, users.length]);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch = [book.title, book.isbn, book.author?.name]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesAvailability =
        availabilityFilter === 'all' ||
        (availabilityFilter === 'available' && book.available) ||
        (availabilityFilter === 'borrowed' && !book.available);

      return matchesSearch && matchesAvailability;
    });
  }, [availabilityFilter, books, searchTerm]);

  const featuredBooks = filteredBooks.slice(0, 6);
  const recentLoans = [...activeLoans].slice(-5).reverse();

  const resetMessage = () => setMessage(null);

  const handleBookChange = (event) => {
    resetMessage();
    setBookForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleUserChange = (event) => {
    resetMessage();
    setUserForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleAuthorChange = (event) => {
    resetMessage();
    setAuthorForm({ name: event.target.value });
  };

  const handleAuthorSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      await api.post('/authors', authorForm);
      setAuthorForm(initialAuthorForm);
      setMessage({ type: 'success', text: 'Author added to the collection.' });
      await loadLibraryData();
    } catch (error) {
      setMessage({
        type: 'danger',
        text: getErrorMessage(error, 'Could not create the author.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleUserSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      await api.post('/users', userForm);
      setUserForm(initialUserForm);
      setMessage({ type: 'success', text: 'Member added successfully.' });
      await loadLibraryData();
    } catch (error) {
      setMessage({
        type: 'danger',
        text: getErrorMessage(error, 'Could not create the member.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleBookSubmit = async (event) => {
    event.preventDefault();

    if (!bookForm.authorId) {
      setMessage({ type: 'danger', text: 'Choose an author before saving the book.' });
      return;
    }

    setSubmitting(true);

    const payload = {
      title: bookForm.title.trim(),
      isbn: bookForm.isbn.trim(),
      imageUrl: bookForm.imageUrl.trim(),
      available: true,
      author: { id: Number(bookForm.authorId) },
    };

    try {
      if (editingBookId) {
        const existingBook = books.find((book) => book.id === editingBookId);
        payload.available = existingBook ? existingBook.available : true;
        await api.put(`/books/${editingBookId}`, payload);
        setMessage({ type: 'success', text: 'Book updated.' });
      } else {
        await api.post('/books', payload);
        setMessage({ type: 'success', text: 'Book added to the catalog.' });
      }

      setBookForm(initialBookForm);
      setEditingBookId(null);
      await loadLibraryData();
    } catch (error) {
      setMessage({
        type: 'danger',
        text: getErrorMessage(error, 'Could not save the book.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditBook = (book) => {
    resetMessage();
    setEditingBookId(book.id);
    setBookForm({
      title: book.title,
      isbn: book.isbn,
      imageUrl: book.imageUrl || '',
      authorId: String(book.author?.id || ''),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteBook = async (bookId) => {
    if (!window.confirm('Delete this book from the catalog?')) {
      return;
    }

    setSubmitting(true);

    try {
      await api.delete(`/books/${bookId}`);
      if (editingBookId === bookId) {
        setEditingBookId(null);
        setBookForm(initialBookForm);
      }
      setMessage({ type: 'success', text: 'Book removed from the catalog.' });
      await loadLibraryData();
    } catch (error) {
      setMessage({
        type: 'danger',
        text: getErrorMessage(error, 'Could not delete the book.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleBorrowBook = async (bookId) => {
    if (!selectedUserId) {
      setMessage({ type: 'danger', text: 'Select a member before borrowing a book.' });
      return;
    }

    setSubmitting(true);

    try {
      await api.post(`/loans/borrow?userId=${selectedUserId}&bookId=${bookId}`);
      setMessage({ type: 'success', text: 'Book issued successfully.' });
      await loadLibraryData();
    } catch (error) {
      setMessage({
        type: 'danger',
        text: getErrorMessage(error, 'Could not borrow this book.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReturnBook = async (loanId) => {
    setSubmitting(true);

    try {
      await api.post(`/loans/return/${loanId}`);
      setMessage({ type: 'success', text: 'Book marked as returned.' });
      await loadLibraryData();
    } catch (error) {
      setMessage({
        type: 'danger',
        text: getErrorMessage(error, 'Could not return this book.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const cancelEditing = () => {
    setEditingBookId(null);
    setBookForm(initialBookForm);
  };

  if (loading) {
    return (
      <div className="app-shell loading-state">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="background-orb orb-one" />
      <div className="background-orb orb-two" />
      <Container className="py-4 py-lg-5">
        <section className="hero-panel mb-4 mb-lg-5">
          <Row className="align-items-center g-4">
            <Col lg={7}>
              <span className="eyebrow">Library management system</span>
              <h1 className="display-title">Run your library from one calm, modern workspace.</h1>
              <p className="hero-copy">
                Track titles, issue books, manage members, and monitor loans from a responsive
                interface built on your Spring Boot API.
              </p>
              <div className="hero-actions">
                <Button variant="light" size="lg" href="#catalog">
                  Explore catalog <FaArrowRight className="ms-2" />
                </Button>
                <Badge bg="transparent" className="hero-badge">
                  <FaBookOpen className="me-2" />
                  {books.length} curated titles
                </Badge>
              </div>
            </Col>
            <Col lg={5}>
              <div className="hero-spotlight">
                <p className="spotlight-label">Live overview</p>
                <div className="spotlight-grid">
                  {stats.map((stat) => (
                    <div key={stat.label} className="spotlight-card">
                      <span className="spotlight-icon">{stat.icon}</span>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Col>
          </Row>
        </section>

        {message && (
          <Alert variant={message.type} className="mb-4" dismissible onClose={resetMessage}>
            {message.text}
          </Alert>
        )}

        <Row className="g-4 mb-4 mb-lg-5">
          {stats.map((stat) => (
            <Col md={6} xl={3} key={stat.label}>
              <Card className="glass-card stat-card h-100">
                <Card.Body>
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="g-4 align-items-start">
          <Col xl={8}>
            <Card className="glass-card mb-4">
              <Card.Body>
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">Control center</span>
                    <h2>Catalog and circulation</h2>
                  </div>
                  <div className="section-tools">
                    <Form.Select
                      value={selectedUserId}
                      onChange={(event) => setSelectedUserId(event.target.value)}
                    >
                      <option value="">Select member for issue</option>
                      {users.map((user) => (
                        <option key={user.id} value={user.id}>
                          {user.name}
                        </option>
                      ))}
                    </Form.Select>
                  </div>
                </div>

                <Row className="g-3 mb-4">
                  <Col md={8}>
                    <Form.Control
                      placeholder="Search by title, ISBN, or author"
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                    />
                  </Col>
                  <Col md={4}>
                    <Form.Select
                      value={availabilityFilter}
                      onChange={(event) => setAvailabilityFilter(event.target.value)}
                    >
                      <option value="all">All titles</option>
                      <option value="available">Available</option>
                      <option value="borrowed">Borrowed</option>
                    </Form.Select>
                  </Col>
                </Row>
                <div id="catalog" className="book-grid">
                  {featuredBooks.map((book) => (
                    <article key={book.id} className="book-tile">
                      <div
                        className="book-cover"
                        style={{
                          backgroundImage: `linear-gradient(180deg, rgba(8, 12, 31, 0.08), rgba(8, 12, 31, 0.6)), url(${book.imageUrl || ''})`,
                        }}
                      >
                        <Badge bg={book.available ? 'success' : 'warning'} text="dark">
                          {book.available ? 'Available' : 'On loan'}
                        </Badge>
                      </div>
                      <div className="book-body">
                        <h3>{book.title}</h3>
                        <p>{book.author?.name || 'Unknown author'}</p>
                        <small>ISBN {book.isbn}</small>
                        <div className="book-actions">
                          <Button
                            variant="dark"
                            disabled={!book.available || !selectedUserId || submitting}
                            onClick={() => handleBorrowBook(book.id)}
                          >
                            Issue book
                          </Button>
                          <Button variant="outline-dark" onClick={() => handleEditBook(book)}>
                            Edit
                          </Button>
                          <Button
                            variant="outline-danger"
                            disabled={submitting}
                            onClick={() => handleDeleteBook(book.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {featuredBooks.length === 0 && (
                  <div className="empty-state">No books match your current search.</div>
                )}
              </Card.Body>
            </Card>

            <Card className="glass-card">
              <Card.Body>
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">Circulation</span>
                    <h2>Current loans</h2>
                  </div>
                  <Badge bg="dark">{activeLoans.length} active</Badge>
                </div>

                <div className="table-responsive">
                  <Table hover className="align-middle custom-table">
                    <thead>
                      <tr>
                        <th>Book</th>
                        <th>Member</th>
                        <th>Borrowed</th>
                        <th>Status</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {recentLoans.map((loan) => (
                        <tr key={loan.id}>
                          <td>{loan.book?.title}</td>
                          <td>{loan.user?.name}</td>
                          <td>{loan.borrowDate}</td>
                          <td>
                            <Badge bg="warning" text="dark">
                              Checked out
                            </Badge>
                          </td>
                          <td className="text-end">
                            <Button
                              variant="outline-dark"
                              size="sm"
                              disabled={submitting}
                              onClick={() => handleReturnBook(loan.id)}
                            >
                              Mark returned
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>

                {recentLoans.length === 0 && (
                  <div className="empty-state">No active loans at the moment.</div>
                )}
              </Card.Body>
            </Card>
          </Col>

          <Col xl={4}>
            <Card className="glass-card form-card mb-4">
              <Card.Body>
                <div className="section-heading compact">
                  <div>
                    <span className="eyebrow">Admin tools</span>
                    <h2>{editingBookId ? 'Edit book' : 'Add a new book'}</h2>
                  </div>
                  {editingBookId && (
                    <Button variant="link" className="p-0" onClick={cancelEditing}>
                      Cancel
                    </Button>
                  )}
                </div>

                <Form onSubmit={handleBookSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Title</Form.Label>
                    <Form.Control
                      name="title"
                      value={bookForm.title}
                      onChange={handleBookChange}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>ISBN</Form.Label>
                    <Form.Control
                      name="isbn"
                      value={bookForm.isbn}
                      onChange={handleBookChange}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Cover image URL</Form.Label>
                    <Form.Control
                      name="imageUrl"
                      value={bookForm.imageUrl}
                      onChange={handleBookChange}
                      placeholder="https://..."
                    />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label>Author</Form.Label>
                    <Form.Select
                      name="authorId"
                      value={bookForm.authorId}
                      onChange={handleBookChange}
                      required
                    >
                      <option value="">Choose an author</option>
                      {authors.map((author) => (
                        <option key={author.id} value={author.id}>
                          {author.name}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                  <Button className="w-100" variant="dark" type="submit" disabled={submitting}>
                    <FaPlus className="me-2" />
                    {editingBookId ? 'Save changes' : 'Add book'}
                  </Button>
                </Form>
              </Card.Body>
            </Card>

            <Card className="glass-card form-card mb-4">
              <Card.Body>
                <div className="section-heading compact">
                  <div>
                    <span className="eyebrow">Members</span>
                    <h2>Register a member</h2>
                  </div>
                </div>
                <Form onSubmit={handleUserSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                      name="name"
                      value={userForm.name}
                      onChange={handleUserChange}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      name="email"
                      type="email"
                      value={userForm.email}
                      onChange={handleUserChange}
                      required
                    />
                  </Form.Group>
                  <Button className="w-100" variant="outline-dark" type="submit" disabled={submitting}>
                    Add member
                  </Button>
                </Form>
              </Card.Body>
            </Card>

            <Card className="glass-card form-card">
              <Card.Body>
                <div className="section-heading compact">
                  <div>
                    <span className="eyebrow">Authors</span>
                    <h2>Add an author</h2>
                  </div>
                </div>
                <Form onSubmit={handleAuthorSubmit}>
                  <Form.Group className="mb-4">
                    <Form.Label>Author name</Form.Label>
                    <Form.Control
                      value={authorForm.name}
                      onChange={handleAuthorChange}
                      required
                    />
                  </Form.Group>
                  <Button className="w-100" variant="outline-dark" type="submit" disabled={submitting}>
                    Save author
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

function getErrorMessage(error, fallback) {
  return error?.response?.data?.message || fallback;
}

export default LibraryDashboard;
