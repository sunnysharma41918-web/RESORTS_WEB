import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useCustomerAuth } from '../../context/CustomerAuthContext';

export default function CustomerAuthGuard({ children }) {
  const { isAuthenticated, loading } = useCustomerAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f6ecd9]">
        <span className="text-sm text-[#3b2a26]">Loading your account...</span>
      </div>
    );
  }
  if (!isAuthenticated) {
    return <Navigate to="/account" state={{ from: location }} replace />;
  }
  return children;
}
