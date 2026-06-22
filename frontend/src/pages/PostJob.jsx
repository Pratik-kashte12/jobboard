import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PostJob = () => {
  const [form, setForm] = useState({
    title: '', company: '', location: '',
    description: '', salary: '', jobType: 'full-time'
  });
  const [error, setError] = useState('');
  const { token } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      await axios.post('http://localhost:5000/api/jobs', form, {
        headers: { 'x-auth-token': token }
      });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to post job');
    }
  };

  return (
    <div style={{
      maxWidth: '600px', margin: '3rem auto',
      padding: '2rem', borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center', color: '#2563eb' }}>Post a Job 💼</h2>
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      <input placeholder="Job Title" value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
        style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
      />
      <input placeholder="Company Name" value={form.company}
        onChange={e => setForm({ ...form, company: e.target.value })}
        style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
      />
      <input placeholder="Location" value={form.location}
        onChange={e => setForm({ ...form, location: e.target.value })}
        style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
      />
      <input placeholder="Salary (e.g. 5-8 LPA)" value={form.salary}
        onChange={e => setForm({ ...form, salary: e.target.value })}
        style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
      />
      <select value={form.jobType}
        onChange={e => setForm({ ...form, jobType: e.target.value })}
        style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
      >
        <option value="full-time">Full Time</option>
        <option value="part-time">Part Time</option>
        <option value="remote">Remote</option>
        <option value="internship">Internship</option>
      </select>
      <textarea placeholder="Job Description" value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })}
        rows={5}
        style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
      />
      <button onClick={handleSubmit} style={{
        width: '100%', padding: '0.8rem',
        background: '#2563eb', color: 'white',
        border: 'none', borderRadius: '6px',
        fontSize: '1rem', cursor: 'pointer'
      }}>Post Job</button>
    </div>
  );
};

export default PostJob;