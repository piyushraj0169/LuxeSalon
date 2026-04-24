import React from 'react';
import { Container, Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, PlusSquare, User, LogOut } from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="bg-dark text-white d-flex flex-column" style={{ width: '250px', minHeight: '100vh' }}>
      <div className="p-4 fs-4 fw-bold border-bottom border-secondary text-center">
        Luxe<span className="text-accent-theme">Salon</span>
      </div>
      <Nav className="flex-column flex-grow-1 p-3">
        <Nav.Link as={NavLink} to="/dashboard" end className="text-white mb-2 d-flex align-items-center">
          <LayoutDashboard className="me-2" size={20} /> Dashboard
        </Nav.Link>
        <Nav.Link as={NavLink} to="/dashboard/bookings" className="text-white mb-2 d-flex align-items-center">
          <CalendarDays className="me-2" size={20} /> My Bookings
        </Nav.Link>
        <Nav.Link as={NavLink} to="/dashboard/book" className="text-white mb-2 d-flex align-items-center">
          <PlusSquare className="me-2" size={20} /> Book Appointment
        </Nav.Link>
        <Nav.Link as={NavLink} to="/dashboard/profile" className="text-white mb-2 d-flex align-items-center">
          <User className="me-2" size={20} /> Profile
        </Nav.Link>
      </Nav>
      <div className="p-3 border-top border-secondary">
        <Nav.Link onClick={handleLogout} className="text-white d-flex align-items-center" style={{ cursor: 'pointer' }}>
          <LogOut className="me-2" size={20} /> Logout
        </Nav.Link>
      </div>
    </div>
  );
};

export default Sidebar;
