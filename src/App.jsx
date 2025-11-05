import { useState } from 'react';
import ApplicantDashboard from './ApplicantDashboard';
import CompanyScreeningDashboard from './CompanyScreeningDashboard';

function App() {
  const [dashboardType, setDashboardType] = useState('applicant'); // 'applicant' or 'company'

  const handleDashboardSwitch = () => {
    setDashboardType(dashboardType === 'applicant' ? 'company' : 'applicant');
  };

  return (
    <>
      {dashboardType === 'applicant' ? (
        <ApplicantDashboard onDashboardSwitch={handleDashboardSwitch} />
      ) : (
        <CompanyScreeningDashboard onDashboardSwitch={handleDashboardSwitch} />
      )}
    </>
  );
}

export default App;