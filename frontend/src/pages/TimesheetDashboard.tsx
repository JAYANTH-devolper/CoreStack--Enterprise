import React, { useState, useEffect } from 'react';
import { TimesheetService } from '../services/api';

const TimesheetDashboard = () => {
  const [timesheets, setTimesheets] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newTs, setNewTs] = useState({ weekStartDate: '', totalHours: 0, status: 'APPROVED' });

  useEffect(() => { fetchData() }, []);

  const fetchData = async () => {
    try {
      const data = await TimesheetService.getTimesheets();
      setTimesheets(data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await TimesheetService.addTimesheet(newTs);
    setShowModal(false);
    setNewTs({ weekStartDate: '', totalHours: 0, status: 'APPROVED' });
    fetchData();
  };

  const handleDelete = async (id: number) => {
    if(window.confirm('Delete timesheet?')) {
      await TimesheetService.deleteTimesheet(id);
      fetchData();
    }
  };

  // Calculate percentage based on a standard 40 hour week goal overall.
  const totalLoggedHours = timesheets.reduce((acc, curr) => acc + curr.totalHours, 0);
  const targetMonthlyHours = 160;
  const utilization = Math.min(100, Math.round((totalLoggedHours / targetMonthlyHours) * 100)) || 0;

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '32px', width: '100%', maxWidth: '1200px' }}>
       <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px' }}>
         <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Weekly Timesheets</h2>
            <p style={{ color: 'var(--text-muted)' }}>Track your hours and project utilization</p>
         </div>
         <button className="btn-primary" onClick={() => setShowModal(true)} style={{ background: 'linear-gradient(135deg, #0ea5e9, #0284c7)' }}>+ Log Time</button>
      </div>

      {showModal && (
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid var(--glass-border)' }}>
          <h3>Log Weekly Hours</h3>
          <form onSubmit={handleAdd} style={{ display: 'flex', gap: '16px', marginTop: '16px', flexWrap: 'wrap' }}>
            <input required type="date" value={newTs.weekStartDate} onChange={e => setNewTs({...newTs, weekStartDate: e.target.value})} className="input-field" style={{flex: 1, minWidth: '150px'}} />
            <input required type="number" placeholder="Total Hours" value={newTs.totalHours || ''} onChange={e => setNewTs({...newTs, totalHours: Number(e.target.value)})} className="input-field" style={{width: '120px'}} />
            <button type="submit" className="btn-primary" style={{ background: '#10b981' }}>Save Log</button>
            <button type="button" onClick={() => setShowModal(false)} className="btn-primary" style={{ background: '#ef4444' }}>Cancel</button>
          </form>
        </div>
      )}
      
      <div style={{ display: 'flex', gap: '24px' }}>
        <div style={{ flex: 2 }}>
            <table style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Week Start Date</th>
                  <th>Total Hours</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {timesheets.length === 0 && <tr><td colSpan={4} style={{textAlign:'center', color:'var(--text-muted)', padding:'24px'}}>No timesheets logged.</td></tr>}
                {timesheets.map(ts => (
                  <tr key={ts.id} style={{ transition: 'background 0.2s' }}>
                    <td style={{ fontWeight: 500 }}>{ts.weekStartDate}</td>
                    <td>{ts.totalHours}h</td>
                    <td>
                      <span style={{ 
                        padding: '4px 8px', borderRadius: '12px', fontSize: '0.8rem',
                        background: ts.status === 'APPROVED' ? 'rgba(16, 185, 129, 0.2)' : ts.status === 'SUBMITTED' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(241, 245, 249, 0.2)',
                        color: ts.status === 'APPROVED' ? '#34d399' : ts.status === 'SUBMITTED' ? '#60a5fa' : '#94a3b8'
                      }}>
                        {ts.status}
                      </span>
                    </td>
                    <td>
                      <button onClick={() => handleDelete(ts.id)} style={{ background: 'rgba(255,100,100,0.1)', border: 'none', color: '#ef4444', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        </div>
        
        <div style={{ flex: 1, background: 'rgba(0,0,0,0.2)', padding: '24px', borderRadius: '12px', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '16px' }}>Utilization (This Month)</h3>
          <div style={{ position: 'relative', width: '100%', height: '120px', borderRadius: '8px', background: 'rgba(15, 23, 42, 0.5)', overflow: 'hidden' }}>
             <div style={{ position: 'absolute', bottom: 0, left: 0, width: `${utilization}%`, height: '100%', background: 'linear-gradient(to top, rgba(14, 165, 233, 0.4), transparent)', borderTop: '2px solid #0ea5e9', transition: 'width 1s ease'}}></div>
             <p style={{ position: 'absolute', top: '16px', left: '16px', fontSize: '1.2rem', fontWeight: 600 }}>{utilization}%</p>
             <p style={{ position: 'absolute', top: '40px', left: '16px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Billable Goal: 160h</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TimesheetDashboard;
