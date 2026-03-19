import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, LoginData, RegisterData, AuthContextType } from '../types/auth';

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = 'auth_user';
const USERS_KEY = 'registered_users';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setUser(JSON.parse(stored));
    setIsLoading(false);
  }, []);

  const register = async (data: RegisterData): Promise<void> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const users: (User & { password: string })[] = JSON.parse(
      localStorage.getItem(USERS_KEY) || '[]'
    );

    if (users.find(u => u.email === data.email)) {
      setIsLoading(false);
      throw new Error('E-mail já cadastrado.');
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      name: data.name,
      email: data.email,
    };

    users.push({ ...newUser, password: data.password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setUser(newUser);
    setIsLoading(false);
  };

  const login = async (data: LoginData): Promise<void> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const users: (User & { password: string })[] = JSON.parse(
      localStorage.getItem(USERS_KEY) || '[]'
    );

    const found = users.find(
      u => u.email === data.email && u.password === data.password
    );

    if (!found) {
      setIsLoading(false);
      throw new Error('E-mail ou senha inválidos.');
    }

    const { password: _, ...loggedUser } = found;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser));
    setUser(loggedUser);
    setIsLoading(false);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, isLoading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
