import React, { useState, useEffect } from 'react';
import { LegalService } from '../services/api';

const LegalDashboard = () => {
  const [activeTab, setActiveTab] = useState('contracts');
  const [contracts, setContracts] = useState<any[]>([]);
  const [docs, setDocs] = useState<any[]>([]);
  const [showConModal, setShowConModal] = useState(false);
  const [showDocModal, setShowDocModal] = useState(false);

  const [newCon, setNewCon] = useState({ title: '', clientName: '', validUntil: '', status: 'ACTIVE' });
  const [newDoc, setNewDoc] = useState({ name: '', type: 'TAX' });

  useEffect(() => { fetchData() }, []);

  const fetchData = async () => {
    try {
      setContracts(await LegalService.getContracts());
      setDocs(await LegalService.getDocs());
    } catch(err) { console.error(err); }
  };

  const handleAddCon = async (e: React.FormEvent) => {
    e.preventDefault();
    await LegalService.addContract(newCon);
    setShowConModal(false);
    setNewCon({ title: '', clientName: '', validUntil: '', status: 'ACTIVE' });
    fetchData();
  }

  const handleAddDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    await LegalService.addDoc(newDoc);
    setShowDocModal(false);
    setNewDoc({ name: '', type: 'TAX' });
    fetchData();
  }

  const handleDeleteCon = async (id: number) => {
    if(window.confirm('Delete contract?')) { await LegalService.deleteContract(id); fetchData(); }
  }

  const handleDeleteDoc = async (id: number) => {
    if(window.confirm('Delete document?')) { await LegalService.deleteDoc(id); fetchData(); }
  }

  const handleApprove = async (id: number) => {
    await LegalService.approveDoc(id);
    fetchData();
  }

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '32px', width: '100%', maxWidth: '1200px' }}>
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px' }}>
        <button onClick={() => setActiveTab('contracts')} style={{ background: 'none', border: 'none', color: activeTab === 'contracts' ? 'var(--accent)' : 'var(--text-muted)', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', padding: '8px 16px' }}>Contracts</button>
        <button onClick={() => setActiveTab('compliance')} style={{ background: 'none', border: 'none', color: activeTab === 'compliance' ? 'var(--accent)' : 'var(--text-muted)', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', padding: '8px 16px' }}>Compliance Docs</button>
      </div>

      {activeTab === 'contracts' && (
        <div className="animate-fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h2>Client Contracts</h2>
            <button className="btn-primary" onClick={() => setShowConModal(true)} style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>+ Draft Contract</button>
          </div>

          {showConModal && (
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid var(--glass-border)' }}>
              <h3>Draft Contract</h3>
              <form onSubmit={handleAddCon} style={{ display: 'flex', gap: '16px', marginTop: '16px', flexWrap: 'wrap' }}>
                <input required placeholder="Contract Title" value={newCon.title} onChange={e => setNewCon({...newCon, title: e.target.value})} className="input-field" style={{flex: 1}} />
                <input required placeholder="Client Name" value={newCon.clientName} onChange={e => setNewCon({...newCon, clientName: e.target.value})} className="input-field" style={{flex: 1}} />
                <input required type="date" value={newCon.validUntil} onChange={e => setNewCon({...newCon, validUntil: e.target.value})} className="input-field" style={{width: '200px'}} />
                <button type="submit" className="btn-primary" style={{ background: '#10b981' }}>Save</button>
                <button type="button" onClick={() => setShowConModal(false)} className="btn-primary" style={{ background: '#ef4444' }}>Close</button>
              </form>
            </div>
          )}

          <table style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Client</th>
                <th>Expiration</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {contracts.length === 0 && <tr><td colSpan={5} style={{textAlign:'center', color:'var(--text-muted)', padding:'24px'}}>No contracts drafted.</td></tr>}
              {contracts.map(c => (
                <tr key={c.id} style={{ transition: 'background 0.2s' }}>
                  <td style={{ fontWeight: 500 }}>{c.title}</td>
                  <td>{c.clientName}</td>
                  <td>{c.validUntil}</td>
                  <td>
                     <span style={{ 
                        padding: '4px 8px', borderRadius: '12px', fontSize: '0.8rem',
                        background: c.status === 'ACTIVE' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                        color: c.status === 'ACTIVE' ? '#34d399' : '#fbbf24'
                      }}>
                        {c.status}
                      </span>
                  </td>
                  <td><button onClick={() => handleDeleteCon(c.id)} style={{background: 'none', border:'none', color: '#ef4444', cursor:'pointer'}}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'compliance' && (
        <div className="animate-fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h2>Regulatory Compliance</h2>
            <button className="btn-primary" onClick={() => setShowDocModal(true)} style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}>+ Upload Document</button>
          </div>

          {showDocModal && (
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid var(--glass-border)' }}>
              <h3>Upload Doc</h3>
              <form onSubmit={handleAddDoc} style={{ display: 'flex', gap: '16px', marginTop: '16px', flexWrap: 'wrap' }}>
                <input required placeholder="Document Name/File" value={newDoc.name} onChange={e => setNewDoc({...newDoc, name: e.target.value})} className="input-field" style={{flex: 1}} />
                <select value={newDoc.type} onChange={e => setNewDoc({...newDoc, type: e.target.value})} className="input-field" style={{flex: 1}}>
                   <option value="TAX">Tax Form</option>
                   <option value="CERTIFICATION">Certification</option>
                   <option value="NDA">NDA</option>
                </select>
                <button type="submit" className="btn-primary" style={{ background: '#10b981' }}>Upload</button>
                <button type="button" onClick={() => setShowDocModal(false)} className="btn-primary" style={{ background: '#ef4444' }}>Cancel</button>
              </form>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
             {docs.length === 0 && <p style={{color:'var(--text-muted)'}}>No compliance documents uploaded.</p>}
             {docs.map(d => (
                 <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{d.name}</h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Type: {d.type}</span>
                    </div>
                    <div style={{display:'flex', gap:'12px', alignItems:'center'}}>
                      {d.isApproved ? (
                          <span style={{ color: '#34d399', fontWeight: 600 }}>✔ Verified</span>
                      ) : (
                          <button onClick={() => handleApprove(d.id)} style={{ background: 'var(--accent)', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' }}>Approve</button>
                      )}
                      <button onClick={() => handleDeleteDoc(d.id)} style={{ background: 'none', color: '#ef4444', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>🗑️</button>
                    </div>
                 </div>
             ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default LegalDashboard;
