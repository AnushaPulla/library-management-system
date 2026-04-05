import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Form, Button, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import bookService from '../services/bookService';

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bookData, setBookData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadBook = async () => {
      try {
        const data = await bookService.getBookById(id);
        setBookData({
          title: data.title || '',
          author: data.author || '',
          isbn: data.isbn || '',
          category: data.category || '',
          publicationYear: data.publicationYear || '',
          publisher: data.publisher || '',
          pages: data.pages || '',
          coverImage: data.coverImage || '',
          description: data.description || '',
          availableCopies: data.availableCopies || 1,
        });
      } catch (error) {
        toast.error('Failed to load book details');
      } finally {
        setLoading(false);
      }
    };

    loadBook();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookData((prev) => ({
      ...prev,
      [name]: name === 'availableCopies' || name === 'pages' ? Number(value) : value,
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setBookData((prev) => ({ ...prev, coverImage: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await bookService.updateBook(id, bookData);
      toast.success('Book updated successfully');
      navigate('/books');
    } catch (error) {
      toast.error('Failed to update book');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !bookData) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="mb-4">Edit Book</h1>
      <Card className="p-4">
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              name="title"
              value={bookData.title}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Author</Form.Label>
            <Form.Control
              name="author"
              value={bookData.author}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>ISBN</Form.Label>
            <Form.Control
              name="isbn"
              value={bookData.isbn}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control
              name="category"
              value={bookData.category}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Publication Year</Form.Label>
            <Form.Control
              type="number"
              name="publicationYear"
              value={bookData.publicationYear}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Publisher</Form.Label>
            <Form.Control
              name="publisher"
              value={bookData.publisher}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Pages</Form.Label>
            <Form.Control
              type="number"
              name="pages"
              value={bookData.pages}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Available Copies</Form.Label>
            <Form.Control
              type="number"
              name="availableCopies"
              min="1"
              value={bookData.availableCopies}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Cover Image URL</Form.Label>
            <Form.Control
              name="coverImage"
              value={bookData.coverImage}
              onChange={handleChange}
              placeholder="https://..."
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Or Upload Cover Image</Form.Label>
            <Form.Control type="file" accept="image/*" onChange={handleImageUpload} />
            {bookData.coverImage && (
              <img
                src={bookData.coverImage}
                alt="preview"
                style={{ marginTop: '0.5rem', maxHeight: '180px', objectFit: 'cover' }}
              />
            )}
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              name="description"
              value={bookData.description}
              onChange={handleChange}
            />
          </Form.Group>

          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? 'Updating...' : 'Update Book'}
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default EditBook;
