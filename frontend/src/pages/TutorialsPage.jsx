import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { tutorialsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

function TutorialsPage() {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { logout } = useAuth();

  useEffect(() => {
    const fetchTutorials = async () => {
      try {
        const response = await tutorialsAPI.getAll();
        setTutorials(response.data);
      } catch (err) {
        setError('Failed to load tutorials');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTutorials();
  }, []);

  if (loading) {
    return <div>Loading tutorials...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>{error}</div>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h1>Security Awareness Tutorials</h1>
        <div>
          <Link to="/dashboard" style={{ marginRight: '15px' }}>Dashboard</Link>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      {tutorials.length === 0 ? (
        <p>No tutorials available yet.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {tutorials.map((tutorial) => (
            <div 
              key={tutorial._id} 
              style={{ 
                border: '1px solid #ddd', 
                padding: '20px',
                borderRadius: '4px'
              }}
            >
              <h3>{tutorial.title}</h3>
              <p>{tutorial.description}</p>
              <div style={{ marginTop: '10px' }}>
                <span style={{ 
                  display: 'inline-block',
                  padding: '4px 8px',
                  backgroundColor: '#e0e0e0',
                  borderRadius: '3px',
                  fontSize: '12px',
                  marginRight: '8px'
                }}>
                  {tutorial.category}
                </span>
                <span style={{ fontSize: '12px', color: '#666' }}>
                  {tutorial.difficulty}
                </span>
              </div>
              <Link 
                to={`/tutorials/${tutorial._id}`}
                style={{ 
                  display: 'inline-block',
                  marginTop: '15px',
                  padding: '8px 16px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '4px'
                }}
              >
                View Tutorial
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TutorialsPage;