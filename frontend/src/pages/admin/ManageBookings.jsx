import React, { useState, useEffect, useContext } from 'react';
import { Table, Badge, Button, Spinner, Alert, Form } from 'react-bootstrap';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';

const ManageBookings = () => {
  const { user } = useContext(AuthContext);
  const [allBookings, setAllBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/bookings');
      setAllBookings(data.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch(err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleConfirm = async (id) => {
    if (!window.confirm("Confirm booking & trigger dispatch email?")) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.put(`http://localhost:5000/api/admin/bookings/${id}/confirm`, {}, config);
      setStatusMsg({ type: 'success', message: 'Booking confirmed! Confirmation email dispatched.' });
      fetchBookings();
    } catch(err) {
      setStatusMsg({ type: 'danger', message: 'Failed to confirm booking.' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete booking entirely?")) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`http://localhost:5000/api/bookings/${id}`, config);
      setStatusMsg({ type: 'success', message: 'Booking deleted.' });
      fetchBookings();
    } catch(err) {
      setStatusMsg({ type: 'danger', message: 'Failed to delete.' });
    }
  };

  const filtered = allBookings.filter(b => b.name.toLowerCase().includes(searchTerm.toLowerCase()));

  if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">Manage Bookings</h3>
        <Form.Control 
          type="text" 
          placeholder="Search by customer name..." 
          style={{ maxWidth: '300px' }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {statusMsg && <Alert variant={statusMsg.type} onClose={() => setStatusMsg(null)} dismissible>{statusMsg.message}</Alert>}

      <div className="bg-white p-4 rounded shadow-sm">
        <Table responsive hover className="align-middle border">
          <thead className="table-light">
            <tr>
              <th>Customer</th>
              <th>Service</th>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(booking => (
              <tr key={booking._id}>
                <td>
                  <div className="fw-bold">{booking.name}</div>
                  <div className="text-muted small">{booking.phone}</div>
                </td>
                <td>{booking.service?.name}</td>
                <td>{booking.date} <br/><span className="text-muted small">{booking.timeSlot}</span></td>
                <td>
                  <Badge bg={booking.status === 'confirmed' ? 'success' : booking.status === 'cancelled' ? 'danger' : 'warning'}>
                    {booking.status}
                  </Badge>
                </td>
                <td>
                  {booking.status !== 'confirmed' && booking.status !== 'cancelled' && (
                    <Button variant="outline-success" size="sm" className="me-2" onClick={() => handleConfirm(booking._id)}>Confirm</Button>
                  )}
                  <Button variant="outline-danger" size="sm" onClick={() => handleDelete(booking._id)}>Delete</Button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan="5" className="text-center py-3">No bookings found</td></tr>}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default ManageBookings;
