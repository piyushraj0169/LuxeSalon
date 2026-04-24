import React, { useContext } from 'react';
import { Navbar, Nav, Container, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

const Navigation = () => {
  const { user } = useContext(AuthContext);
  const { getTotalItems, setIsCartOpen } = useContext(CartContext);

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3 sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/">
          <span className="text-primary-theme">Luxe</span>
          <span className="text-accent-theme">Salon</span>
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <a className="nav-link" href="/#home">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/#services">Services</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/#products">Products</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/#testimonials">Testimonials</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/#contact">Contact</a>
            </li>
            
            {user ? (
              <>
                <li className="nav-item ms-lg-3">
                  <Link className="nav-link fw-bold text-primary-theme" to="/dashboard">Dashboard</Link>
                </li>
                {user.isAdmin && (
                  <li className="nav-item ms-lg-3">
                    <Link className="nav-link fw-bold text-danger" to="/admin">Admin Portal</Link>
                  </li>
                )}
              </>
            ) : (
              <li className="nav-item ms-lg-3">
                <Link className="nav-link fw-bold text-primary-theme" to="/login">Login</Link>
              </li>
            )}

            <li className="nav-item ms-lg-2">
              <button 
                className="btn btn-link position-relative text-dark text-decoration-none" 
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart size={24} />
                {getTotalItems() > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger cart-badge">
                    {getTotalItems()}
                  </span>
                )}
              </button>
            </li>

            <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
              <a className="btn btn-custom" href="#book">Book Now</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

