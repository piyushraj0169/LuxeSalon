import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import TopNavbar from '../dashboard/TopNavbar'; // Reusing TopNavbar since it renders User profile
import { Container } from 'react-bootstrap';

const AdminLayout = () => {
  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f4f6f9' }}>
      <AdminSidebar />
      <div className="flex-grow-1 d-flex flex-column" style={{ overflowY: 'auto', height: '100vh' }}>
        <TopNavbar />
        <Container fluid className="px-4 pb-4">
          <Outlet /> 
        </Container>
      </div>
    </div>
  );
};

export default AdminLayout;
