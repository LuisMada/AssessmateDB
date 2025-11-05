import { useState } from 'react';
import ApplicantDashboard from './ApplicantDashboard';
import CompanyScreeningDashboard from './CompanyScreeningDashboard';
import TalentNetworkDashboard from './TalentNetworkDashboard';

function App() {
  const [dashboardType, setDashboardType] = useState('applicant'); // 'applicant', 'company', or 'talent-network'

  const handleDashboardSwitch = () => {
    setDashboardType(dashboardType === 'applicant' ? 'company' : 'applicant');
  };

  const handleViewChange = (view) => {
    setDashboardType(view);
  };

  return (
    <>
      {dashboardType === 'applicant' ? (
        <ApplicantDashboard onDashboardSwitch={handleDashboardSwitch} />
      ) : dashboardType === 'talent-network' ? (
        <TalentNetworkDashboard onDashboardSwitch={handleDashboardSwitch} onViewChange={handleViewChange} />
      ) : (
        <CompanyScreeningDashboard onDashboardSwitch={handleDashboardSwitch} onViewChange={handleViewChange} />
      )}
    </>
  );
}

export default App;