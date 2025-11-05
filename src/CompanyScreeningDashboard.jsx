import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock, Target, ChevronRight, Search, Filter, Save, Bell, Settings, RefreshCw, Users, Building2, Zap } from 'lucide-react';
import Sidebar from './Sidebar';

const CompanyScreeningDashboard = ({ onDashboardSwitch }) => {
  const [animateCards, setAnimateCards] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);
  const [activeTab, setActiveTab] = useState('screening'); // 'screening' or 'talent-network'
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFilters, setExpandedFilters] = useState(false);
  const [selectedSkillCategory, setSelectedSkillCategory] = useState(null);
  const [selectedSkillLevel, setSelectedSkillLevel] = useState(null);
  const [aiVerifiedOnly, setAiVerifiedOnly] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimateCards(true), 300);
  }, []);

  // Screening Dashboard Data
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

  // Talent Network Data
  const talentNetworkApplicants = [
    {
      id: 1,
      name: 'A. Reyes',
      currentRole: 'Customer Service Rep',
      goal: 'Entry-Level Applicant',
      skills: [
        { name: 'Communication', level: 'B3', category: 'Customer Service' },
        { name: 'Typing', level: '90 wpm', category: 'Technical' },
        { name: 'Technical Support Aptitude', level: '84%', category: 'Technical Support' },
      ],
      sharedBy: 'TeleConnect BPO',
      aiVerified: true,
    },
    {
      id: 2,
      name: 'Maria Santos',
      currentRole: 'Support Specialist',
      goal: 'Mid-Level Professional',
      skills: [
        { name: 'Communication', level: 'B2+', category: 'Customer Service' },
        { name: 'Problem Solving', level: '92%', category: 'Technical Support' },
        { name: 'English', level: 'C1', category: 'Language' },
      ],
      sharedBy: 'SkyServe BPO',
      aiVerified: true,
    },
    {
      id: 3,
      name: 'John Chen',
      currentRole: 'Customer Service Agent',
      goal: 'Team Lead',
      skills: [
        { name: 'Communication', level: 'B1+', category: 'Customer Service' },
        { name: 'Leadership', level: '87%', category: 'Management' },
        { name: 'Typing', level: '85 wpm', category: 'Technical' },
      ],
      sharedBy: 'CallCenter Plus',
      aiVerified: true,
    },
    {
      id: 4,
      name: 'Carmen Ruiz',
      currentRole: 'Bilingual Support Rep',
      goal: 'Support Manager',
      skills: [
        { name: 'Communication', level: 'B3', category: 'Customer Service' },
        { name: 'Spanish Fluency', level: 'Native', category: 'Language' },
        { name: 'Customer Retention', level: '88%', category: 'Customer Service' },
      ],
      sharedBy: 'TeleConnect BPO',
      aiVerified: false,
    },
  ];

  const partnerCompanies = [
    { name: 'TeleConnect BPO', applicantCount: 35, logo: '', color: 'from-purple-500 to-blue-500' },
    { name: 'SkyServe BPO', applicantCount: 28, logo: '', color: 'from-blue-500 to-cyan-500' },
    { name: 'CallCenter Plus', applicantCount: 22, logo: '', color: 'from-emerald-500 to-green-500' },
    { name: 'TechPro Services', applicantCount: 19, logo: '', color: 'from-amber-500 to-orange-500' },
  ];

  // Filter options
  const skillCategories = ['Customer Service', 'Technical Support', 'Management', 'Quality', 'Language', 'Soft Skills'];
  const skillLevels = ['B1', 'B1+', 'B2', 'B2+', 'B3', 'A1', 'A2', 'C1'];

  // Filter talent network applicants
  const filteredTalentApplicants = talentNetworkApplicants.filter((applicant) => {
    const matchesSearch = applicant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          applicant.currentRole.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          applicant.skills.some(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = !selectedSkillCategory || 
                           applicant.skills.some(s => s.category === selectedSkillCategory);

    const matchesSkillLevel = !selectedSkillLevel || 
                             applicant.skills.some(s => s.level.includes(selectedSkillLevel));

    const matchesAiVerified = !aiVerifiedOnly || applicant.aiVerified;

    return matchesSearch && matchesCategory && matchesSkillLevel && matchesAiVerified;
  });

  const autoMatches = [
    { name: 'James Chen', match: 94, role: 'Customer Success' },
    { name: 'Lisa Park', match: 91, role: 'Technical Support' },
    { name: 'David Okonkwo', match: 89, role: 'Operations' },
    { name: 'Maria Garcia', match: 88, role: 'Support Lead' },
    { name: 'Alex Thompson', match: 86, role: 'Team Lead' },
  ];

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

  // Screening Dashboard View
  const ScreeningView = () => (
    <>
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
                {filter.active && <span className="inline ml-2">✕</span>}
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
    </>
  );

  // Talent Network View
  const TalentNetworkView = () => (
    <>
      {/* Header */}
      <div className="px-6 lg:px-8 py-8 lg:py-12 bg-gradient-to-br from-white to-blue-50 border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
            Visibility Applicant Pool
          </h1>
          <p className="text-lg text-gray-600">Discover skilled applicants shared across verified partners.</p>

          {/* Header Icons */}
          <div className="flex gap-4 mt-6">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition" title="Notifications">
              <Bell size={20} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition" title="Settings">
              <Settings size={20} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition" title="Refresh pool">
              <RefreshCw size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filter Panel */}
      <div className="px-6 lg:px-8 py-6 bg-white border-b border-gray-100 sticky top-24 z-30">
        <div className="max-w-7xl mx-auto">
          {/* Search Bar */}
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search applicants by skill, company, or name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
            </div>
            <button
              onClick={() => setExpandedFilters(!expandedFilters)}
              className="px-4 py-3 rounded-full border border-gray-300 hover:bg-gray-50 flex items-center gap-2 transition"
            >
              <Filter size={20} className="text-gray-600" />
              <span className="text-gray-700 font-medium">Filters</span>
            </button>
            <button className="px-4 py-3 rounded-full border border-gray-300 hover:bg-gray-50 flex items-center gap-2 transition">
              <Save size={20} className="text-gray-600" />
              <span className="text-gray-700 font-medium">Save Search</span>
            </button>
          </div>

          {/* Expanded Filters */}
          {expandedFilters && (
            <div className="space-y-4 pb-6 border-t border-gray-200 pt-6">
              {/* Skill Category Dropdown */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Skill Category</label>
                <select
                  value={selectedSkillCategory || ''}
                  onChange={(e) => setSelectedSkillCategory(e.target.value || null)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">All Categories</option>
                  {skillCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Skill Level Dropdown */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Skill Level</label>
                <select
                  value={selectedSkillLevel || ''}
                  onChange={(e) => setSelectedSkillLevel(e.target.value || null)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">All Levels</option>
                  {skillLevels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>

              {/* AI Verified Toggle */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="aiVerified"
                  checked={aiVerifiedOnly}
                  onChange={(e) => setAiVerifiedOnly(e.target.checked)}
                  className="w-4 h-4 rounded accent-purple-600"
                />
                <label htmlFor="aiVerified" className="text-sm font-medium text-gray-700">
                  Show AI-Verified Applicants Only
                </label>
              </div>
            </div>
          )}

          {/* Filter Tags */}
          {(selectedSkillCategory || selectedSkillLevel || aiVerifiedOnly) && (
            <div className="flex flex-wrap gap-2">
              {selectedSkillCategory && (
                <div className="inline-flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                  <span className="text-sm text-blue-700 font-medium">{selectedSkillCategory}</span>
                  <button
                    onClick={() => setSelectedSkillCategory(null)}
                    className="text-blue-500 hover:text-blue-700"
                  >
                    ×
                  </button>
                </div>
              )}
              {selectedSkillLevel && (
                <div className="inline-flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                  <span className="text-sm text-blue-700 font-medium">Level: {selectedSkillLevel}</span>
                  <button
                    onClick={() => setSelectedSkillLevel(null)}
                    className="text-blue-500 hover:text-blue-700"
                  >
                    ×
                  </button>
                </div>
              )}
              {aiVerifiedOnly && (
                <div className="inline-flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                  <span className="text-sm text-blue-700 font-medium">AI Verified</span>
                  <button
                    onClick={() => setAiVerifiedOnly(false)}
                    className="text-blue-500 hover:text-blue-700"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Top Stats Banner */}
      <div className="px-6 lg:px-8 py-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4 flex items-center gap-3">
            <Users size={24} className="text-blue-600" />
            <div>
              <p className="text-sm text-blue-600 font-medium">Applicants This Week</p>
              <p className="text-2xl font-bold text-blue-900">2,143</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-4 flex items-center gap-3">
            <Building2 size={24} className="text-purple-600" />
            <div>
              <p className="text-sm text-purple-600 font-medium">Partner Companies</p>
              <p className="text-2xl font-bold text-purple-900">54</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 rounded-lg p-4 flex items-center gap-3">
            <Zap size={24} className="text-emerald-600" />
            <div>
              <p className="text-sm text-emerald-600 font-medium">Avg. Response Time</p>
              <p className="text-2xl font-bold text-emerald-900">2.3 days</p>
            </div>
          </div>
        </div>
      </div>

      {/* Applicant Cards Grid */}
      <div className="px-6 lg:px-8 py-8 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Discoverable Applicants ({filteredTalentApplicants.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTalentApplicants.map((applicant, idx) => (
            <div
              key={applicant.id}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              style={{
                opacity: animateCards ? 1 : 0,
                transform: animateCards ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.5s ease-out ${idx * 50}ms`,
              }}
            >
              {/* Profile Top */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center text-xl flex-shrink-0">
                  
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900">{applicant.name}</h3>
                    {applicant.aiVerified && (
                      <span className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold" title="AI Verified">
                        ✓
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 mt-1">{applicant.currentRole}</p>
                  <p className="text-xs text-gray-500">{applicant.goal}</p>
                </div>
              </div>

              {/* Skill Badges */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {applicant.skills.slice(0, 3).map((skill, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium border border-blue-100"
                  >
                    {skill.name} {skill.level}
                  </span>
                ))}
              </div>

              {/* Action Row */}
              <div className="flex gap-3">
                <button className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:shadow-md transition hover:from-purple-700 hover:to-blue-700">
                  Request Contact
                </button>
                <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition flex items-center justify-center gap-1">
                  View Profile
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredTalentApplicants.length === 0 && (
          <div className="text-center py-12">
            <Users size={48} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No applicants match your filters.</p>
            <p className="text-gray-500 text-sm">Try adjusting your search criteria.</p>
          </div>
        )}
      </div>

      {/* Partner Companies Section */}
      <div className="px-6 lg:px-8 py-12 max-w-7xl mx-auto bg-white border-t border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Partner Companies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {partnerCompanies.map((company, idx) => (
            <div
              key={company.name}
              className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-md transition"
              style={{
                opacity: animateCards ? 1 : 0,
                transform: animateCards ? 'scale(1)' : 'scale(0.95)',
                transition: `all 0.5s ease-out ${idx * 100}ms`,
              }}
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${company.color} flex items-center justify-center text-xl mb-3`}>
                {company.logo}
              </div>
              <h3 className="font-bold text-gray-900">{company.name}</h3>
              <p className="text-sm text-gray-600 mt-2">
                <span className="font-semibold text-purple-600">{company.applicantCount}</span> applicants shared
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="px-6 lg:px-8 py-12 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-3">From tests to dashboards to shared pools — every feature improves the quality of hiring.</h3>
          <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
            Leverage our verified talent network to find the right candidates faster.
          </p>
          <button className="inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition">
            Invite Your Company to Share Applicants
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex">
      {/* Unified Sidebar */}
      <Sidebar dashboardType="company" onDashboardSwitch={onDashboardSwitch} />

      {/* Main Content */}
      <div className="ml-64 min-h-screen flex-1">
        <div className="h-screen overflow-y-auto scroll-smooth">
          {/* Tab Navigation */}
          <div className="sticky top-0 z-50 bg-white border-b border-gray-200 px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex gap-8">
                <button
                  onClick={() => setActiveTab('screening')}
                  className={`py-4 px-2 font-semibold transition border-b-2 ${
                    activeTab === 'screening'
                      ? 'border-purple-600 text-purple-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Screening Dashboard
                </button>
                <button
                  onClick={() => setActiveTab('talent-network')}
                  className={`py-4 px-2 font-semibold transition border-b-2 ${
                    activeTab === 'talent-network'
                      ? 'border-purple-600 text-purple-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Talent Network
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          {activeTab === 'screening' ? <ScreeningView /> : <TalentNetworkView />}
        </div>
      </div>
    </div>
  );
};

export default CompanyScreeningDashboard;