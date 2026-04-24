import React, { useContext } from 'react';
import { Offcanvas, Button, ListGroup, Image } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';
import { Trash2, Plus, Minus } from 'lucide-react';

const CartOffcanvas = () => {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, getSubtotal } = useContext(CartContext);

  const handleCheckout = () => {
    alert("Checkout feature coming soon!");
  };

  return (
    <Offcanvas show={isCartOpen} onHide={() => setIsCartOpen(false)} placement="end" style={{ width: '400px' }}>
      <Offcanvas.Header closeButton className="border-bottom">
        <Offcanvas.Title className="fw-bold">Your Cart</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body className="d-flex flex-column">
        {cartItems.length === 0 ? (
          <div className="text-center text-muted my-auto">
            <h5>Your cart is empty!</h5>
            <p>Add premium products from our store.</p>
          </div>
        ) : (
          <ListGroup variant="flush" className="flex-grow-1 overflow-auto">
            {cartItems.map(item => (
              <ListGroup.Item key={item._id} className="py-3 px-0 border-bottom d-flex align-items-center">
                <Image src={item.imageUrl} rounded style={{ width: '60px', height: '60px', objectFit: 'cover' }} className="me-3" />
                <div className="flex-grow-1">
                  <h6 className="fw-bold mb-1 text-truncate" style={{ maxWidth: '150px' }}>{item.name}</h6>
                  <span className="text-secondary small">₹{item.price} x {item.qty}</span>
                </div>
                
                <div className="d-flex align-items-center me-3 border rounded">
                  <Button variant="light" size="sm" className="border-0 px-2 text-secondary" onClick={() => updateQuantity(item._id, -1)} disabled={item.qty <= 1}>
                    <Minus size={14} />
                  </Button>
                  <span className="px-2 small fw-bold">{item.qty}</span>
                  <Button variant="light" size="sm" className="border-0 px-2 text-secondary" onClick={() => updateQuantity(item._id, 1)}>
                    <Plus size={14} />
                  </Button>
                </div>
                
                <Button variant="link" className="text-danger p-0" onClick={() => removeFromCart(item._id)}>
                  <Trash2 size={18} />
                </Button>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
        
        {cartItems.length > 0 && (
          <div className="mt-auto pt-3 border-top">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="fw-bold fs-5 text-secondary">Subtotal</span>
              <span className="fw-bold fs-4 text-dark">₹{getSubtotal()}</span>
            </div>
            <Button className="w-100 btn-custom py-3 fw-bold fs-5 shadow" onClick={handleCheckout}>
              Proceed to Checkout
            </Button>
          </div>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default CartOffcanvas;
