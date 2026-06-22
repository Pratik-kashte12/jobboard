import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const JobDetail = () => {
  const [job, setJob] = useState(null);
  const [msg, setMsg] = useState('');
  const { id } = useParams();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/jobs/${id}`)
      .then(res => setJob(res.data))
      .catch(err => console.log(err));
  }, [id]);

  const handleApply = async () => {
    if (!user) { navigate('/login'); return; }
    try {
      const res = await axios.post(`http://localhost:5000/api/jobs/${id}/apply`, {}, {
        headers: { 'x-auth-token': token }
      });
      setMsg(res.data.msg);
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Failed to apply');
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/jobs/${id}`, {
        headers: { 'x-auth-token': token }
      });
      navigate('/');
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Failed to delete');
    }
  };

  if (!job) return <p style={{ textAlign: 'center', marginTop: '3rem' }}>Loading...</p>;

  return (
    <div style={{
      maxWidth: '700px', margin: '3rem auto',
      padding: '2rem', borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{ color: '#2563eb' }}>{job.title}</h1>
      <p>🏢 <strong>{job.company}</strong></p>
      <p>📍 {job.location}</p>
      <p>💰 {job.salary || 'Not specified'}</p>
      <span style={{
        background: '#dbeafe', color: '#2563eb',
        padding: '0.2rem 0.8rem', borderRadius: '20px', fontSize: '0.9rem'
      }}>{job.jobType}</span>

      <hr style={{ margin: '1.5rem 0' }} />
      <h3>Job Description</h3>
      <p style={{ lineHeight: '1.7', color: '#374151' }}>{job.description}</p>
      <hr style={{ margin: '1.5rem 0' }} />

      <p>👤 Posted by: <strong>{job.employer?.name}</strong></p>
      <p>👥 Applicants: <strong>{job.applicants?.length}</strong></p>

      {msg && <p style={{ color: 'green', fontWeight: 'bold' }}>{msg}</p>}

      {user && user.role === 'candidate' && (
        <button onClick={handleApply} style={{
          width: '100%', padding: '0.8rem',
          background: '#2563eb', color: 'white',
          border: 'none', borderRadius: '6px',
          fontSize: '1rem', cursor: 'pointer', marginTop: '1rem'
        }}>Apply Now 🚀</button>
      )}

      {user && user.id === job.employer?._id && (
        <button onClick={handleDelete} style={{
          width: '100%', padding: '0.8rem',
          background: '#dc2626', color: 'white',
          border: 'none', borderRadius: '6px',
          fontSize: '1rem', cursor: 'pointer', marginTop: '1rem'
        }}>Delete Job 🗑️</button>
      )}
    </div>
  );
};

export default JobDetail;