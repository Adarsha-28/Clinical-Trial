import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMe, logout } from '../services/api';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await getMe();
      setUser(response.data.user);
    } catch (err) {
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Dashboard</h2>
        <div style={styles.userInfo}>
          <div style={styles.infoRow}><strong>Name:</strong> {user?.name}</div>
          <div style={styles.infoRow}><strong>Email:</strong> {user?.email}</div>
          <div style={styles.infoRow}><strong>Role:</strong> <span style={styles.roleBadge}>{user?.role}</span></div>
        </div>
        <button onClick={handleLogout} style={styles.button}>Logout</button>
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f5f5f5' },
  card: { backgroundColor: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', width: '100%', maxWidth: '500px' },
  title: { textAlign: 'center', marginBottom: '30px', color: '#333' },
  userInfo: { backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '4px', marginBottom: '20px' },
  infoRow: { padding: '10px 0', fontSize: '16px', borderBottom: '1px solid #e0e0e0' },
  roleBadge: { backgroundColor: '#007bff', color: 'white', padding: '4px 12px', borderRadius: '12px', fontSize: '14px' },
  button: { width: '100%', padding: '12px', fontSize: '16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  loading: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', fontSize: '18px' }
};

export default Dashboard;
