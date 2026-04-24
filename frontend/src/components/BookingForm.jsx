import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card, Spinner } from 'react-bootstrap';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useLocation, Link } from 'react-router-dom';

const BookingForm = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const isDashboard = location.pathname.includes('dashboard');

  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    service: '',
    date: '',
    timeSlot: ''
  });
  
  const [status, setStatus] = useState({ loading: false, error: null, success: false });

  // Generate some time slots for simplicity
  const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

  useEffect(() => {
    // If user changes, update formData
    setFormData(prev => ({ ...prev, name: user?.name || prev.name, phone: user?.phone || prev.phone }));
  }, [user]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/services');
        if (data.length > 0) setServices(data);
      } catch (error) {
        setServices([
          { _id: '1', name: 'Basic Cut & Style' }
        ]);
      }
    };
    fetchServices();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: null, success: false });
    
    try {
      const payload = { ...formData };
      if (user) payload.user = user._id; // Link booking to user
      
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post('http://localhost:5000/api/bookings', payload, config);
      setStatus({ loading: false, error: null, success: true });
      setFormData({ name: user?.name || '', phone: user?.phone || '', service: '', date: '', timeSlot: '' });
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to book appointment. Please try again.';
      setStatus({ loading: false, error: errorMsg, success: false });
    }
  };

  return (
    <section id="book" className={`py-5 ${isDashboard ? '' : 'bg-light'}`}>
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card className="shadow-lg border-0" style={{ borderRadius: '15px' }}>
              <Card.Body className="p-5">
                <div className="text-center mb-4">
                  <h3 className="fw-bold">Book an <span className="text-accent-theme">Appointment</span></h3>
                  <p className="text-muted">Fill out the form to secure your slot</p>
                </div>

                {status.success && (
                  <Alert variant="success" onClose={() => setStatus({...status, success: false})} dismissible>
                    Booking successful! We look forward to seeing you.
                  </Alert>
                )}
                {status.error && (
                  <Alert variant="danger" onClose={() => setStatus({...status, error: null})} dismissible>
                    {status.error}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Enter Your Name" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+91 2330169000" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Service</Form.Label>
                    <Form.Select name="service" value={formData.service} onChange={handleChange} required>
                      <option value="">Select a service...</option>
                      {services.map(srv => (
                        <option key={srv._id} value={srv._id}>{srv.name}</option>
                      ))}
                    </Form.Select>
                  </Form.Group>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-4">
                        <Form.Label>Date</Form.Label>
                        <Form.Control type="date" name="date" value={formData.date} onChange={handleChange} required min={new Date().toISOString().split('T')[0]} />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-4">
                        <Form.Label>Time Slot</Form.Label>
                        <Form.Select name="timeSlot" value={formData.timeSlot} onChange={handleChange} required>
                          <option value="">Select time...</option>
                          {timeSlots.map((time, idx) => (
                            <option key={idx} value={time}>{time}</option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>

                  {user ? (
                    <Button type="submit" className="w-100 btn-custom" disabled={status.loading}>
                      {status.loading ? <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> : 'Confirm Booking'}
                    </Button>
                  ) : (
                    <Button as={Link} to="/login" className="w-100 btn-custom text-decoration-none">
                      Login to Book Appointment
                    </Button>
                  )}
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default BookingForm;
