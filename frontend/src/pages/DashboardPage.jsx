import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { progressAPI, statsAPI } from '../services/api';

function DashboardPage() {
  const { user, isCISO, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (isCISO) {
          const response = await statsAPI.company();
          setStats(response.data);
        } else {
          const response = await progressAPI.getMy();
          setStats(response.data);
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [isCISO]);

  if (loading) {
    return <div>Loading dashboard...</div>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
        <h1>Welcome, {user?.username}</h1>
        <button onClick={logout}>Logout</button>
      </div>

      {isCISO ? (
        <div>
          <h2>CISO Dashboard</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
            <div style={{ border: '1px solid #ddd', padding: '20px' }}>
              <h3>Total Users</h3>
              <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats?.totalUsers || 0}</p>
            </div>
            <div style={{ border: '1px solid #ddd', padding: '20px' }}>
              <h3>Active Campaigns</h3>
              <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats?.activeCampaigns || 0}</p>
            </div>
            <div style={{ border: '1px solid #ddd', padding: '20px' }}>
              <h3>Avg Click Rate</h3>
              <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats?.avgClickRate || 0}%</p>
            </div>
          </div>

          <div>
            <h3>Quick Actions</h3>
            <Link to="/users">Manage Users</Link> | 
            <Link to="/campaigns">View Campaigns</Link> | 
            <Link to="/campaigns/new">Create Campaign</Link> | 
            <Link to="/statistics">View Statistics</Link>
          </div>
        </div>
      ) : (
        <div>
          <h2>Employee Dashboard</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginBottom: '30px' }}>
            <div style={{ border: '1px solid #ddd', padding: '20px' }}>
              <h3>Tutorials Completed</h3>
              <p style={{ fontSize: '32px', fontWeight: 'bold' }}>
                {stats?.completedTutorials || 0} / {stats?.totalTutorials || 0}
              </p>
            </div>
            <div style={{ border: '1px solid #ddd', padding: '20px' }}>
              <h3>Quiz Score</h3>
              <p style={{ fontSize: '32px', fontWeight: 'bold' }}>
                {stats?.averageScore || 0}%
              </p>
            </div>
          </div>

          <div>
            <h3>Quick Links</h3>
            <Link to="/tutorials">View Tutorials</Link> | 
            <Link to="/quizzes">Take Quiz</Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default DashboardPage;