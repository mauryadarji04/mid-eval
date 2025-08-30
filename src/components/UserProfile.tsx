import React from 'react';
import { Award, Camera, MapPin, Calendar, Star, Zap, Shield } from 'lucide-react';

export function UserProfile() {
  const userStats = {
    name: 'Maria Santos',
    email: 'maria.santos@email.com',
    joinDate: '2024-03-15',
    totalPoints: 850,
    reportsSubmitted: 15,
    currentBadge: 'Observer',
    nextBadge: 'Sentinel',
    pointsToNext: 150,
  };

  const badges = [
    { name: 'First Report', icon: Camera, color: 'from-blue-500 to-cyan-500', earned: true },
    { name: 'Location Scout', icon: MapPin, color: 'from-green-500 to-emerald-500', earned: true },
    { name: 'Consistent Reporter', icon: Calendar, color: 'from-purple-500 to-pink-500', earned: true },
    { name: 'Observer', icon: Star, color: 'from-yellow-500 to-orange-500', earned: true },
    { name: 'Sentinel', icon: Shield, color: 'from-red-500 to-pink-500', earned: false },
    { name: 'Guardian', icon: Award, color: 'from-cyan-500 to-blue-500', earned: false },
  ];

  const recentReports = [
    { id: 1, title: 'Plastic waste dumping', location: 'Mangrove Creek, Sector 7', date: '2025-01-10', status: 'validated' },
    { id: 2, title: 'Illegal tree cutting', location: 'Protected Zone A', date: '2025-01-08', status: 'investigating' },
    { id: 3, title: 'Oil spill detected', location: 'Coastal Area B', date: '2025-01-05', status: 'validated' },
  ];

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl p-6 border border-gray-600">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-green-500 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-white">{userStats.name.charAt(0)}</span>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-1">{userStats.name}</h2>
            <p className="text-gray-400 mb-2">{userStats.email}</p>
            <div className="flex items-center space-x-4 text-sm text-gray-300">
              <span>Member since {userStats.joinDate}</span>
              <span>•</span>
              <span className="text-cyan-400 font-semibold">{userStats.currentBadge}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <Zap className="h-8 w-8 text-yellow-400" />
            <span className="text-2xl font-bold text-white">{userStats.totalPoints}</span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Total Points</h3>
          <p className="text-gray-400 text-sm">{userStats.pointsToNext} to next badge</p>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <Camera className="h-8 w-8 text-green-400" />
            <span className="text-2xl font-bold text-white">{userStats.reportsSubmitted}</span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Reports</h3>
          <p className="text-gray-400 text-sm">Submitted this month</p>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <Award className="h-8 w-8 text-purple-400" />
            <span className="text-2xl font-bold text-white">4</span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Badges</h3>
          <p className="text-gray-400 text-sm">Achievements earned</p>
        </div>
      </div>

      {/* Progress to Next Badge */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Progress to {userStats.nextBadge}</h3>
          <span className="text-cyan-400 font-semibold">{userStats.pointsToNext} points needed</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-cyan-500 to-green-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${((1000 - userStats.pointsToNext) / 1000) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Badges */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-6">Achievements</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.name}
              className={`p-4 rounded-xl border transition-all duration-300 ${
                badge.earned
                  ? `bg-gradient-to-br ${badge.color} border-transparent shadow-lg`
                  : 'bg-gray-700 border-gray-600 opacity-50'
              }`}
            >
              <badge.icon className="h-8 w-8 text-white mb-2 mx-auto" />
              <p className="text-sm font-semibold text-white text-center">{badge.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-6">Recent Reports</h3>
        <div className="space-y-4">
          {recentReports.map((report) => (
            <div key={report.id} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg border border-gray-600">
              <div className="flex-1">
                <h4 className="font-semibold text-white mb-1">{report.title}</h4>
                <p className="text-sm text-gray-400 mb-1">{report.location}</p>
                <p className="text-xs text-gray-500">{report.date}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                report.status === 'validated' ? 'bg-green-600 text-green-100' :
                report.status === 'investigating' ? 'bg-yellow-600 text-yellow-100' :
                'bg-gray-600 text-gray-100'
              }`}>
                {report.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}