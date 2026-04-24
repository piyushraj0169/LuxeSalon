import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="footer pt-5 pb-3 mt-auto bg-primary-theme text-white">
      <Container>
        <Row className="gy-4 mb-4">
          <Col lg={4} md={6}>
            <h4 className="fw-bold mb-3 text-white">
              Luxe<span className="text-accent-theme">Salon</span>
            </h4>
            <p className="text-light" style={{ opacity: 0.8, lineHeight: '1.7' }}>
              Experience the pinnacle of hair care and grooming. Our master stylists are dedicated to bringing out your ultimate confidence with premium treatments and personalized care.
            </p>
            {/* <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-white fw-bold text-decoration-none" style={{ opacity: 0.8 }}>FB</a>
              <a href="#" className="text-white fw-bold text-decoration-none" style={{ opacity: 0.8 }}>IG</a>
              <a href="#" className="text-white fw-bold text-decoration-none" style={{ opacity: 0.8 }}>X/TW</a>
            </div> */}
          </Col>
          
          <Col lg={2} md={6}>
            <h5 className="fw-bold mb-3 text-accent-theme">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="/#home" className="text-white text-decoration-none" style={{ opacity: 0.8 }}>Home</a></li>
              <li className="mb-2"><a href="/#services" className="text-white text-decoration-none" style={{ opacity: 0.8 }}>Services</a></li>
              <li className="mb-2"><a href="/#products" className="text-white text-decoration-none" style={{ opacity: 0.8 }}>Products</a></li>
              <li className="mb-2"><a href="/#testimonials" className="text-white text-decoration-none" style={{ opacity: 0.8 }}>Testimonials</a></li>
              <li className="mb-2"><a href="/#book" className="text-white text-decoration-none" style={{ opacity: 0.8 }}>Book Now</a></li>
            </ul>
          </Col>
          
          <Col lg={3} md={6}>
            <h5 className="fw-bold mb-3 text-accent-theme">Our Services</h5>
            <ul className="list-unstyled">
              <li className="mb-2 text-white" style={{ opacity: 0.8 }}>Haircuts & Styling</li>
              <li className="mb-2 text-white" style={{ opacity: 0.8 }}>Color & Highlights</li>
              <li className="mb-2 text-white" style={{ opacity: 0.8 }}>Keratin Treatments</li>
              <li className="mb-2 text-white" style={{ opacity: 0.8 }}>Facials & Skincare</li>
            </ul>
          </Col>
          
          <Col lg={3} md={6}>
            <h5 className="fw-bold mb-3 text-accent-theme">Contact Us</h5>
            <ul className="list-unstyled">
              <li className="mb-3 d-flex align-items-start">
                <MapPin size={18} className="me-3 mt-1 text-accent-theme" style={{ minWidth: '18px' }} />
                <span className="text-white" style={{ opacity: 0.8 }}>Sector 17, Chandigarh, India</span>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <Phone size={18} className="me-3 text-accent-theme" />
                <span className="text-white" style={{ opacity: 0.8 }}>+91 2330169000</span>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <Mail size={18} className="me-3 text-accent-theme" />
                <span className="text-white" style={{ opacity: 0.8 }}>booking@luxesalon.com</span>
              </li>
            </ul>
          </Col>
        </Row>
        
        <hr className="border-secondary" style={{ opacity: 0.3 }} />
        
        <div className="text-center mt-4">
          <p className="mb-0 text-white" style={{ opacity: 0.6, fontSize: '0.9rem' }}>
            &copy; {new Date().getFullYear()} LuxeSalon. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
