import React, { useContext } from 'react';
import { Navbar, Container, Nav, Dropdown } from 'react-bootstrap';
import { AuthContext } from '../../context/AuthContext';
import { User, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const TopNavbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar bg="white" className="shadow-sm p-3 mb-4 rounded">
      <Container fluid className="justify-content-between">
        <Navbar.Brand className="fw-bold">Welcome, {user?.name.split(' ')[0]}</Navbar.Brand>
        <Nav>
          <Dropdown align="end">
            <Dropdown.Toggle variant="light" id="dropdown-basic" className="d-flex align-items-center border-0 bg-transparent">
              {user?.profileImage ? (
                <img src={user.profileImage} alt="Profile" className="rounded-circle me-2" style={{ width: '35px', height: '35px', objectFit: 'cover' }} />
              ) : (
                <User size={24} className="me-2 text-secondary" />
              )}
            </Dropdown.Toggle>

            <Dropdown.Menu className="shadow border-0">
              <Dropdown.Item as={Link} to="/dashboard/profile">Profile</Dropdown.Item>
              {user?.isAdmin && (
                <Dropdown.Item as={Link} to="/admin" className="fw-bold text-primary">Admin Panel</Dropdown.Item>
              )}
              <Dropdown.Divider />
              <Dropdown.Item onClick={handleLogout} className="text-danger">Logout</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default TopNavbar;
