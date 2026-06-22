import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'candidate' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', form);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div style={{
      maxWidth: '400px', margin: '5rem auto',
      padding: '2rem', borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center', color: '#2563eb' }}>Register 🚀</h2>
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      <input
        type="text" placeholder="Full Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
      />
      <input
        type="email" placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
        style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
      />
      <input
        type="password" placeholder="Password"
        value={form.password}
        onChange={e => setForm({ ...form, password: e.target.value })}
        style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
      />
      <select
        value={form.role}
        onChange={e => setForm({ ...form, role: e.target.value })}
        style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
      >
        <option value="candidate">Job Seeker (Candidate)</option>
        <option value="employer">Employer (Job Poster)</option>
      </select>

      <button onClick={handleSubmit} style={{
        width: '100%', padding: '0.8rem',
        background: '#2563eb', color: 'white',
        border: 'none', borderRadius: '6px',
        fontSize: '1rem', cursor: 'pointer'
      }}>Register</button>

      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        Already have account? <Link to="/login">Login karo</Link>
      </p>
    </div>
  );
};

export default Register;