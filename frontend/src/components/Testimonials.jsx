import React from 'react';
import { Container, Carousel } from 'react-bootstrap';

const Testimonials = () => {
  const reviews = [
    { id: 1, name: 'Raj Kumar', rating: 5, text: "The VIP treatment was absolutely incredible. The stylists are so professional and the environment is very relaxing. Highly recommend LuxeSalon!" },
    { id: 2, name: 'Priya Sharma', rating: 5, text: "Best haircut I've had in years. The staff really listens to what you want and delivers beyond expectations." },
    { id: 3, name: 'Ramandeep Kaur', rating: 4, text: "Lovely experience! The products they use smell divine and my hair has never felt so soft. Will definitely be coming back." }
  ];

  return (
    <section id="testimonials" className="py-5 bg-primary-theme text-white">
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold">Client <span className="text-accent-theme">Testimonials</span></h2>
          <p>What our clients say about us</p>
        </div>
        
        <Carousel className="text-center pb-5" indicators={false}>
          {reviews.map(review => (
            <Carousel.Item key={review.id}>
              <div className="d-flex justify-content-center mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="text-accent-theme" style={{ fontSize: '1.5rem' }}>★</span>
                ))}
              </div>
              <p className="lead font-italic w-75 mx-auto">"{review.text}"</p>
              <h5 className="fw-bold mt-4">- {review.name}</h5>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
  );
};

export default Testimonials;
