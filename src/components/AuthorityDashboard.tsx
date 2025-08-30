import React, { useState, useEffect } from 'react';
import { LogOut, AlertTriangle, Filter, Search, MapPin, Clock, Globe, Users } from 'lucide-react';
import type { Report } from '../App';

interface AuthorityDashboardProps {
  onLogout: () => void;
}

export function AuthorityDashboard({ onLogout }: AuthorityDashboardProps) {
  const [selectedPriority, setSelectedPriority] = useState<'all' | 'critical' | 'high' | 'medium' | 'low'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [reports, setReports] = useState<Report[]>([]);

  // Mock reports data matching the exact UI from the image
  const mockReports: Report[] = [
    {
      id: '1',
      title: 'Illegal mangrove cutting',
      description: 'Heavy machinery observed clearing protected mangrove areas',
      location: 'Sundarbans → Protected Zone A',
      coordinates: { lat: 22.2587, lng: 89.9004 },
      photos: [],
      reporterName: 'Local Community',
      timestamp: '2025-01-15 11:04:48 AM',
      priority: 'critical',
      validated: true,
      aiScore: 80.0,
      riskFactors: [
        'Sanctioned sender: Russia',
        'Sanctioned recipient: Syria',
        'Moderate sender activity (15.1%)'
      ],
      status: 'pending'
    },
    {
      id: '2',
      title: 'Chemical waste dumping',
      description: 'Industrial chemicals being dumped near mangrove roots',
      location: 'Coastal Area → Mangrove Creek',
      coordinates: { lat: 22.3587, lng: 89.8004 },
      photos: [],
      reporterName: 'Fisherman Community',
      timestamp: '2025-01-15 11:04:48 AM',
      priority: 'high',
      validated: true,
      aiScore: 70.0,
      riskFactors: [
        'Sanctioned sender: Syria',
        'Sanctioned recipient: Russia'
      ],
      status: 'investigating'
    },
    {
      id: '3',
      title: 'Healthy mangrove restoration',
      description: 'New saplings showing excellent growth in restoration zone',
      location: 'Restoration Zone → Conservation Area',
      coordinates: { lat: 22.1587, lng: 89.7004 },
      photos: [],
      reporterName: 'Conservation Team',
      timestamp: '2025-01-15 11:04:48 AM',
      priority: 'low',
      validated: true,
      aiScore: 0.0,
      riskFactors: [],
      status: 'approved'
    }
  ];

  useEffect(() => {
    setReports(mockReports);
  }, []);

  const filteredReports = reports.filter(report => {
    const matchesPriority = selectedPriority === 'all' || report.priority === selectedPriority;
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesPriority && matchesSearch;
  });

  const handleStatusUpdate = (reportId: string, newStatus: string) => {
    setReports(prev => prev.map(report => 
      report.id === reportId 
        ? { ...report, status: newStatus as any }
        : report
    ));
  };

  return (
    <div className="min-h-screen bg-[#0b0c10] text-white">
      {/* Header */}
      <header className="bg-gray-900/50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Authority Monitoring Dashboard
            </h1>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-all duration-200"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Stats Overview */}
      <section className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <div className="bg-gray-900/80 rounded-lg p-4 border border-gray-800">
              <div className="text-2xl font-bold text-red-400">3</div>
              <div className="text-gray-400 text-sm">Critical</div>
            </div>
            <div className="bg-gray-900/80 rounded-lg p-4 border border-gray-800">
              <div className="text-2xl font-bold text-orange-400">8</div>
              <div className="text-gray-400 text-sm">High</div>
            </div>
            <div className="bg-gray-900/80 rounded-lg p-4 border border-gray-800">
              <div className="text-2xl font-bold text-yellow-400">15</div>
              <div className="text-gray-400 text-sm">Medium</div>
            </div>
            <div className="bg-gray-900/80 rounded-lg p-4 border border-gray-800">
              <div className="text-2xl font-bold text-green-400">42</div>
              <div className="text-gray-400 text-sm">Low</div>
            </div>
            <div className="bg-gray-900/80 rounded-lg p-4 border border-gray-800">
              <div className="text-2xl font-bold text-cyan-400">28</div>
              <div className="text-gray-400 text-sm">Resolved</div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search reports..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent w-full md:w-80"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value as any)}
                className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="all">All Priorities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Reports Grid - Exact UI from uploaded image */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredReports.map((report) => (
            <ReportCard 
              key={report.id} 
              report={report} 
              onStatusUpdate={handleStatusUpdate}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

interface ReportCardProps {
  report: Report;
  onStatusUpdate: (reportId: string, status: string) => void;
}

function ReportCard({ report, onStatusUpdate }: ReportCardProps) {
  const getPriorityConfig = (priority: string) => {
    switch (priority) {
      case 'critical':
        return {
          bgColor: 'bg-red-600',
          textColor: 'text-red-400',
          borderColor: 'border-red-500/30',
          glowColor: 'shadow-red-500/20'
        };
      case 'high':
        return {
          bgColor: 'bg-orange-600',
          textColor: 'text-orange-400',
          borderColor: 'border-orange-500/30',
          glowColor: 'shadow-orange-500/20'
        };
      case 'medium':
        return {
          bgColor: 'bg-yellow-600',
          textColor: 'text-yellow-400',
          borderColor: 'border-yellow-500/30',
          glowColor: 'shadow-yellow-500/20'
        };
      case 'low':
        return {
          bgColor: 'bg-green-600',
          textColor: 'text-green-400',
          borderColor: 'border-green-500/30',
          glowColor: 'shadow-green-500/20'
        };
      default:
        return {
          bgColor: 'bg-gray-600',
          textColor: 'text-gray-400',
          borderColor: 'border-gray-500/30',
          glowColor: 'shadow-gray-500/20'
        };
    }
  };

  const config = getPriorityConfig(report.priority);

  return (
    <div className={`bg-gray-900/90 rounded-xl border ${config.borderColor} ${config.glowColor} shadow-2xl transition-all duration-300 hover:scale-[1.02] overflow-hidden`}>
      {/* Priority Header - Exact match to uploaded image */}
      <div className={`${config.bgColor} px-4 py-3 flex items-center justify-between`}>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-white rounded-full"></div>
          <span className="text-white font-semibold capitalize">{report.priority}</span>
          <span className="text-white/80 font-medium">${Math.floor(Math.random() * 5000 + 1000)}</span>
        </div>
        <Globe className="h-4 w-4 text-white/60" />
      </div>

      {/* Report Content */}
      <div className="p-4 space-y-4">
        {/* Transaction-style header */}
        <div className="text-gray-300 font-medium">
          {report.location}
        </div>

        {/* Risk Analysis */}
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className={`h-4 w-4 ${config.textColor}`} />
            <span className={`font-semibold ${config.textColor}`}>
              Risk Analysis ({report.aiScore}%)
            </span>
          </div>
          
          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-300 mb-2">Risk Factors:</p>
            {report.riskFactors.length > 0 ? (
              report.riskFactors.map((factor, index) => (
                <div key={index} className="flex items-center space-x-2 text-sm">
                  <div className={`w-2 h-2 rounded-full ${
                    report.priority === 'critical' ? 'bg-red-400' :
                    report.priority === 'high' ? 'bg-orange-400' :
                    report.priority === 'medium' ? 'bg-yellow-400' :
                    'bg-green-400'
                  }`}></div>
                  <span className="text-gray-300">{factor}</span>
                </div>
              ))
            ) : (
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                <span className="text-gray-300">No risk factors detected</span>
              </div>
            )}
          </div>
        </div>

        {/* Recommended Actions */}
        <div>
          <p className="text-sm font-medium text-gray-300 mb-2">Recommended Actions:</p>
          <div className="space-y-1">
            {report.priority === 'critical' && (
              <>
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-red-400"></div>
                  <span className="text-gray-300">File SAR report</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                  <span className="text-gray-300">Temporary hold</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                  <span className="text-gray-300">Enhanced review</span>
                </div>
              </>
            )}
            {report.priority === 'high' && (
              <>
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                  <span className="text-gray-300">Temporary hold</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                  <span className="text-gray-300">Enhanced review</span>
                </div>
              </>
            )}
            {report.priority === 'low' && (
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                <span className="text-gray-300">Approve normally</span>
              </div>
            )}
          </div>
        </div>

        {/* Suspicious Pattern Analysis */}
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center space-x-2 mb-3">
            <AlertTriangle className="h-4 w-4 text-orange-400" />
            <span className="text-orange-400 font-semibold text-sm">Suspicious Environmental Pattern</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
            <div>
              <span className="text-gray-400">Loop Size:</span>
              <div className="text-white font-semibold">{Math.floor(Math.random() * 6 + 2)}</div>
            </div>
            <div>
              <span className="text-gray-400">Total Impact:</span>
              <div className="text-white font-semibold">${Math.floor(Math.random() * 50000 + 10000).toLocaleString()}</div>
            </div>
          </div>

          <div className="mb-3">
            <span className="text-gray-400 text-sm">Participants:</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {['local1', 'gov', 'ngo1', 'local2'].map((participant, index) => (
                <span key={index} className="px-2 py-1 bg-red-600 text-white text-xs rounded-full">
                  {participant}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <span className="text-cyan-400">🇮🇳</span>
                <span className="text-gray-300">India</span>
                <span className="text-gray-500">→</span>
                <span className="text-cyan-400">🇧🇩</span>
                <span className="text-gray-300">Bangladesh</span>
              </div>
            </div>
            <div className="flex items-center space-x-1 text-gray-400">
              <Clock className="h-3 w-3" />
              <span>{report.timestamp}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons - Exact match to uploaded image */}
        <div className="flex space-x-2 pt-2">
          {report.priority !== 'low' ? (
            <>
              <button 
                onClick={() => handleStatusUpdate(report.id, 'rejected')}
                className="flex-1 py-2 px-4 bg-red-600 hover:bg-red-500 rounded-lg font-semibold text-white transition-all duration-200 text-sm"
              >
                Block Transaction
              </button>
              <button 
                onClick={() => handleStatusUpdate(report.id, 'investigating')}
                className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold text-white transition-all duration-200 text-sm"
              >
                Block User
              </button>
            </>
          ) : (
            <button 
              onClick={() => handleStatusUpdate(report.id, 'approved')}
              className="w-full py-2 px-4 bg-green-600 hover:bg-green-500 rounded-lg font-semibold text-white transition-all duration-200 text-sm"
            >
              Approve Report
            </button>
          )}
        </div>
      </div>
    </div>
  );
}