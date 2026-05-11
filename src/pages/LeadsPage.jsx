import React, { useState, useEffect } from 'react';
import { getLeads, deleteLead } from '../services/api';
import { Link } from 'react-router-dom';
import LeadCard from '../components/LeadCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { PlusCircle, Search, Filter, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import { useSocket } from '../hooks/useSocket';

const LeadsPage = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const socket = useSocket();

  const fetchLeads = async () => {
    try {
      const data = await getLeads({ search: searchTerm, status: statusFilter });
      setLeads(data);
    } catch (error) {
      console.error('Error fetching leads:', error);
      toast.error('Failed to load leads');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [searchTerm, statusFilter]);

  useEffect(() => {
    if (socket) {
      socket.on('lead_created', () => fetchLeads());
      socket.on('lead_updated', () => fetchLeads());
      socket.on('lead_deleted', () => fetchLeads());
      
      return () => {
        socket.off('lead_created');
        socket.off('lead_updated');
        socket.off('lead_deleted');
      };
    }
  }, [socket, searchTerm, statusFilter]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await deleteLead(id);
        toast.success('Lead deleted successfully');
        // Will be updated via socket, but fallback update:
        setLeads(leads.filter(lead => lead._id !== id));
      } catch (error) {
        toast.error('Failed to delete lead. Check permissions.');
      }
    }
  };

  const handleExportExcel = () => {
    const token = localStorage.getItem('token');
    window.open(`http://localhost:5000/api/leads/export/excel?token=${token}`, '_blank');
  };

  const handleExportPDF = () => {
    const token = localStorage.getItem('token');
    window.open(`http://localhost:5000/api/leads/export/pdf?token=${token}`, '_blank');
  };

  if (loading && leads.length === 0) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Leads Management</h1>
          <p className="text-gray-500 dark:text-gray-400">View and manage all customer inquiries.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleExportExcel} className="btn btn-outline text-sm py-2 border-gray-300 dark:border-slate-700">
            <Download className="w-4 h-4" /> Excel
          </button>
          <button onClick={handleExportPDF} className="btn btn-outline text-sm py-2 border-gray-300 dark:border-slate-700">
            <Download className="w-4 h-4" /> PDF
          </button>
          <Link to="/admin/leads/new" className="btn btn-primary text-sm py-2">
            <PlusCircle className="w-4 h-4" /> Add Lead
          </Link>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by name, email, company, or TRK ID..."
            className="form-control pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="text-gray-400 w-5 h-5" />
          <select
            className="form-control w-40"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="converted">Converted</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {leads.length > 0 ? (
          leads.map((lead) => (
            <LeadCard key={lead._id} lead={lead} onDelete={handleDelete} />
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-gray-500 dark:text-gray-400">
            <div className="w-16 h-16 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">No leads found</h3>
            <p>Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadsPage;
