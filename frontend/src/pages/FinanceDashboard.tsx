import React, { useState, useEffect } from 'react';
import { FinanceService } from '../services/api';

const FinanceDashboard = () => {
  const [activeTab, setActiveTab] = useState('invoices');
  const [invoices, setInvoices] = useState<any[]>([]);
  const [expenses, setExpenses] = useState<any[]>([]);
  const [showInvModal, setShowInvModal] = useState(false);
  const [showExpModal, setShowExpModal] = useState(false);
  
  const [newInv, setNewInv] = useState({ invoiceNumber: '', clientName: '', amount: 0, status: 'PENDING' });
  const [newExp, setNewExp] = useState({ description: '', category: '', amount: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const invData = await FinanceService.getInvoices();
      setInvoices(invData);
      const expData = await FinanceService.getExpenses();
      setExpenses(expData);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    await FinanceService.addInvoice(newInv);
    setShowInvModal(false);
    setNewInv({ invoiceNumber: '', clientName: '', amount: 0, status: 'PENDING' });
    fetchData();
  };

  const handleDeleteInv = async (id: number) => {
    if(window.confirm('Delete this invoice?')) {
        await FinanceService.deleteInvoice(id);
        fetchData();
    }
  };

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    await FinanceService.addExpense(newExp);
    setShowExpModal(false);
    setNewExp({ description: '', category: '', amount: 0 });
    fetchData();
  };

  const handleDeleteExp = async (id: number) => {
    if(window.confirm('Delete this expense?')) {
        await FinanceService.deleteExpense(id);
        fetchData();
    }
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '32px', width: '100%', maxWidth: '1200px' }}>
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px' }}>
        <button onClick={() => setActiveTab('invoices')} style={{ background: 'none', border: 'none', color: activeTab === 'invoices' ? 'var(--accent)' : 'var(--text-muted)', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', padding: '8px 16px' }}>Invoices</button>
        <button onClick={() => setActiveTab('expenses')} style={{ background: 'none', border: 'none', color: activeTab === 'expenses' ? 'var(--accent)' : 'var(--text-muted)', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', padding: '8px 16px' }}>Expenses</button>
      </div>

      {activeTab === 'invoices' && (
        <div className="animate-fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h2>Client Invoices</h2>
            <button className="btn-primary" onClick={() => setShowInvModal(true)}>+ Create Invoice</button>
          </div>

          {showInvModal && (
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid var(--glass-border)' }}>
              <h3>New Invoice</h3>
              <form onSubmit={handleAddInvoice} style={{ display: 'flex', gap: '16px', marginTop: '16px', flexWrap: 'wrap' }}>
                <input required placeholder="Invoice #" value={newInv.invoiceNumber} onChange={e => setNewInv({...newInv, invoiceNumber: e.target.value})} className="input-field" style={{flex: 1, minWidth: '150px'}} />
                <input required placeholder="Client Name" value={newInv.clientName} onChange={e => setNewInv({...newInv, clientName: e.target.value})} className="input-field" style={{flex: 1, minWidth: '200px'}} />
                <input required type="number" placeholder="Amount ($)" value={newInv.amount || ''} onChange={e => setNewInv({...newInv, amount: Number(e.target.value)})} className="input-field" style={{width: '120px'}} />
                <button type="submit" className="btn-primary" style={{ background: '#10b981' }}>Save</button>
                <button type="button" onClick={() => setShowInvModal(false)} className="btn-primary" style={{ background: '#ef4444' }}>Close</button>
              </form>
            </div>
          )}

          <table style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Client Name</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {invoices.length === 0 && <tr><td colSpan={5} style={{textAlign:'center', color:'var(--text-muted)', padding:'24px'}}>No invoices found.</td></tr>}
              {invoices.map(inv => (
                <tr key={inv.id} style={{ transition: 'background 0.2s' }}>
                  <td>{inv.invoiceNumber}</td>
                  <td>{inv.clientName}</td>
                  <td style={{ fontWeight: 600 }}>${inv.amount.toLocaleString()}</td>
                  <td>
                    <span style={{ 
                      padding: '4px 8px', borderRadius: '12px', fontSize: '0.8rem',
                      background: inv.status === 'PAID' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                      color: inv.status === 'PAID' ? '#34d399' : '#fbbf24'
                    }}>
                      {inv.status}
                    </span>
                  </td>
                  <td><button onClick={() => handleDeleteInv(inv.id)} style={{background: 'none', border:'none', color: '#ef4444', cursor:'pointer'}}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'expenses' && (
        <div className="animate-fade-in">
           <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h2>Corporate Expenses</h2>
            <button className="btn-primary" onClick={() => setShowExpModal(true)} style={{ background: 'linear-gradient(135deg, #f43f5e, #e11d48)'}}>+ Log Expense</button>
          </div>

          {showExpModal && (
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid var(--glass-border)' }}>
              <h3>Log Expense</h3>
              <form onSubmit={handleAddExpense} style={{ display: 'flex', gap: '16px', marginTop: '16px', flexWrap: 'wrap' }}>
                <input required placeholder="Description" value={newExp.description} onChange={e => setNewExp({...newExp, description: e.target.value})} className="input-field" style={{flex: 1, minWidth: '200px'}} />
                <input required placeholder="Category" value={newExp.category} onChange={e => setNewExp({...newExp, category: e.target.value})} className="input-field" style={{flex: 1, minWidth: '150px'}} />
                <input required type="number" placeholder="Amount ($)" value={newExp.amount || ''} onChange={e => setNewExp({...newExp, amount: Number(e.target.value)})} className="input-field" style={{width: '120px'}} />
                <button type="submit" className="btn-primary" style={{ background: '#10b981' }}>Save</button>
                <button type="button" onClick={() => setShowExpModal(false)} className="btn-primary" style={{ background: '#ef4444' }}>Close</button>
              </form>
            </div>
          )}

          <table style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {expenses.length === 0 && <tr><td colSpan={4} style={{textAlign:'center', color:'var(--text-muted)', padding:'24px'}}>No expenses logged.</td></tr>}
              {expenses.map(exp => (
                <tr key={exp.id}>
                  <td>{exp.description}</td>
                  <td>{exp.category}</td>
                  <td style={{ fontWeight: 600 }}>${exp.amount.toLocaleString()}</td>
                  <td><button onClick={() => handleDeleteExp(exp.id)} style={{background: 'none', border:'none', color: '#ef4444', cursor:'pointer'}}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
export default FinanceDashboard;
