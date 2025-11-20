import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function PrivateRoute({ children, requireCISO = false }) {
  const { isAuthenticated, isCISO } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requireCISO && !isCISO) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default PrivateRoute;