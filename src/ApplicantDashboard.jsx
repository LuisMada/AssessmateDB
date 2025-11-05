import React, { useState, useEffect } from 'react';
import { ChevronRight, Award, TrendingUp, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ApplicantDashboard = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [animateCharts, setAnimateCharts] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimateCharts(true), 300);
  }, []);

  // Skill Progress Data
  const skillsData = [
    { name: 'Communication', score: 85, color: 'from-purple-500 to-blue-500' },
    { name: 'Typing Speed', score: 65, color: 'from-blue-500 to-cyan-500' },
    { name: 'Problem Solving', score: 92, color: 'from-emerald-500 to-green-500' },
  ];

  // Feedback Chart Data
  const feedbackData = [
    { week: 'Week 1', score: 72 },
    { week: 'Week 2', score: 75 },
    { week: 'Week 3', score: 78 },
    { week: 'Week 4', score: 82 },
    { week: 'Week 5', score: 85 },
    { week: 'Week 6', score: 88 },
  ];

  // Reusable Tests
  const tests = [
    { title: 'Customer Service Basics', score: 87, reusable: true },
    { title: 'Technical Writing', score: 92, reusable: true },
    { title: 'Problem Solving Pro', score: 78, reusable: true },
  ];

  const ProgressRing = ({ percentage, label, size = 120 }) => {
    const radius = size / 2 - 8;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
      <div className="flex flex-col items-center gap-3">
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(200, 200, 200, 0.2)"
            strokeWidth="6"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="url(#progressGradient)"
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 1.5s ease-out',
            }}
          />
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
        <div className="text-center">
          <p className="text-3xl font-bold text-gray-900">{percentage}%</p>
          <p className="text-sm text-gray-500">{label}</p>
        </div>
      </div>
    );
  };

  const SkillBar = ({ skill }) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-700">{skill.name}</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-gray-900">{skill.score}%</span>
          <Zap size={14} className="text-amber-400" />
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
          style={{
            width: animateCharts ? `${skill.score}%` : '0%',
          }}
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-screen bg-white border-r border-gray-200 p-6 flex flex-col z-50">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
            AD
          </div>
          <div className="font-semibold text-gray-900">Applicant Hub</div>
        </div>
        <nav className="space-y-2 flex-1">
          {['Dashboard', 'Tests', 'Feedback', 'Growth', 'Settings'].map((item) => (
            <div
              key={item}
              className={`px-4 py-3 rounded-lg cursor-pointer transition ${
                item === 'Dashboard'
                  ? 'bg-blue-50 text-blue-600 font-semibold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {item}
            </div>
          ))}
        </nav>
        <div className="border-t border-gray-200 pt-4">
          <div className="px-4 py-3 rounded-lg bg-gray-50 text-gray-700 text-sm">
            <p className="font-semibold">Maria Santos</p>
            <p className="text-gray-500 text-xs">maria.santos@email.com</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 min-h-screen flex-1">
        {/* Scrollable Content Area */}
        <div className="h-screen overflow-y-auto scroll-smooth">
          {/* Header Section */}
          <div className="px-6 lg:px-8 py-8 lg:py-12 bg-gradient-to-br from-white to-blue-50 border-b border-gray-100">
            <div className="max-w-5xl mx-auto">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">Welcome back, Maria!</h1>
              <p className="text-lg text-gray-600 mb-12">Here's your learning journey so far.</p>

              <div className="flex justify-center">
                <ProgressRing percentage={72} label="Overall Growth" size={160} />
              </div>
            </div>
          </div>

          {/* Reusable Tests Section */}
          <div className="px-6 lg:px-8 py-12 max-w-5xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Reusable Tests</h2>
              <p className="text-gray-600">Reuse your verified results anytime.</p>
            </div>

            <div className="flex overflow-x-auto gap-4 pb-4 scroll-smooth">
              {tests.map((test, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 w-80 bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">{test.title}</h3>
                      {test.reusable && (
                        <span className="inline-block px-2 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded">
                          Reusable
                        </span>
                      )}
                    </div>
                    <div className="bg-blue-50 rounded-lg px-3 py-2">
                      <p className="text-lg font-bold text-blue-600">{test.score}%</p>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition">
                      Retake
                    </button>
                    <button className="flex-1 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium hover:bg-blue-200 transition">
                      Share
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Real Feedback Section */}
          <div className="px-6 lg:px-8 py-12 max-w-5xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Real Feedback</h2>
              <p className="text-gray-600">Skill Progress Over Time</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
              <div className="mb-6 flex items-start justify-between">
                <div />
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 max-w-xs">
                  <p className="text-sm font-semibold text-emerald-900">Great improvement in tone variation!</p>
                  <p className="text-xs text-emerald-700 mt-1">AI Analysis</p>
                </div>
              </div>

              <div style={{ opacity: animateCharts ? 1 : 0.3, transition: 'opacity 0.8s' }}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={feedbackData}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="week" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#8b5cf6"
                      strokeWidth={3}
                      dot={{ fill: '#8b5cf6', r: 5 }}
                      activeDot={{ r: 7 }}
                      isAnimationActive={animateCharts}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-6 flex items-center gap-2">
                <input type="checkbox" id="pastFeedback" className="w-4 h-4 rounded" />
                <label htmlFor="pastFeedback" className="text-sm text-gray-700">
                  See past test feedback
                </label>
              </div>
            </div>
          </div>

          {/* Skill Growth Tracker Section */}
          <div className="px-6 lg:px-8 py-12 max-w-5xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Skill Growth Tracker</h2>
              <p className="text-gray-600">Track your progress across key competencies</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm space-y-8">
              {skillsData.map((skill, idx) => (
                <div key={idx}>
                  <SkillBar skill={skill} />
                  <div className="mt-2 flex items-center gap-1 text-xs text-gray-500 ml-auto w-fit">
                    <Award size={12} />
                    Try simulation test next!
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer CTA Section */}
          <div className="px-6 lg:px-8 py-12 max-w-5xl mx-auto mb-8">
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl p-12 text-white text-center">
              <h3 className="text-3xl font-bold mb-3">Ready to explore opportunities?</h3>
              <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
                Your verified test results can be shared with top companies looking for talent like you.
              </p>
              <button className="inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition">
                View Opportunities
                <ChevronRight size={20} />
              </button>
              <p className="text-purple-200 text-sm mt-6">Your results can be shared with verified companies.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicantDashboard;