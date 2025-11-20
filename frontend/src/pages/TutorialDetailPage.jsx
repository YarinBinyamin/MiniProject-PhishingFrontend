import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { tutorialsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

function TutorialDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { logout } = useAuth();
  
  const [tutorial, setTutorial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    const fetchTutorial = async () => {
      try {
        const response = await tutorialsAPI.getById(id);
        setTutorial(response.data);
      } catch (err) {
        setError('Failed to load tutorial');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTutorial();
  }, [id]);

  const handleComplete = async () => {
    setCompleting(true);
    try {
      await tutorialsAPI.complete(id);
      alert('Tutorial marked as complete!');
      navigate('/tutorials');
    } catch (err) {
      alert('Failed to mark as complete');
      console.error(err);
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return <div>Loading tutorial...</div>;
  }

  if (error || !tutorial) {
    return (
      <div style={{ padding: '20px' }}>
        <p style={{ color: 'red' }}>{error || 'Tutorial not found'}</p>
        <Link to="/tutorials">Back to Tutorials</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <Link to="/tutorials">← Back to Tutorials</Link>
        <button onClick={logout}>Logout</button>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h1>{tutorial.title}</h1>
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
            Difficulty: {tutorial.difficulty}
          </span>
        </div>
      </div>

      <div style={{ 
        lineHeight: '1.6',
        marginBottom: '30px',
        whiteSpace: 'pre-wrap'
      }}>
        {tutorial.content}
      </div>

      {tutorial.videoUrl && (
        <div style={{ marginBottom: '30px' }}>
          <h3>Video Tutorial</h3>
          <a href={tutorial.videoUrl} target="_blank" rel="noopener noreferrer">
            Watch Video
          </a>
        </div>
      )}

      {tutorial.examples && tutorial.examples.length > 0 && (
        <div style={{ marginBottom: '30px' }}>
          <h3>Examples</h3>
          {tutorial.examples.map((example, index) => (
            <div key={index} style={{ 
              backgroundColor: '#f5f5f5', 
              padding: '15px', 
              marginBottom: '10px',
              borderRadius: '4px'
            }}>
              <p style={{ fontWeight: 'bold' }}>{example.title}</p>
              <p>{example.description}</p>
            </div>
          ))}
        </div>
      )}

      <button 
        onClick={handleComplete}
        disabled={completing}
        style={{ 
          padding: '12px 24px',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: completing ? 'not-allowed' : 'pointer'
        }}
      >
        {completing ? 'Marking Complete...' : 'Mark as Complete'}
      </button>
    </div>
  );
}

export default TutorialDetailPage;