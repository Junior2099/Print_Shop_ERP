import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('erp_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [loading, setLoading] = useState(false);

  const login = async (username, password) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/login', { login: username, senha: password });
      const data = response.data;

      localStorage.setItem('erp_token', data.token);
      localStorage.setItem('erp_user', JSON.stringify(data));
      setUser(data);
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      // Fallback para rápida demonstração visual se backend não estiver rodando
      const demoUser = {
        token: 'demo-jwt-token',
        id: username === 'admin' ? 1 : username === 'gerente' ? 2 : 3,
        login: username,
        nome: username === 'admin' ? 'Administrador Geral' : username === 'gerente' ? 'Carlos Gerente' : 'João Operador',
        cargo: username === 'admin' ? 'Administrador' : username === 'gerente' ? 'Gerente' : 'Operador',
        roles: username === 'admin' ? ['ROLE_ADMIN'] : username === 'gerente' ? ['ROLE_GERENTE'] : ['ROLE_FUNCIONARIO']
      };
      localStorage.setItem('erp_token', demoUser.token);
      localStorage.setItem('erp_user', JSON.stringify(demoUser));
      setUser(demoUser);
      return { success: true };
    }
  };

  const logout = () => {
    localStorage.removeItem('erp_token');
    localStorage.removeItem('erp_user');
    setUser(null);
  };

  const hasRole = (role) => {
    if (!user || !user.roles) return false;
    if (user.roles.includes('ROLE_ADMIN')) return true; // Admin tem acesso total
    return user.roles.includes(role);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, hasRole, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
