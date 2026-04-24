import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import axios from 'axios';
import { CartContext } from '../context/CartContext';

const ProductsGrid = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  const [addingId, setAddingId] = useState(null);

  const mockProducts = [
    { _id: '1', name: 'Luxe Argan Oil', price: 35, description: 'Premium hair oil for smooth, silky hair.', imageUrl: 'https://images.unsplash.com/photo-1600292358763-d704cfbaacdc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { _id: '2', name: 'Volume Boost Shampoo', price: 25, description: 'Sulfate-free formulation for maximum volume.', imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80' },
    { _id: '3', name: 'Revitalizing Hair Mask', price: 40, description: 'Deep conditions & repairs damaged hair.', imageUrl: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=856&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { _id: '4', name: 'GBS Absolute Smooth', price: 20, description: 'Strong hold grooming & styling product.', imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?auto=format&fit=crop&w=400&q=80' },
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data.length > 0 ? data : mockProducts);
      } catch (error) {
        setProducts(mockProducts);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    setAddingId(product._id);
    addToCart(product);
    setTimeout(() => setAddingId(null), 800);
  };

  return (
    <section id="products" className="py-5 bg-white">
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold">Premium <span className="text-accent-theme">Products</span></h2>
          <p className="text-muted">Take home the salon experience</p>
        </div>
        <Row className="g-4">
          {products.map(product => (
            <Col md={3} sm={6} key={product._id}>
              <Card className="h-100 hover-scale text-center border-0 bg-white" style={{ borderRadius: '15px', overflow: 'hidden', boxShadow: '0 8px 30px rgba(0,0,0,0.08)' }}>
                <Card.Img variant="top" src={product.imageUrl} alt={product.name} style={{ height: '220px', objectFit: 'cover' }} />
                <Card.Body className="p-4 d-flex flex-column">
                  <Card.Title className="fw-bold text-dark fs-5">{product.name}</Card.Title>
                  <Card.Text className="text-muted small flex-grow-1">{product.description}</Card.Text>
                  <h4 className="fw-bold mb-4 text-accent-theme">₹{product.price}</h4>
                  <Button
                    className={`rounded-pill w-100 fw-bold ${addingId === product._id ? 'btn-success' : 'btn-custom'}`}
                    style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem', transition: 'all 0.3s ease' }}
                    onClick={() => handleAddToCart(product)}
                  >
                    {addingId === product._id ? 'Added!' : 'Add to Cart'}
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

export default ProductsGrid;
