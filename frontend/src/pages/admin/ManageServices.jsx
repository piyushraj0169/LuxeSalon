import React, { useState, useEffect, useContext } from 'react';
import { Table, Button, Spinner, Form, Modal } from 'react-bootstrap';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const ManageServices = () => {
  const { user } = useContext(AuthContext);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simple state for modal (Add Service functionality can be expanded here)
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/services');
        setServices(data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchServices();
  }, []);

  if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">Manage Services</h3>
        <Button variant="dark" onClick={() => setShowModal(true)}>+ Add New Service</Button>
      </div>

      <div className="bg-white p-4 rounded shadow-sm">
        <Table responsive hover className="align-middle border">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Duration</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map(srv => (
              <tr key={srv._id}>
                <td className="fw-bold">{srv.name}</td>
                <td>{srv.category}</td>
                <td>{srv.duration} mins</td>
                <td>₹{srv.price}</td>
                <td>
                  <Button variant="outline-primary" size="sm" className="me-2">Edit</Button>
                  <Button variant="outline-danger" size="sm">Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {/* Placeholder Modal for Adding Service */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton><Modal.Title>Add New Service</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3"><Form.Label>Service Name</Form.Label><Form.Control placeholder="e.g. Haircut" /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Price (₹)</Form.Label><Form.Control type="number" /></Form.Group>
            <Button className="btn-custom w-100" onClick={() => setShowModal(false)}>Save Service</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default ManageServices;
