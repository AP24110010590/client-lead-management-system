import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getLeads, updateLead, deleteLead } from '../services/api';
import { LogOut, Users, Edit3, Trash2, Save, X } from 'lucide-react';

const AdminDashboard = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingLead, setEditingLead] = useState(null);
  const [editForm, setEditForm] = useState({ status: '', notes: '' });
  const navigate = useNavigate();

  const fetchLeads = async () => {
    try {
      const data = await getLeads();
      setLeads(data);
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        handleLogout();
      }
      console.error('Failed to fetch leads:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/admin/login');
  };

  const handleEditClick = (lead) => {
    setEditingLead(lead._id);
    setEditForm({ status: lead.status, notes: lead.notes || '' });
  };

  const handleCancelEdit = () => {
    setEditingLead(null);
  };

  const handleSave = async (id) => {
    try {
      await updateLead(id, editForm);
      setEditingLead(null);
      fetchLeads();
    } catch (error) {
      console.error('Failed to update lead:', error);
      alert('Failed to update lead');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await deleteLead(id);
        fetchLeads();
      } catch (error) {
        console.error('Failed to delete lead:', error);
      }
    }
  };

  const getStatusBadge = (status) => {
    const className = `badge badge-${status}`;
    return <span className={className}>{status}</span>;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color)', display: 'flex', flexDirection: 'column' }}>
      {/* Navbar */}
      <nav style={{ background: 'var(--bg-panel)', borderBottom: '1px solid var(--border-color)', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Users size={16} color="white" />
          </div>
          <h2 style={{ fontSize: '1.25rem' }}>Mini<span className="text-gradient">CRM</span> Dashboard</h2>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            Hello, {localStorage.getItem('username')}
          </span>
          <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Leads Overview</h1>
            <p style={{ color: 'var(--text-muted)' }}>Manage and track your incoming prospects.</p>
          </div>
          <div className="glass-panel" style={{ padding: '1rem 2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-main)', lineHeight: '1' }}>{leads.length}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.25rem' }}>Total Leads</div>
          </div>
        </div>

        {/* Table */}
        <div className="glass-panel" style={{ overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Lead Details</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Source & Date</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Status</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Notes</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading leads...</td>
                  </tr>
                ) : leads.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No leads found.</td>
                  </tr>
                ) : (
                  leads.map((lead) => (
                    <tr key={lead._id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.2s' }} className="animate-fade-in">
                      <td style={{ padding: '1rem' }}>
                        <div style={{ fontWeight: '500', marginBottom: '0.25rem' }}>{lead.name}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{lead.email}</div>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <div style={{ marginBottom: '0.25rem' }}>{lead.source}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{formatDate(lead.createdAt)}</div>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        {editingLead === lead._id ? (
                          <select 
                            className="form-control" 
                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem', width: 'auto' }}
                            value={editForm.status}
                            onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="converted">Converted</option>
                          </select>
                        ) : (
                          getStatusBadge(lead.status)
                        )}
                      </td>
                      <td style={{ padding: '1rem', maxWidth: '250px' }}>
                        {editingLead === lead._id ? (
                          <textarea 
                            className="form-control"
                            style={{ minHeight: '60px', padding: '0.5rem', fontSize: '0.875rem' }}
                            value={editForm.notes}
                            onChange={(e) => setEditForm({...editForm, notes: e.target.value})}
                            placeholder="Add notes..."
                          />
                        ) : (
                          <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {lead.notes || <span style={{ fontStyle: 'italic', opacity: 0.5 }}>No notes</span>}
                          </div>
                        )}
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'right' }}>
                        {editingLead === lead._id ? (
                          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                            <button onClick={() => handleSave(lead._id)} style={{ background: 'none', border: 'none', color: 'var(--success)', cursor: 'pointer', padding: '0.25rem' }} title="Save">
                              <Save size={18} />
                            </button>
                            <button onClick={handleCancelEdit} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.25rem' }} title="Cancel">
                              <X size={18} />
                            </button>
                          </div>
                        ) : (
                          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                            <button onClick={() => handleEditClick(lead)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.25rem' }} title="Edit">
                              <Edit3 size={18} />
                            </button>
                            <button onClick={() => handleDelete(lead._id)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '0.25rem' }} title="Delete">
                              <Trash2 size={18} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
