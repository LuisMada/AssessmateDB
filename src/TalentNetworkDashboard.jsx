import React, { useState, useEffect } from 'react';
import { Search, Filter, Save, Bell, Settings, RefreshCw, Users, Building2, Zap, ChevronRight } from 'lucide-react';
import Sidebar from './Sidebar';

const TalentNetworkDashboard = ({ onDashboardSwitch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFilters, setExpandedFilters] = useState(false);
  const [animateCards, setAnimateCards] = useState(false);
  const [selectedSkillCategory, setSelectedSkillCategory] = useState(null);
  const [selectedSkillLevel, setSelectedSkillLevel] = useState(null);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [aiVerifiedOnly, setAiVerifiedOnly] = useState(false);
  const [activeSavedSearches, setActiveSavedSearches] = useState([]);

  useEffect(() => {
    setTimeout(() => setAnimateCards(true), 300);
  }, []);

  // Mock applicants data (same structure as ApplicantDashboard data)
  const applicants = [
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
      sharedByLogo: 'BUILDING',
      aiVerified: true,
      avatar: 'USER',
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
      sharedByLogo: 'BUILDING',
      aiVerified: true,
      avatar: 'USER',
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
      sharedByLogo: 'BUILDING',
      aiVerified: true,
      avatar: 'USER',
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
      sharedByLogo: 'BUILDING',
      aiVerified: false,
      avatar: 'USER',
    },
    {
      id: 5,
      name: 'James Wilson',
      currentRole: 'Technical Support',
      goal: 'Senior Technician',
      skills: [
        { name: 'Technical Support', level: 'B2+', category: 'Technical Support' },
        { name: 'Problem Solving', level: '95%', category: 'Technical Support' },
        { name: 'Typing', level: '92 wpm', category: 'Technical' },
      ],
      sharedBy: 'TechPro Services',
      sharedByLogo: 'BUILDING',
      aiVerified: true,
      avatar: 'USER',
    },
    {
      id: 6,
      name: 'Sophia Liu',
      currentRole: 'Chat Support Agent',
      goal: 'Quality Assurance Lead',
      skills: [
        { name: 'Communication', level: 'B2+', category: 'Customer Service' },
        { name: 'Quality Assurance', level: '89%', category: 'Quality' },
        { name: 'Typing', level: '88 wpm', category: 'Technical' },
      ],
      sharedBy: 'SkyServe BPO',
      sharedByLogo: 'BUILDING',
      aiVerified: true,
      avatar: 'USER',
    },
    {
      id: 7,
      name: 'Diego Martinez',
      currentRole: 'Voice Support Rep',
      goal: 'Call Center Manager',
      skills: [
        { name: 'Communication', level: 'A2', category: 'Customer Service' },
        { name: 'Leadership', level: '83%', category: 'Management' },
        { name: 'English Proficiency', level: 'B1+', category: 'Language' },
      ],
      sharedBy: 'CallCenter Plus',
      sharedByLogo: 'BUILDING',
      aiVerified: false,
      avatar: 'USER',
    },
    {
      id: 8,
      name: 'Priya Patel',
      currentRole: 'Email Support Specialist',
      goal: 'Knowledge Manager',
      skills: [
        { name: 'Communication', level: 'B2', category: 'Customer Service' },
        { name: 'Documentation', level: '91%', category: 'Quality' },
        { name: 'Technical Knowledge', level: 'B1', category: 'Technical' },
      ],
      sharedBy: 'TechPro Services',
      sharedByLogo: 'BUILDING',
      aiVerified: true,
      avatar: 'USER',
    },
    {
      id: 9,
      name: 'Lucas Oliveira',
      currentRole: 'Junior Support Agent',
      goal: 'Senior Support Specialist',
      skills: [
        { name: 'Communication', level: 'B1', category: 'Customer Service' },
        { name: 'Typing', level: '80 wpm', category: 'Technical' },
        { name: 'Adaptability', level: '86%', category: 'Soft Skills' },
      ],
      sharedBy: 'TeleConnect BPO',
      sharedByLogo: 'BUILDING',
      aiVerified: false,
      avatar: 'USER',
    },
  ];

  // Partner companies
  const partnerCompanies = [
    { name: 'TeleConnect BPO', applicantCount: 35, logo: 'BUILDING', color: 'from-purple-500 to-blue-500' },
    { name: 'SkyServe BPO', applicantCount: 28, logo: 'BUILDING', color: 'from-blue-500 to-cyan-500' },
    { name: 'CallCenter Plus', applicantCount: 22, logo: 'BUILDING', color: 'from-emerald-500 to-green-500' },
    { name: 'TechPro Services', applicantCount: 19, logo: 'BUILDING', color: 'from-amber-500 to-orange-500' },
  ];

  // Filter options
  const skillCategories = ['Customer Service', 'Technical Support', 'Management', 'Quality', 'Language', 'Soft Skills'];
  const skillLevels = ['B1', 'B1+', 'B2', 'B2+', 'B3', 'A1', 'A2', 'C1'];
  const experienceRanges = ['0–2 yrs', '2–5 yrs', '5+ yrs'];

  // Filter applicants
  const filteredApplicants = applicants.filter((applicant) => {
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

  const handleSaveSearch = () => {
    const searchName = `Search_${new Date().toLocaleTimeString()}`;
    setActiveSavedSearches([...activeSavedSearches, searchName]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex">
      {/* Sidebar */}
      <Sidebar dashboardType="company" onDashboardSwitch={onDashboardSwitch} />

      {/* Main Content */}
      <div className="ml-64 min-h-screen flex-1">
        <div className="h-screen overflow-y-auto scroll-smooth">
          {/* Header */}
          <div className="px-6 lg:px-8 py-8 lg:py-12 bg-gradient-to-br from-white to-blue-50 border-b border-gray-100 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
                Visibility Network — Shared Applicant Pool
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
                    placeholder="Search applicants by skill, company, or name…"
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
                <button
                  onClick={handleSaveSearch}
                  className="px-4 py-3 rounded-full border border-gray-300 hover:bg-gray-50 flex items-center gap-2 transition"
                >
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
              Discoverable Applicants ({filteredApplicants.length})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredApplicants.map((applicant, idx) => (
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
                      {applicant.avatar}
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

            {filteredApplicants.length === 0 && (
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
        </div>
      </div>
    </div>
  );
};

export default TalentNetworkDashboard;