import React, { useState, useEffect, useContext } from 'react';
import { Row, Col, Card, Button, Spinner } from 'react-bootstrap';
import { AuthContext } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import axios from 'axios';

const DashboardOverview = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get('http://localhost:5000/api/bookings/my-bookings', config);
        setBookings(data);
      } catch (error) {
        console.error("Failed to fetch bookings", error);
      }
      setLoading(false);
    };
    if (user) fetchBookings();
  }, [user]);

  if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;

  const upcoming = bookings.filter(b => new Date(b.date) >= new Date() && b.status !== 'cancelled');
  const completed = bookings.filter(b => b.status === 'completed' || (new Date(b.date) < new Date() && b.status !== 'cancelled'));
  
  const nextAppointment = upcoming.length > 0 ? upcoming[0] : null;

  return (
    <div>
      <h3 className="fw-bold mb-4">Dashboard Overview</h3>
      
      <Row className="mb-4 g-4">
        <Col md={4}>
          <Card className="shadow-sm border-0 bg-primary text-white h-100">
            <Card.Body>
              <h5>Total Bookings</h5>
              <h2 className="display-4 fw-bold">{bookings.length}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm border-0 bg-info text-white h-100">
            <Card.Body>
              <h5>Upcoming</h5>
              <h2 className="display-4 fw-bold">{upcoming.length}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm border-0 bg-success text-white h-100">
            <Card.Body>
              <h5>Completed</h5>
              <h2 className="display-4 fw-bold">{completed.length}</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        <Col md={8}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <h5 className="fw-bold border-bottom pb-3 mb-3">Next Appointment</h5>
              {nextAppointment ? (
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h4 className="text-primary fw-bold mb-1">{nextAppointment.service?.name || 'Service'}</h4>
                    <p className="text-muted mb-0">{nextAppointment.date} | {nextAppointment.timeSlot}</p>
                  </div>
                  <Button as={Link} to="/dashboard/bookings" variant="outline-dark">Manage</Button>
                </div>
              ) : (
                <p className="text-muted">No upcoming appointments. <Link to="/dashboard/book">Book one now!</Link></p>
              )}
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm border-0 bg-light h-100">
            <Card.Body className="d-flex flex-column justify-content-center align-items-center">
              <p className="text-muted mb-3 text-center">Ready for your next session?</p>
              <Button as={Link} to="/dashboard/book" className="btn-custom w-100">Book New Appointment</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardOverview;
