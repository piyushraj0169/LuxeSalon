import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import axios from 'axios';

const ServiceCards = () => {
  const [services, setServices] = useState([]);

  // Mock data as fallback
  const mockServices = [
    { _id: '1', name: 'Basic Cut & Style', category: 'Basic', duration: 45, price: 250, features: ['Haircut', 'Wash', 'Basic Styling'] },
    { _id: '2', name: 'Pro Makeover', category: 'Pro', duration: 90, price: 2000, features: ['Advanced Haircut', 'Coloring', 'Deep Conditioning', 'Styling'] },
    { _id: '3', name: 'VIP Luxury Treatment', category: 'VIP', duration: 150, price: 5000, features: ['Premium Haircut', 'Coloring', 'Keratin Treatment', 'Facial & Spa', 'Priority Booking'] }
  ];

  useEffect(() => {
    // Fetch from API, fallback to mock if API fails or empty
    const fetchServices = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/services');
        setServices(data.length > 0 ? data : mockServices);
      } catch (error) {
        setServices(mockServices);
      }
    };
    fetchServices();
  }, []);

  return (
    <section id="services" className="py-5">
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold">Our <span className="text-accent-theme">Services</span></h2>
          <p className="text-muted">Choose the perfect plan for your needs</p>
        </div>
        <Row className="g-4">
          {services.map(service => (
            <Col md={4} key={service._id}>
              <Card className="h-100 hover-scale border-0" style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 40px rgba(0,0,0,0.08)' }}>
                <div className="bg-accent-theme" style={{ height: '8px' }}></div>
                <Card.Body className="text-center p-5 d-flex flex-column">
                  <h4 className="fw-bold mb-3 text-uppercase tracking-wider text-dark">{service.name}</h4>
                  <div className="mb-4">
                    <span className="display-5 fw-bold text-dark">₹{service.price}</span>
                    <span className="text-muted fs-5"> / {service.duration}m</span>
                  </div>
                  <hr className="mb-4" style={{ opacity: 0.1 }}/>
                  <ul className="list-unstyled text-start mb-5 flex-grow-1">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="mb-3 d-flex align-items-center text-secondary">
                        <span className="me-3 fs-5 text-accent-theme">✔</span> {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-100 rounded-pill btn-custom fw-bold" style={{ padding: '12px', fontSize: '1.1rem' }} href="#book">
                    Book {service.category}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default ServiceCards;
