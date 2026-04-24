import React, { useState, useEffect, useContext } from 'react';
import { Table, Button, Spinner, Modal, Form } from 'react-bootstrap';
import axios from 'axios';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">Manage Products</h3>
        <Button variant="dark" onClick={() => setShowModal(true)}>+ Add New Product</Button>
      </div>

      <div className="bg-white p-4 rounded shadow-sm">
        <Table responsive hover className="align-middle border">
          <thead className="table-light">
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(prod => (
              <tr key={prod._id}>
                <td><img src={prod.imageUrl} alt="" style={{width: '50px', height: '50px', objectFit:'cover', borderRadius: '5px'}}/></td>
                <td className="fw-bold">{prod.name}</td>
                <td>₹{prod.price}</td>
                <td>
                  <Button variant="outline-primary" size="sm" className="me-2">Edit</Button>
                  <Button variant="outline-danger" size="sm">Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
      
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton><Modal.Title>Add New Product</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3"><Form.Label>Product Name</Form.Label><Form.Control placeholder="e.g. Argan Oil" /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Price (₹)</Form.Label><Form.Control type="number" /></Form.Group>
            <Button className="btn-custom w-100" onClick={() => setShowModal(false)}>Save Product</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default ManageProducts;
