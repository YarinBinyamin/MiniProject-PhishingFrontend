import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function PrivateRoute({ children, requireCISO = false }) {
  const { user, loading, isAuthenticated, isCISO } = useAuth();

  // Show loading state while checking authentication
  if (loading) {
    return <div>Loading...</div>;
  }

  // Not authenticated - redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Route requires CISO role but user is not CISO
  if (requireCISO && !isCISO) {
    return <Navigate to="/dashboard" replace />;
  }

  // All checks passed - render the protected content
  return children;
}

export default PrivateRoute;