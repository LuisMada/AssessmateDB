import { useState } from 'react';
import ApplicantDashboard from './ApplicantDashboard';
import CompanyScreeningDashboard from './CompanyScreeningDashboard';

function App() {
  const [dashboardType, setDashboardType] = useState('applicant'); // 'applicant' or 'company'

  return (
    <>
      {dashboardType === 'applicant' ? (
        <ApplicantDashboard />
      ) : (
        <CompanyScreeningDashboard />
      )}
      
      {/* Dashboard switcher button for testing */}
      <button
        onClick={() => setDashboardType(dashboardType === 'applicant' ? 'company' : 'applicant')}
        className="fixed bottom-4 right-4 z-50 px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition shadow-lg"
      >
        Switch to {dashboardType === 'applicant' ? 'Company' : 'Applicant'} Dashboard
      </button>
    </>
  );
}

export default App;