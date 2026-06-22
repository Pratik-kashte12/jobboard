import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/jobs')
      .then(res => { setJobs(res.data); setLoading(false); })
      .catch(err => { console.log(err); setLoading(false); });
  }, []);

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#2563eb' }}>Find Your Dream Job 🚀</h1>

      <input
        type="text"
        placeholder="Search by title, company, location..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          width: '100%', padding: '0.8rem',
          fontSize: '1rem', borderRadius: '8px',
          border: '2px solid #2563eb', marginBottom: '2rem',
          boxSizing: 'border-box'
        }}
      />

      {loading ? <p style={{ textAlign: 'center' }}>Loading jobs...</p> : (
        filtered.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'gray' }}>No jobs found!</p>
        ) : (
          filtered.map(job => (
            <div key={job._id} onClick={() => navigate(`/job/${job._id}`)}
              style={{
                border: '1px solid #e5e7eb', borderRadius: '8px',
                padding: '1.5rem', marginBottom: '1rem',
                cursor: 'pointer', transition: 'box-shadow 0.2s',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(37,99,235,0.3)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)'}
            >
              <h2 style={{ color: '#2563eb', margin: '0 0 0.5rem' }}>{job.title}</h2>
              <p style={{ margin: '0.2rem 0' }}>🏢 {job.company}</p>
              <p style={{ margin: '0.2rem 0' }}>📍 {job.location}</p>
              <p style={{ margin: '0.2rem 0' }}>💰 {job.salary || 'Not specified'}</p>
              <span style={{
                background: '#dbeafe', color: '#2563eb',
                padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.8rem'
              }}>{job.jobType}</span>
            </div>
          ))
        )
      )}
    </div>
  );
};

export default Home;