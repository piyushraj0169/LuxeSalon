import React, { useState, useEffect, useContext } from 'react';
import { Table, Badge, Button, Spinner, Alert } from 'react-bootstrap';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';

const MyBookings = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionStatus, setActionStatus] = useState(null);

  const fetchBookings = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('http://localhost:5000/api/bookings/my-bookings', config);
      setBookings(data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user) fetchBookings();
  }, [user]);

  const handleCancel = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`http://localhost:5000/api/bookings/${id}`, config);
      setActionStatus({ type: 'success', message: 'Booking cancelled successfully.' });
      fetchBookings();
    } catch (error) {
      setActionStatus({ type: 'danger', message: 'Failed to cancel booking.' });
    }
  };

  if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;

  return (
    <div>
      <h3 className="fw-bold mb-4">My Bookings</h3>
      
      {actionStatus && (
        <Alert variant={actionStatus.type} onClose={() => setActionStatus(null)} dismissible>
          {actionStatus.message}
        </Alert>
      )}

      <div className="bg-white p-4 rounded shadow-sm">
        {bookings.length === 0 ? (
          <p>You have no bookings yet.</p>
        ) : (
          <Table responsive hover className="align-middle">
            <thead className="table-light">
              <tr>
                <th>Service</th>
                <th>Date</th>
                <th>Time Slot</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(booking => (
                <tr key={booking._id}>
                  <td className="fw-bold">{booking.service?.name}</td>
                  <td>{booking.date}</td>
                  <td>{booking.timeSlot}</td>
                  <td>
                    {booking.status === 'cancelled' ? (
                      <Badge bg="danger">Cancelled</Badge>
                    ) : new Date(booking.date) < new Date() ? (
                      <Badge bg="secondary">Completed</Badge>
                    ) : (
                      <Badge bg="success">Upcoming</Badge>
                    )}
                  </td>
                  <td>
                    {new Date(booking.date) > new Date() && booking.status !== 'cancelled' && (
                      <Button variant="outline-danger" size="sm" onClick={() => handleCancel(booking._id)}>Cancel</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
