import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Container, Button, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Container className="my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Admin Dashboard</h1>
        <Button variant="danger" onClick={handleLogout}>
          Logout
        </Button>
      </div>

      <Card>
        <Card.Body>
          <h5>Welcome Admin, {user?.name}</h5>
          <p>Email: {user?.email}</p>
          <p>Here you can manage exams and view student results.</p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AdminDashboard;
