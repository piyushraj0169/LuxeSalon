import React, { useContext } from 'react';
import { Container, Nav } from 'react-bootstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, Scissors, Package, Users, BarChart3, Settings, LogOut } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

const AdminSidebar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="bg-dark text-white d-flex flex-column" style={{ width: '250px', minHeight: '100vh', position: 'sticky', top: 0 }}>
      <div className="p-4 fs-4 fw-bold border-bottom border-secondary text-center text-uppercase tracking-wider">
        <span className="text-accent-theme">Admin</span>Panel
      </div>
      <Nav className="flex-column flex-grow-1 p-3">
        <Nav.Link as={NavLink} to="/admin" end className="text-white mb-2 d-flex align-items-center">
          <LayoutDashboard className="me-2" size={20} /> Overview
        </Nav.Link>
        <Nav.Link as={NavLink} to="/admin/bookings" className="text-white mb-2 d-flex align-items-center">
          <CalendarDays className="me-2" size={20} /> Manage Bookings
        </Nav.Link>
        <Nav.Link as={NavLink} to="/admin/services" className="text-white mb-2 d-flex align-items-center">
          <Scissors className="me-2" size={20} /> Manage Services
        </Nav.Link>
        <Nav.Link as={NavLink} to="/admin/products" className="text-white mb-2 d-flex align-items-center">
          <Package className="me-2" size={20} /> Manage Products
        </Nav.Link>
        <Nav.Link as={NavLink} to="/admin/customers" className="text-white mb-2 d-flex align-items-center">
          <Users className="me-2" size={20} /> Customers
        </Nav.Link>
      </Nav>
      <div className="p-3 border-top border-secondary">
        <Nav.Link as={NavLink} to="/dashboard" className="text-white mb-2 d-flex align-items-center">
          <Settings className="me-2" size={20} /> Exit Admin
        </Nav.Link>
        <Nav.Link onClick={handleLogout} className="text-white d-flex align-items-center" style={{ cursor: 'pointer' }}>
          <LogOut className="me-2" size={20} /> Logout
        </Nav.Link>
      </div>
    </div>
  );
};

export default AdminSidebar;
