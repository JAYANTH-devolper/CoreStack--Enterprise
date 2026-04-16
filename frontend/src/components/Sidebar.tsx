import React from 'react';

const Sidebar = ({ currentModule, setCurrentModule }: { currentModule: string, setCurrentModule: (module: string) => void }) => {
  const navItemStyle = (isActive: boolean) => ({
    color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
    textDecoration: 'none',
    padding: '12px 16px',
    borderRadius: '8px',
    background: isActive ? 'var(--accent)' : 'transparent',
    transition: '0.3s',
    cursor: 'pointer',
    border: 'none',
    textAlign: 'left' as const,
    fontWeight: isActive ? 600 : 400
  });

  return (
    <div className="glass-panel" style={{ width: '250px', height: '100vh', margin: '0', borderRadius: '0', borderRight: '1px solid var(--glass-border)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '1px', marginBottom: '40px' }}>
        Core Stack Enterprises
      </div>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <button style={navItemStyle(currentModule === 'hrms')} onClick={() => setCurrentModule('hrms')}>HRMS Module</button>
        <button style={navItemStyle(currentModule === 'finance')} onClick={() => setCurrentModule('finance')}>Finance & Accounting</button>
        <button style={navItemStyle(currentModule === 'pm')} onClick={() => setCurrentModule('pm')}>Project Management</button>
        <button style={navItemStyle(currentModule === 'legal')} onClick={() => setCurrentModule('legal')}>Legal Hub</button>
        <button style={navItemStyle(currentModule === 'timesheet')} onClick={() => setCurrentModule('timesheet')}>Timesheets</button>
      </nav>

      <div style={{ marginTop: 'auto', padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Logged in as</p>
        <p style={{ fontWeight: 500 }}>Jane Doe (Admin)</p>
      </div>
    </div>
  );
};

export default Sidebar;
