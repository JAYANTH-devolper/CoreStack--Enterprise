import React, { useState, useEffect } from 'react';
import { TaskService } from '../services/api';

const PMDashboard = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', assigneeName: '', estimateHours: 0, status: 'TODO', projectId: 1 });

  const columns = [
    { title: 'To Do', status: 'TODO', color: '#64748b' },
    { title: 'In Progress', status: 'IN_PROGRESS', color: '#3b82f6' },
    { title: 'Review', status: 'REVIEW', color: '#f59e0b' },
    { title: 'Done', status: 'DONE', color: '#10b981' }
  ];

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const data = await TaskService.getTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await TaskService.addTask(newTask);
      setShowModal(false);
      setNewTask({ title: '', assigneeName: '', estimateHours: 0, status: 'TODO', projectId: 1 });
      fetchTasks();
    } catch (err) {
      console.error("Failed to add task", err);
    }
  };

  const handleDelete = async (id: number) => {
    if(window.confirm('Are you sure you want to remove this task?')) {
        try {
            await TaskService.deleteTask(id);
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    }
  };

  const updateStatus = async (id: number, currentStatus: string) => {
    const statuses = ['TODO', 'IN_PROGRESS', 'REVIEW', 'DONE'];
    const currentIndex = statuses.indexOf(currentStatus);
    if (currentIndex < statuses.length - 1) {
       await TaskService.updateTaskStatus(id, statuses[currentIndex + 1]);
       fetchTasks();
    }
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '32px', width: '100%', maxWidth: '1400px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px' }}>
         <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Apollo Project - Sprints</h2>
            <p style={{ color: 'var(--text-muted)' }}>Velocity: 24 SP | Completion: 65%</p>
         </div>
         <button className="btn-primary" onClick={() => setShowModal(true)} style={{ background: 'linear-gradient(135deg, #8b5cf6, #6366f1)', alignSelf: 'flex-start' }}>+ Add Task</button>
      </div>

      {showModal && (
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid var(--glass-border)' }}>
          <h3>New Sprint Task</h3>
          <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '16px', marginTop: '16px', flexWrap: 'wrap' }}>
            <input required placeholder="Task Title" value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} className="input-field" style={{flex: 1, minWidth: '200px'}} />
            <input required placeholder="Assignee Name" value={newTask.assigneeName} onChange={e => setNewTask({...newTask, assigneeName: e.target.value})} className="input-field" style={{flex: 1, minWidth: '200px'}} />
            <input required type="number" placeholder="Estimate Hours" value={newTask.estimateHours || ''} onChange={e => setNewTask({...newTask, estimateHours: parseInt(e.target.value)})} className="input-field" style={{flex: 1, minWidth: '100px'}} />
            <button type="submit" className="btn-primary" style={{ background: '#10b981' }}>Save</button>
            <button type="button" onClick={() => setShowModal(false)} className="btn-primary" style={{ background: '#ef4444' }}>Cancel</button>
          </form>
        </div>
      )}

      <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', minHeight: '500px' }}>
        {columns.map(col => (
          <div key={col.status} style={{ flex: 1, minWidth: '280px', background: 'rgba(15, 23, 42, 0.4)', borderRadius: '12px', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: col.color }}></div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{col.title}</h3>
              <span style={{ marginLeft: 'auto', background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem' }}>
                {tasks.filter(t => t.status === col.status).length}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {tasks.filter(t => t.status === col.status).length === 0 && <p style={{color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center'}}>No tasks</p>}
              {tasks.filter(t => t.status === col.status).map(task => (
                <div key={task.id} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '16px', position: 'relative' }} className="animate-fade-in">
                  <div style={{ position: 'absolute', top: '8px', right: '8px', display: 'flex', gap: '8px' }}>
                     {task.status !== 'DONE' && <button onClick={() => updateStatus(task.id, task.status)} style={{ background: 'none', border: 'none', color: '#60a5fa', cursor: 'pointer', fontSize: '1.2rem'}} title="Advance Forward">👉</button>}
                     <button onClick={() => handleDelete(task.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '1.2rem'}} title="Delete Task">🗑️</button>
                  </div>
                  <p style={{ fontWeight: 500, marginBottom: '12px', paddingRight: '50px' }}>{task.title}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{task.assigneeName || 'Unassigned'} • {task.estimateHours}h</span>
                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: `linear-gradient(135deg, ${col.color}, #000)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold', color: '#fff' }}>
                      {(task.assigneeName && task.assigneeName.length > 0) ? task.assigneeName.charAt(0).toUpperCase() : '?'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PMDashboard;
