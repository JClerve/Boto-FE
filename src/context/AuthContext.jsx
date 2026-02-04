import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    }
    return null;
  });
  
  const [isAdmin, setIsAdmin] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('isAdmin') === 'true';
    }
    return false;
  });

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
    localStorage.setItem('isAdmin', isAdmin.toString());
  }, [user, isAdmin]);

  const login = (email, password) => {
    // Mock authentication
    if (email === 'admin@boto.com' && password === 'admin123') {
      setUser({ email, name: 'Admin User', role: 'admin' });
      setIsAdmin(true);
      return { success: true, isAdmin: true };
    } else if (password.length > 0) {
      setUser({ email, name: email.split('@')[0], role: 'customer' });
      setIsAdmin(false);
      return { success: true, isAdmin: false };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const signup = (name, email, password) => {
    setUser({ email, name, role: 'customer' });
    setIsAdmin(false);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem('user');
    localStorage.removeItem('isAdmin');
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
