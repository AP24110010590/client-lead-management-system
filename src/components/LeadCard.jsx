import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { Mail, Phone, Building2, Calendar, Edit, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const LeadCard = ({ lead, onDelete }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden transition-all duration-200"
    >
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate">{lead.name}</h3>
            <p className="text-xs text-indigo-500 dark:text-indigo-400 font-mono mt-0.5">{lead.trackingId}</p>
          </div>
          <StatusBadge status={lead.status} />
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <Mail className="w-4 h-4 mr-2 text-gray-400" />
            <span className="truncate">{lead.email}</span>
          </div>
          {lead.phone && (
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <Phone className="w-4 h-4 mr-2 text-gray-400" />
              <span>{lead.phone}</span>
            </div>
          )}
          {lead.company && (
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <Building2 className="w-4 h-4 mr-2 text-gray-400" />
              <span className="truncate">{lead.company}</span>
            </div>
          )}
          {lead.followUpDate && (
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <Calendar className="w-4 h-4 mr-2 text-gray-400" />
              <span>Follow up: {new Date(lead.followUpDate).toLocaleDateString()}</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="px-5 py-3 bg-gray-50 dark:bg-slate-900/50 border-t border-gray-100 dark:border-slate-700 flex justify-between items-center">
        <span className="text-xs text-gray-500 dark:text-gray-500">
          Source: {lead.source}
        </span>
        <div className="flex gap-2">
          <Link to={`/admin/leads/${lead._id}/edit`} className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors">
            <Edit className="w-4 h-4" />
          </Link>
          <button onClick={() => onDelete(lead._id)} className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default LeadCard;
