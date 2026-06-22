import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user]);

  return (
    <div style={{
      maxWidth: '700px', margin: '3rem auto',
      padding: '2rem', borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{ color: '#2563eb' }}>Dashboard 👋</h1>
      <div style={{
        background: '#eff6ff', padding: '1.5rem',
        borderRadius: '8px', marginTop: '1rem'
      }}>
        <p>👤 <strong>Name:</strong> {user?.name}</p>
        <p>📧 <strong>Email:</strong> {user?.email}</p>
        <p>🎭 <strong>Role:</strong> {user?.role}</p>
      </div>

      {user?.role === 'employer' && (
        <button onClick={() => navigate('/post-job')} style={{
          width: '100%', padding: '0.8rem',
          background: '#2563eb', color: 'white',
          border: 'none', borderRadius: '6px',
          fontSize: '1rem', cursor: 'pointer', marginTop: '1.5rem'
        }}>+ Post a New Job</button>
      )}

      {user?.role === 'candidate' && (
        <button onClick={() => navigate('/')} style={{
          width: '100%', padding: '0.8rem',
          background: '#2563eb', color: 'white',
          border: 'none', borderRadius: '6px',
          fontSize: '1rem', cursor: 'pointer', marginTop: '1.5rem'
        }}>🔍 Browse Jobs</button>
      )}
    </div>
  );
};

export default Dashboard;