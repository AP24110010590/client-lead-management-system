import React, { useState } from 'react';
import { createLead } from '../services/api';
import LeadForm from '../components/LeadForm';
import toast from 'react-hot-toast';

const AddLeadPage = () => {

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {

    setLoading(true);

    try {

      await createLead(formData);

      toast.success('Lead created successfully');

      // Refresh Page & Clear Form
      window.location.reload();

    } catch (error) {

      console.error('Error creating lead:', error);

      toast.error('Failed to create lead');

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Add New Lead
        </h1>

        <p className="text-gray-500 dark:text-gray-400">
          Manually add a new inquiry to the system.
        </p>
      </div>

      <LeadForm
        onSubmit={handleSubmit}
        isLoading={loading}
        isEdit={false}
      />

    </div>
  );
};

export default AddLeadPage;