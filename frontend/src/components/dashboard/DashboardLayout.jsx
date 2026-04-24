import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';
import { Container } from 'react-bootstrap';

const DashboardLayout = () => {
  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: 'var(--light-bg)' }}>
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <TopNavbar />
        <Container fluid className="px-4 pb-4">
          <Outlet /> {/* Renders the nested dashboard routes */}
        </Container>
      </div>
    </div>
  );
};

export default DashboardLayout;
