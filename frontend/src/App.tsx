import React, { useState } from 'react';
import './index.css';
import HRMSDashboard from './pages/HRMSDashboard';
import FinanceDashboard from './pages/FinanceDashboard';
import PMDashboard from './pages/ProjectManagementDashboard';
import TimesheetDashboard from './pages/TimesheetDashboard';
import LegalDashboard from './pages/LegalDashboard';
import Sidebar from './components/Sidebar';
import LoginPage from './components/LoginPage';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [currentModule, setCurrentModule] = useState('hrms');

  if (!authenticated) {
    return <LoginPage onLoginSuccess={() => setAuthenticated(true)} />;
  }

  return (
    <div className={`app-layout bg-${currentModule}`} style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar currentModule={currentModule} setCurrentModule={setCurrentModule} />
      <main style={{ flex: 1, padding: '32px', overflowY: 'auto', position: 'relative', zIndex: 1 }}>
        <header style={{ marginBottom: '32px' }} className="animate-fade-in">
          <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>Welcome to WorkSphere</h1>
          <p style={{ color: 'var(--text-muted)' }}>Shared Enterprise Services Platform</p>
        </header>
        {currentModule === 'hrms' && <HRMSDashboard />}
        {currentModule === 'finance' && <FinanceDashboard />}
        {currentModule === 'pm' && <PMDashboard />}
        {currentModule === 'timesheet' && <TimesheetDashboard />}
        {currentModule === 'legal' && <LegalDashboard />}
      </main>
    </div>
  );
}

export default App;
