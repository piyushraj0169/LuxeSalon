import React, { useState, useContext } from 'react';
import { Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    profileImage: user?.profileImage || '' // Base64 or URL
  });
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const body = { ...formData, ...(password && { password }) };
      const { data } = await axios.put('http://localhost:5000/api/auth/profile', body, config);
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      setStatus({ type: 'success', message: 'Profile updated successfully!' });
      setPassword('');
    } catch (error) {
      setStatus({ type: 'danger', message: error.response?.data?.message || 'Error updating profile' });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, profileImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <h3 className="fw-bold mb-4">My Profile</h3>
      
      {status && (
        <Alert variant={status.type} onClose={() => setStatus(null)} dismissible>
          {status.message}
        </Alert>
      )}

      <Row>
        <Col md={8} lg={6}>
          <Card className="shadow-sm border-0 p-4">
            <Form onSubmit={handleSubmit}>
              <div className="text-center mb-4">
                <div className="mb-3">
                  {formData.profileImage ? (
                    <img src={formData.profileImage} alt="Profile" className="rounded-circle" style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
                  ) : (
                    <div className="bg-secondary mx-auto rounded-circle d-flex align-items-center justify-content-center text-white display-4" style={{ width: '100px', height: '100px' }}>
                      {user?.name.charAt(0)}
                    </div>
                  )}
                </div>
                <Form.Group controlId="formFile" className="mb-3 mx-auto" style={{ maxWidth: '250px' }}>
                  <Form.Control type="file" size="sm" accept="image/*" onChange={handleImageChange} />
                </Form.Group>
              </div>

              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" value={user?.email || ''} disabled />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control type="tel" name="phone" value={formData.phone} onChange={handleChange} />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>New Password (Optional)</Form.Label>
                <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Leave blank to keep current password" />
              </Form.Group>

              <Button type="submit" className="btn-custom w-100">Save Changes</Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Profile;
