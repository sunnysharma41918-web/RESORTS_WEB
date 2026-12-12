import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { customerService } from '../services/customerService';

const CustomerAuthContext = createContext(null);

export function CustomerAuthProvider({ children }) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const response = await customerService.getMe();
      setCustomer(response.customer || null);
    } catch (_error) {
      setCustomer(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = async (email, password) => {
    const response = await customerService.login({ email, password });
    setCustomer(response.customer);
    return response;
  };

  const register = async (data) => {
    const response = await customerService.register(data);
    setCustomer(response.customer);
    return response;
  };

  const googleLogin = async (credential) => {
    const response = await customerService.googleLogin(credential);
    setCustomer(response.customer);
    return response;
  };

  const logout = async () => {
    try {
      await customerService.logout();
    } finally {
      setCustomer(null);
    }
  };

  return (
    <CustomerAuthContext.Provider
      value={{
        customer,
        loading,
        isAuthenticated: Boolean(customer),
        refresh,
        login,
        register,
        googleLogin,
        logout,
      }}
    >
      {children}
    </CustomerAuthContext.Provider>
  );
}

export function useCustomerAuth() {
  const context = useContext(CustomerAuthContext);
  if (!context) {
    throw new Error('useCustomerAuth must be used within CustomerAuthProvider');
  }
  return context;
}
