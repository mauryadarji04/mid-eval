import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { CommunityPortal } from './components/CommunityPortal';
import { AuthorityDashboard } from './components/AuthorityDashboard';
import { LoginForm } from './components/LoginForm';

export type UserRole = 'community' | 'authority' | null;

export interface Report {
  id: string;
  title: string;
  description: string;
  location: string;
  coordinates: { lat: number; lng: number };
  photos: string[];
  reporterName: string;
  timestamp: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  validated: boolean;
  aiScore: number;
  riskFactors: string[];
  status: 'pending' | 'approved' | 'rejected' | 'investigating';
}

function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'community' | 'authority'>('landing');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [loginType, setLoginType] = useState<'community' | 'authority'>('community');

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    if (role === 'community') {
      setCurrentPage('community');
    } else if (role === 'authority') {
      setCurrentPage('authority');
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentPage('landing');
  };

  const showLogin = (type: 'community' | 'authority') => {
    setLoginType(type);
    setCurrentPage('login');
  };

  if (currentPage === 'login') {
    return (
      <LoginForm
        type={loginType}
        onLogin={handleLogin}
        onBack={() => setCurrentPage('landing')}
      />
    );
  }

  if (currentPage === 'community' && userRole === 'community') {
    return <CommunityPortal onLogout={handleLogout} />;
  }

  if (currentPage === 'authority' && userRole === 'authority') {
    return <AuthorityDashboard onLogout={handleLogout} />;
  }

  return <LandingPage onShowLogin={showLogin} />;
}

export default App;