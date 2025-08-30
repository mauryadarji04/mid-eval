import React, { useState } from 'react';
import { ArrowLeft, Shield, Users, Eye, EyeOff } from 'lucide-react';
import { OAuthButtons } from './OAuthButtons';

interface LoginFormProps {
  type: 'community' | 'authority';
  onLogin: (role: 'community' | 'authority') => void;
  onBack: () => void;
}

export function LoginForm({ type, onLogin, onBack }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate authentication with MongoDB
    setTimeout(() => {
      setIsLoading(false);
      onLogin(type);
    }, 1500);
  };

  const handleOAuthLogin = async (provider: 'google' | 'github', role: 'community' | 'authority') => {
    setIsLoading(true);
    
    // Simulate OAuth flow
    setTimeout(() => {
      setIsLoading(false);
      onLogin(role);
    }, 2000);
  };
  const isAuthority = type === 'authority';

  return (
    <div className="min-h-screen bg-[#0b0c10] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b0c10] via-gray-900 to-[#0b0c10]"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/5 to-green-900/5"></div>
      
      <div className="max-w-md w-full space-y-8 relative z-10">
        <div>
          <button
            onClick={onBack}
            className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors duration-200 mb-6 group"
          >
            <ArrowLeft className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
            Back to Home
          </button>
          
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-6 ${
              isAuthority 
                ? 'bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg shadow-blue-500/25' 
                : 'bg-gradient-to-br from-green-500 to-cyan-500 shadow-lg shadow-green-500/25'
            }`}>
              {isAuthority ? <Shield className="h-8 w-8 text-white" /> : <Users className="h-8 w-8 text-white" />}
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">
              {isAuthority ? 'Authority Portal' : 'Community Portal'}
            </h2>
            <p className="text-gray-400">
              {isAuthority 
                ? 'Monitor and manage mangrove conservation efforts' 
                : 'Report incidents and protect your coastal environment'
              }
            </p>
          </div>
        </div>

        <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl border border-gray-700 p-6 shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="flex bg-gray-800 rounded-lg p-1">
              <button
                type="button"
                onClick={() => setIsRegister(false)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  !isRegister 
                    ? 'bg-cyan-600 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setIsRegister(true)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  isRegister 
                    ? 'bg-cyan-600 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {isRegister && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required={isRegister}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                  placeholder="Enter your full name"
                />
              </div>
            )}
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 pr-12"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg text-sm font-medium text-white transition-all duration-300 ${
                isAuthority
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg hover:shadow-blue-500/25 hover:scale-[1.02]'
                  : 'bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-400 hover:to-cyan-400 shadow-lg hover:shadow-green-500/25 hover:scale-[1.02]'
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  {isRegister ? 'Creating Account...' : 'Signing In...'}
                </div>
              ) : (
                isRegister ? 'Create Account' : 'Sign In'
              )}
            </button>
          </form>

          <OAuthButtons 
            onOAuthLogin={handleOAuthLogin}
            role={type}
            isLoading={isLoading}
          />
          <div className="text-center">
            <p className="text-sm text-gray-400">
              {isRegister ? 'Creating an account means you agree to our terms' : 'Demo: any email and password'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}