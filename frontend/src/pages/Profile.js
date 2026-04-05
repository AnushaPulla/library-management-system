import React, { useState, useEffect } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Spinner,
} from 'react-bootstrap';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import '../styles/Profile.css';

const Profile = () => {
  const { verifyToken } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    phone: '',
    address: '',
  });
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get('/users/profile');
      setFormData(response.data);
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaveLoading(true);
      await api.put('/users/profile', formData);
      toast.success('Profile updated successfully!');
      setEditMode(false);
      await verifyToken();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaveLoading(false);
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
      <Row className="justify-content-center">
        <Col md={8}>
          <h1 className="fw-bold mb-4">My Profile</h1>

          <Card className="profile-card">
            <Card.Body className="p-4">
              {editMode ? (
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold">Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={saveLoading}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold">Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={saveLoading}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold">Username</Form.Label>
                    <Form.Control
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      required
                      disabled={saveLoading}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold">Phone</Form.Label>
                    <Form.Control
                      type="tel"
                      name="phone"
                      value={formData.phone || ''}
                      onChange={handleChange}
                      disabled={saveLoading}
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="fw-bold">Address</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="address"
                      value={formData.address || ''}
                      onChange={handleChange}
                      disabled={saveLoading}
                    />
                  </Form.Group>

                  <div className="d-flex gap-2">
                    <Button
                      variant="success"
                      type="submit"
                      disabled={saveLoading}
                    >
                      {saveLoading ? 'Saving...' : 'Save Changes'}
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setEditMode(false);
                        fetchUserProfile();
                      }}
                      disabled={saveLoading}
                    >
                      Cancel
                    </Button>
                  </div>
                </Form>
              ) : (
                <>
                  <div className="mb-4">
                    <div className="row mb-3">
                      <div className="col-sm-4">
                        <p className="mb-0 text-muted">Full Name</p>
                      </div>
                      <div className="col-sm-8">
                        <p className="mb-0 fw-bold">{formData.name}</p>
                      </div>
                    </div>

                    <div className="row mb-3">
                      <div className="col-sm-4">
                        <p className="mb-0 text-muted">Email</p>
                      </div>
                      <div className="col-sm-8">
                        <p className="mb-0 fw-bold">{formData.email}</p>
                      </div>
                    </div>

                    <div className="row mb-3">
                      <div className="col-sm-4">
                        <p className="mb-0 text-muted">Username</p>
                      </div>
                      <div className="col-sm-8">
                        <p className="mb-0 fw-bold">{formData.username}</p>
                      </div>
                    </div>

                    <div className="row mb-3">
                      <div className="col-sm-4">
                        <p className="mb-0 text-muted">Phone</p>
                      </div>
                      <div className="col-sm-8">
                        <p className="mb-0">{formData.phone || 'Not provided'}</p>
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-sm-4">
                        <p className="mb-0 text-muted">Address</p>
                      </div>
                      <div className="col-sm-8">
                        <p className="mb-0">{formData.address || 'Not provided'}</p>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    onClick={() => setEditMode(true)}
                  >
                    Edit Profile
                  </Button>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;
