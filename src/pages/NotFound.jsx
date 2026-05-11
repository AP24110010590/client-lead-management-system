import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Home } from 'lucide-react';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-xl max-w-lg w-full border border-gray-100 dark:border-slate-700"
      >
        <div className="w-24 h-24 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500 dark:text-red-400">
          <AlertTriangle className="w-12 h-12" />
        </div>
        <h1 className="text-6xl font-extrabold text-gray-900 dark:text-white mb-2">404</h1>
        <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-4">Page Not Found</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          The page you are looking for doesn't exist, has been moved, or you don't have permission to access it.
        </p>
        <Link to="/" className="btn btn-primary w-full py-3 text-lg justify-center">
          <Home className="w-5 h-5" /> Return Home
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
