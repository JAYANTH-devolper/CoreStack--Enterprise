import React, { useState, useEffect } from 'react';
import { EmployeeService } from '../services/api';

const HRMSDashboard = () => {
  const [activeTab, setActiveTab] = useState('employees');
  const [employees, setEmployees] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newEmp, setNewEmp] = useState({ name: '', email: '', department: '', designation: '' });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const data = await EmployeeService.getEmployees();
      setEmployees(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await EmployeeService.addEmployee(newEmp);
      setShowModal(false);
      setNewEmp({ name: '', email: '', department: '', designation: '' });
      fetchEmployees();
    } catch (err) {
      console.error("Failed to add component", err);
    }
  };

  const handleDelete = async (id: number) => {
    if(window.confirm('Are you sure you want to remove this employee?')) {
        try {
            await EmployeeService.deleteEmployee(id);
            fetchEmployees();
        } catch (err) {
            console.error(err);
        }
    }
  }

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '32px', width: '100%', maxWidth: '1200px' }}>
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px' }}>
        <button 
          onClick={() => setActiveTab('employees')}
          style={{ 
            background: 'none', border: 'none', color: activeTab === 'employees' ? 'var(--accent)' : 'var(--text-muted)', 
            fontSize: '1rem', fontWeight: 600, cursor: 'pointer', padding: '8px 16px' 
          }}>
          Directory
        </button>
        <button 
          onClick={() => setActiveTab('leaves')}
          style={{ 
            background: 'none', border: 'none', color: activeTab === 'leaves' ? 'var(--accent)' : 'var(--text-muted)', 
            fontSize: '1rem', fontWeight: 600, cursor: 'pointer', padding: '8px 16px' 
          }}>
          Leave Requests
        </button>
      </div>

      {activeTab === 'employees' && (
        <div className="animate-fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h2>Employee Directory</h2>
            <button className="btn-primary" onClick={() => setShowModal(true)}>+ Add Employee</button>
          </div>

          {showModal && (
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid var(--glass-border)' }}>
              <h3>New Employee</h3>
              <form onSubmit={handleAddEmployee} style={{ display: 'flex', gap: '16px', marginTop: '16px', flexWrap: 'wrap' }}>
                <input required placeholder="Name" value={newEmp.name} onChange={e => setNewEmp({...newEmp, name: e.target.value})} className="input-field" style={{flex: 1, minWidth: '200px'}} />
                <input required type="email" placeholder="Email" value={newEmp.email} onChange={e => setNewEmp({...newEmp, email: e.target.value})} className="input-field" style={{flex: 1, minWidth: '200px'}} />
                <input required placeholder="Department" value={newEmp.department} onChange={e => setNewEmp({...newEmp, department: e.target.value})} className="input-field" style={{flex: 1, minWidth: '200px'}} />
                <input required placeholder="Designation" value={newEmp.designation} onChange={e => setNewEmp({...newEmp, designation: e.target.value})} className="input-field" style={{flex: 1, minWidth: '200px'}} />
                <button type="submit" className="btn-primary" style={{ background: '#10b981' }}>Save</button>
                <button type="button" onClick={() => setShowModal(false)} className="btn-primary" style={{ background: '#ef4444' }}>Cancel</button>
              </form>
            </div>
          )}

          <table style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Designation</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 && <tr><td colSpan={6} style={{textAlign:'center', padding: '32px', color: 'var(--text-muted)'}}>No employees exist in the database yet.</td></tr>}
              {employees.map(emp => (
                <tr key={emp.id} style={{ transition: 'background 0.2s' }}>
                  <td>#{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{emp.designation}</td>
                  <td><span style={{ padding: '4px 8px', borderRadius: '4px', background: 'rgba(255,255,255,0.05)'}}>{emp.department}</span></td>
                  <td>
                    <button onClick={() => handleDelete(emp.id)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' }}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'leaves' && (
        <div className="animate-fade-in" style={{ display: 'flex', gap: '24px' }}>
          <div style={{ flex: 1 }}>
            <h2>Request Time Off</h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }}>
              <input type="text" placeholder="Leave Type (e.g. Vacation, Sick)" className="input-field" />
              <div style={{ display: 'flex', gap: '16px' }}>
                <input type="date" className="input-field" style={{ flex: 1 }} />
                <input type="date" className="input-field" style={{ flex: 1 }} />
              </div>
              <textarea placeholder="Reason" className="input-field" rows={3}></textarea>
              <button type="button" className="btn-primary" onClick={() => alert('Leave Request Submitter Linked!')} style={{ alignSelf: 'flex-start' }}>Submit Request</button>
            </form>
          </div>
          <div style={{ flex: 1, background: 'rgba(0,0,0,0.2)', padding: '24px', borderRadius: '12px' }}>
            <h3>My Balance</h3>
            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Sick Leave</span>
                <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>8 Days</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                <div style={{ width: '40%', height: '100%', background: 'linear-gradient(90deg, var(--success), #34d399)', borderRadius: '4px' }}></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HRMSDashboard;
