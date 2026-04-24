import React from 'react';
import { Container, Button } from 'react-bootstrap';

const Hero = () => {
  return (
    <div id="home" className="hero-section">
      <Container className="text-center text-md-start">
        <h1 className="display-3 fw-bold mb-4">
          Unveil Your <span className="text-accent-theme">True</span> Beauty
        </h1>
        <p className="lead mb-4 w-md-75" style={{ maxWidth: '600px' }}>
          Experience world-class styling, luxury treatments, and premium care. 
          Book your session today and step into elegance.
        </p>
        <Button href="#book" className="btn-custom btn-lg">
          Book an Appointment
        </Button>
      </Container>
    </div>
  );
};

export default Hero;
