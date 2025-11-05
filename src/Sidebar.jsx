import React, { useState } from 'react';
import { LayoutDashboard, Users, Briefcase, BarChart3, Settings } from 'lucide-react';

const Sidebar = ({ dashboardType, onDashboardSwitch }) => {
  const [activeItem, setActiveItem] = useState('Dashboard');

  // Navigation items for each dashboard type
  const getNavItems = () => {
    if (dashboardType === 'applicant') {
      return [
        { name: 'Dashboard', icon: LayoutDashboard },
        { name: 'Tests', icon: Users },
        { name: 'Feedback', icon: BarChart3 },
        { name: 'Growth', icon: Briefcase },
        { name: 'Settings', icon: Settings },
      ];
    } else {
      return [
        { name: 'Dashboard', icon: LayoutDashboard },
        { name: 'Companies', icon: Briefcase },
        { name: 'Screening', icon: Users },
        { name: 'Analytics', icon: BarChart3 },
        { name: 'Settings', icon: Settings },
      ];
    }
  };

  const navItems = getNavItems();

  // User info based on dashboard type
  const userInfo = dashboardType === 'applicant' 
    ? { name: 'Maria Santos', role: 'maria.santos@email.com' }
    : { name: 'TechCorp Inc.', role: 'Hiring Manager' };

  // Logo abbreviation
  const logoText = dashboardType === 'applicant' ? 'AD' : 'CS';

  // Logo colors - using same gradient for consistency
  const logoGradient = 'from-purple-600 to-blue-600';

  const handleNavClick = (itemName) => {
    setActiveItem(itemName);
  };

  return (
    <div className="fixed left-0 top-0 w-64 h-screen bg-white border-r border-gray-200 p-6 flex flex-col z-50 shadow-sm">
      {/* Logo and Title */}
      <div className="flex items-center gap-3 mb-8">
        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${logoGradient} flex items-center justify-center text-white font-bold text-sm`}>
          {logoText}
        </div>
        <div className="font-semibold text-gray-900">
          {dashboardType === 'applicant' ? 'Applicant Hub' : 'Company Hub'}
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 flex-1">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = item.name === activeItem;

          return (
            <div
              key={item.name}
              onClick={() => handleNavClick(item.name)}
              className={`px-4 py-3 rounded-lg cursor-pointer transition flex items-center gap-3 ${
                isActive
                  ? 'bg-blue-50 text-blue-600 font-semibold shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <IconComponent size={16} className="flex-shrink-0" />
              <span>{item.name}</span>
            </div>
          );
        })}
      </nav>

      {/* Divider */}
      <div className="border-t border-gray-200 pt-4">
        {/* User/Company Info Card */}
        <div className="px-4 py-3 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100">
          <p className="font-semibold text-gray-900 text-sm">{userInfo.name}</p>
          <p className="text-gray-600 text-xs mt-1">{userInfo.role}</p>
        </div>

        {/* Dashboard Switcher Button */}
        <button
          onClick={onDashboardSwitch}
          className="w-full mt-4 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 text-sm font-medium hover:from-purple-200 hover:to-blue-200 transition flex items-center justify-center gap-2"
        >
          <span>Switch View</span>
          <span className="text-xs">↔</span>
        </button>

        {/* Version/Mode Indicator */}
        <div className="mt-3 text-center text-xs text-gray-500">
          <span className="inline-block px-2 py-1 bg-gray-100 rounded text-gray-700">
            {dashboardType === 'applicant' ? 'Applicant' : 'Company'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;