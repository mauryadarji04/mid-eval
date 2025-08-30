import React from 'react';
import { Shield, Users, Satellite, Award, TreePine, Camera, MapPin } from 'lucide-react';

interface LandingPageProps {
  onShowLogin: (type: 'community' | 'authority') => void;
}

export function LandingPage({ onShowLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#0b0c10] text-white">
      {/* Header */}
      <header className="border-b border-gray-800/50 backdrop-blur-sm bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <TreePine className="h-8 w-8 text-cyan-400 drop-shadow-lg" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
                Mangrove Watch
              </h1>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => onShowLogin('community')}
                className="px-6 py-2 bg-gradient-to-r from-green-500 to-cyan-500 rounded-lg font-semibold hover:from-green-400 hover:to-cyan-400 transition-all duration-300 shadow-lg hover:shadow-green-500/25 hover:scale-105 border border-green-400/20"
              >
                Community Login
              </button>
              <button
                onClick={() => onShowLogin('authority')}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-semibold hover:from-blue-500 hover:to-purple-500 transition-all duration-300 shadow-lg hover:shadow-blue-500/25 hover:scale-105 border border-blue-400/20"
              >
                Authority Login
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0b0c10] via-gray-900 to-[#0b0c10]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/10 to-green-900/10"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h2 className="text-5xl sm:text-6xl font-bold mb-6">
              Protecting
              <span className="block bg-gradient-to-r from-cyan-400 via-green-400 to-blue-400 bg-clip-text text-transparent">
                Mangrove Forests
              </span>
              Together
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Professional-grade monitoring system empowering coastal communities to protect mangrove ecosystems 
              through advanced AI validation, satellite analysis, and real-time collaborative conservation.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full mb-4 shadow-lg shadow-cyan-500/25 hover:scale-110 transition-transform duration-300">
                  <Camera className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Report Incidents</h3>
                <p className="text-gray-400">Geotagged photos with instant AI validation</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-cyan-500 rounded-full mb-4 shadow-lg shadow-green-500/25 hover:scale-110 transition-transform duration-300">
                  <Satellite className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">AI Validation</h3>
                <p className="text-gray-400">Satellite data with machine learning analysis</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-4 shadow-lg shadow-purple-500/25 hover:scale-110 transition-transform duration-300">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Gamification</h3>
                <p className="text-gray-400">Professional recognition and achievement system</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">
            Enterprise-Grade Monitoring Technology
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-cyan-500/50 transition-all duration-300">
              <MapPin className="h-10 w-10 text-cyan-400 mb-4" />
              <h4 className="text-lg font-semibold mb-2">Geolocation</h4>
              <p className="text-gray-400 text-sm">Military-grade GPS precision tracking</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-green-500/50 transition-all duration-300">
              <Shield className="h-10 w-10 text-green-400 mb-4" />
              <h4 className="text-lg font-semibold mb-2">AI Validation</h4>
              <p className="text-gray-400 text-sm">Advanced ML algorithms for threat detection</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-purple-500/50 transition-all duration-300">
              <Users className="h-10 w-10 text-purple-400 mb-4" />
              <h4 className="text-lg font-semibold mb-2">Professional Network</h4>
              <p className="text-gray-400 text-sm">Verified community and authority collaboration</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-pink-500/50 transition-all duration-300">
              <Satellite className="h-10 w-10 text-pink-400 mb-4" />
              <h4 className="text-lg font-semibold mb-2">Satellite Data</h4>
              <p className="text-gray-400 text-sm">Real-time satellite change detection</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-cyan-400 mb-2 hover:scale-110 transition-transform duration-300">25,000+</div>
              <div className="text-gray-400">Protected Hectares</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2 hover:scale-110 transition-transform duration-300">5,200</div>
              <div className="text-gray-400">Verified Members</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400 mb-2 hover:scale-110 transition-transform duration-300">99.2%</div>
              <div className="text-gray-400">AI Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-pink-400 mb-2 hover:scale-110 transition-transform duration-300">150+</div>
              <div className="text-gray-400">Government Partners</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900/50 border-t border-gray-800/50 py-8 px-4 sm:px-6 lg:px-8 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2025 Mangrove Watch. Professional-grade coastal ecosystem protection through advanced technology.
          </p>
        </div>
      </footer>
    </div>
  );
}