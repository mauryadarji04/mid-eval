import React, { useState } from 'react';
import { LogOut, Camera, MapPin, Send, Award, Star, Zap } from 'lucide-react';
import { ReportForm } from './ReportForm';
import { UserProfile } from './UserProfile';

interface CommunityPortalProps {
  onLogout: () => void;
}

export function CommunityPortal({ onLogout }: CommunityPortalProps) {
  const [activeTab, setActiveTab] = useState<'report' | 'profile' | 'leaderboard'>('report');

  return (
    <div className="min-h-screen bg-[#0b0c10] text-white">
      {/* Header */}
      <header className="bg-gray-900/80 border-b border-gray-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-xl font-bold bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
              Professional Community Portal
            </h1>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-all duration-200 border border-gray-700 hover:border-gray-600"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-gray-900/60 border-b border-gray-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('report')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-all duration-300 ${
                activeTab === 'report'
                  ? 'border-cyan-400 text-cyan-400 shadow-lg shadow-cyan-400/20'
                  : 'border-transparent text-gray-300 hover:text-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Camera className="h-4 w-4" />
                <span>Report Issue</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-all duration-300 ${
                activeTab === 'profile'
                  ? 'border-green-400 text-green-400 shadow-lg shadow-green-400/20'
                  : 'border-transparent text-gray-300 hover:text-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Award className="h-4 w-4" />
                <span>My Profile</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-all duration-300 ${
                activeTab === 'leaderboard'
                  ? 'border-purple-400 text-purple-400 shadow-lg shadow-purple-400/20'
                  : 'border-transparent text-gray-300 hover:text-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Star className="h-4 w-4" />
                <span>Leaderboard</span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'report' && <ReportForm />}
        {activeTab === 'profile' && <UserProfile />}
        {activeTab === 'leaderboard' && <Leaderboard />}
      </main>
    </div>
  );
}

function Leaderboard() {
  const topContributors = [
    { rank: 1, name: 'Maria Santos', points: 2450, reports: 45, badge: 'Guardian' },
    { rank: 2, name: 'Ahmed Khan', points: 2100, reports: 38, badge: 'Protector' },
    { rank: 3, name: 'Lisa Chen', points: 1850, reports: 32, badge: 'Watcher' },
    { rank: 4, name: 'Carlos Rodriguez', points: 1650, reports: 28, badge: 'Sentinel' },
    { rank: 5, name: 'Fatima Al-Zahra', points: 1420, reports: 24, badge: 'Observer' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Community Leaderboard</h2>
        <div className="flex items-center space-x-2 text-cyan-400">
          <Zap className="h-5 w-5" />
          <span className="font-semibold">Your Rank: #12</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-yellow-600 to-orange-600 p-6 rounded-xl">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">850</div>
            <div className="text-yellow-100">Your Points</div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-600 to-cyan-600 p-6 rounded-xl">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">15</div>
            <div className="text-green-100">Reports Submitted</div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-6 rounded-xl">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">Observer</div>
            <div className="text-purple-100">Current Badge</div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-700">
          <h3 className="text-lg font-semibold text-white">Top Contributors</h3>
        </div>
        <div className="divide-y divide-gray-700">
          {topContributors.map((contributor) => (
            <div key={contributor.rank} className="px-6 py-4 flex items-center justify-between hover:bg-gray-700/50 transition-colors duration-200">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  contributor.rank === 1 ? 'bg-yellow-500 text-yellow-900' :
                  contributor.rank === 2 ? 'bg-gray-400 text-gray-900' :
                  contributor.rank === 3 ? 'bg-orange-500 text-orange-900' :
                  'bg-gray-600 text-gray-200'
                }`}>
                  {contributor.rank}
                </div>
                <div>
                  <div className="font-semibold text-white">{contributor.name}</div>
                  <div className="text-sm text-gray-400">{contributor.badge}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-cyan-400">{contributor.points} pts</div>
                <div className="text-sm text-gray-400">{contributor.reports} reports</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}