import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ServiceCards from './components/ServiceCards';
import ProductsGrid from './components/ProductsGrid';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Login from './pages/Login';
import Register from './pages/Register';
import PrivateRoute from './components/PrivateRoute';
import DashboardLayout from './components/dashboard/DashboardLayout';
import DashboardOverview from './pages/dashboard/DashboardOverview';
import MyBookings from './pages/dashboard/MyBookings';
import Profile from './pages/dashboard/Profile';

import AdminRoute from './components/AdminRoute';
import AdminLayout from './components/admin/AdminLayout';
import AdminOverview from './pages/admin/AdminOverview';
import ManageBookings from './pages/admin/ManageBookings';
import ManageServices from './pages/admin/ManageServices';
import ManageProducts from './pages/admin/ManageProducts';
import CustomerList from './pages/admin/CustomerList';
import { CartProvider } from './context/CartContext';
import CartOffcanvas from './components/CartOffcanvas';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <CartProvider>
        <div className="app-container">
          
          <Routes>
          <Route path="/" element={
            <>
              <Navigation />
              <Hero />
              <ServiceCards />
              <ProductsGrid />
              <Testimonials />
              <BookingForm />
            </>
          } />
          
          <Route path="/login" element={<><Navigation /><Login /></>} />
          <Route path="/register" element={<><Navigation /><Register /></>} />
          
          <Route path="/dashboard" element={<PrivateRoute><DashboardLayout /></PrivateRoute>}>
            <Route index element={<DashboardOverview />} />
            <Route path="bookings" element={<MyBookings />} />
            <Route path="book" element={<BookingForm />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
            <Route index element={<AdminOverview />} />
            <Route path="bookings" element={<ManageBookings />} />
            <Route path="services" element={<ManageServices />} />
            <Route path="products" element={<ManageProducts />} />
            <Route path="customers" element={<CustomerList />} />
          </Route>
        </Routes>
        <Footer />
        <CartOffcanvas />
      </div>
      </CartProvider>
    </Router>
  );
}

export default App;
