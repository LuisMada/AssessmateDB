import React, { useState, useEffect } from 'react';
import { ChevronRight, Briefcase, X, CheckCircle, Clock, Target } from 'lucide-react';

const CompanyScreeningDashboard = () => {
  const [animateCards, setAnimateCards] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);

  useEffect(() => {
    setTimeout(() => setAnimateCards(true), 300);
  }, []);

  // Applicants data
  const applicants = [
    { 
      id: 1,
      name: 'Ana Santos', 
      score: 91, 
      skills: ['Comm B2+', 'Typing 85wpm'],
      status: 'Shortlist',
      statusColor: 'bg-emerald-50 text-emerald-700'
    },
    { 
      id: 2,
      name: 'Mike Dela Cruz', 
      score: 88, 
      skills: ['Tech Support', 'Comm B3'],
      status: 'Interview',
      statusColor: 'bg-blue-50 text-blue-700'
    },
    { 
      id: 3,
      name: 'Sarah Johnson', 
      score: 85, 
      skills: ['Typing 90wpm', 'Problem Solving'],
      status: 'Review',
      statusColor: 'bg-yellow-50 text-yellow-700'
    },
    { 
      id: 4,
      name: 'Carlos Rodriguez', 
      score: 92, 
      skills: ['Comm A1', 'Tech B1+'],
      status: 'Shortlist',
      statusColor: 'bg-emerald-50 text-emerald-700'
    },
    { 
      id: 5,
      name: 'Emma Wilson', 
      score: 87, 
      skills: ['English C1', 'Customer Service'],
      status: 'Interview',
      statusColor: 'bg-blue-50 text-blue-700'
    },
  ];

  // Auto-matches data
  const autoMatches = [
    { name: 'James Chen', match: 94, role: 'Customer Success' },
    { name: 'Lisa Park', match: 91, role: 'Technical Support' },
    { name: 'David Okonkwo', match: 89, role: 'Operations' },
    { name: 'Maria Garcia', match: 88, role: 'Support Lead' },
    { name: 'Alex Thompson', match: 86, role: 'Team Lead' },
  ];

  // Filter chips
  const filters = [
    { label: 'Typing > 85wpm', active: true },
    { label: 'English B2+', active: true },
    { label: 'AI Verified', active: true },
  ];

  const ScoreCircle = ({ score }) => {
    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
      <svg width="50" height="50" className="transform -rotate-90">
        <circle
          cx="25"
          cy="25"
          r={radius}
          fill="none"
          stroke="rgba(200, 200, 200, 0.2)"
          strokeWidth="3"
        />
        <circle
          cx="25"
          cy="25"
          r={radius}
          fill="none"
          stroke="url(#scoreGradient)"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <text
          x="25"
          y="30"
          textAnchor="middle"
          fontSize="14"
          fontWeight="bold"
          fill="#1f2937"
        >
          {score}%
        </text>
      </svg>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-screen bg-white border-r border-gray-200 p-6 flex flex-col z-50">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
            CS
          </div>
          <div className="font-semibold text-gray-900">Company Hub</div>
        </div>
        <nav className="space-y-2 flex-1">
          {['Dashboard', 'Companies', 'Screening', 'Analytics', 'Settings'].map((item) => (
            <div
              key={item}
              className={`px-4 py-3 rounded-lg cursor-pointer transition ${
                item === 'Screening'
                  ? 'bg-blue-50 text-blue-600 font-semibold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-2">
                {item === 'Screening' && <Briefcase size={16} />}
                {item}
              </div>
            </div>
          ))}
        </nav>
        <div className="border-t border-gray-200 pt-4">
          <div className="px-4 py-3 rounded-lg bg-gray-50 text-gray-700 text-sm">
            <p className="font-semibold">TechCorp Inc.</p>
            <p className="text-gray-500 text-xs">Hiring Manager</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 min-h-screen flex-1">
        <div className="h-screen overflow-y-auto scroll-smooth">
          {/* Header */}
          <div className="px-6 lg:px-8 py-8 bg-gradient-to-br from-white to-blue-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Screening Dashboard</h1>
              <p className="text-gray-600">Review and manage your applicants efficiently</p>
            </div>
          </div>

          {/* Content Area */}
          <div className="px-6 lg:px-8 py-8 max-w-7xl mx-auto">
            {/* Filter Row */}
            <div className="mb-8">
              <p className="text-sm font-semibold text-gray-700 mb-3">Active Filters</p>
              <div className="flex flex-wrap gap-2">
                {filters.map((filter, idx) => (
                  <div
                    key={idx}
                    className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition ${
                      filter.active
                        ? 'bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 ring-1 ring-purple-300'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    onClick={() => setActiveFilter(filter.label)}
                  >
                    {filter.label}
                    {filter.active && <X size={14} className="inline ml-2" />}
                  </div>
                ))}
              </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-3 gap-8">
              {/* Applicants Table */}
              <div className="col-span-2">
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">Name</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">Score</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">Skills</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">Status</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {applicants.map((applicant, idx) => (
                          <tr
                            key={applicant.id}
                            className="border-b border-gray-100 hover:bg-gray-50 transition"
                            style={{
                              opacity: animateCards ? 1 : 0,
                              transform: animateCards ? 'translateY(0)' : 'translateY(10px)',
                              transition: `all 0.5s ease-out ${idx * 50}ms`,
                            }}
                          >
                            <td className="px-6 py-4">
                              <p className="font-medium text-gray-900">{applicant.name}</p>
                            </td>
                            <td className="px-6 py-4">
                              <ScoreCircle score={applicant.score} />
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex flex-wrap gap-1">
                                {applicant.skills.map((skill, i) => (
                                  <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${applicant.statusColor}`}>
                                {applicant.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <button className="text-blue-600 hover:text-blue-700 font-medium text-sm transition">
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Right Panel - Auto Matches */}
              <div className="col-span-1">
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Top 5 Auto-Matches</h3>
                  <p className="text-xs text-gray-500 mb-6">This Week</p>
                  <div className="space-y-3">
                    {autoMatches.map((match, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border border-purple-100 hover:shadow-md transition cursor-pointer"
                        style={{
                          opacity: animateCards ? 1 : 0,
                          transform: animateCards ? 'scale(1)' : 'scale(0.95)',
                          transition: `all 0.4s ease-out ${idx * 80}ms`,
                        }}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">{match.name}</p>
                            <p className="text-xs text-gray-600">{match.role}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-purple-600 text-sm">{match.match}%</p>
                            <CheckCircle size={16} className="text-emerald-500 mt-1" />
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                            style={{
                              width: animateCards ? `${match.match}%` : '0%',
                              transition: 'width 0.8s ease-out 200ms',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Stat Bar */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl border border-emerald-200 p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="text-emerald-600" size={20} />
                  <p className="text-sm font-semibold text-gray-700">Time to Shortlist</p>
                </div>
                <p className="text-3xl font-bold text-gray-900">48%</p>
                <p className="text-xs text-emerald-700 mt-1">Faster than last month</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200 p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Target className="text-blue-600" size={20} />
                  <p className="text-sm font-semibold text-gray-700">Hiring Accuracy</p>
                </div>
                <p className="text-3xl font-bold text-gray-900">35%</p>
                <p className="text-xs text-blue-700 mt-1">Improvement from AI matching</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyScreeningDashboard;