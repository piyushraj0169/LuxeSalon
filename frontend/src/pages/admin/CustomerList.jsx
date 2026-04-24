import React, { useState, useEffect, useContext } from 'react';
import { Table, Spinner } from 'react-bootstrap';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';

const CustomerList = () => {
  const { user } = useContext(AuthContext);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get('http://localhost:5000/api/admin/users', config);
        setCustomers(data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };
    if (user) fetchUsers();
  }, [user]);

  if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;

  return (
    <div>
      <h3 className="fw-bold mb-4">Customer Directory</h3>
      <div className="bg-white p-4 rounded shadow-sm">
        <Table responsive hover className="align-middle">
          <thead className="table-light">
            <tr>
              <th>Profile</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Total Bookings</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c._id}>
                <td>
                   {c.profileImage ? (
                    <img src={c.profileImage} alt="" className="rounded-circle" style={{ width: '40px', height: '40px', objectFit: 'cover'}} />
                   ) : (
                    <div className="bg-secondary rounded-circle d-flex align-items-center justify-content-center text-white fw-bold" style={{ width: '40px', height: '40px'}}>
                      {c.name.charAt(0)}
                    </div>
                   )}
                </td>
                <td className="fw-bold">{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone || 'N/A'}</td>
                <td>{c.totalBookings || 0}</td>
                <td>{c.isAdmin ? 'Admin' : 'User'}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default CustomerList;
