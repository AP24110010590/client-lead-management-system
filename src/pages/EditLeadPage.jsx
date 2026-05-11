import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getLeadById, updateLead } from '../services/api';
import LeadForm from '../components/LeadForm';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const EditLeadPage = () => {
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLead = async () => {
      try {
        const data = await getLeadById(id);
        setLead(data);
      } catch (error) {
        console.error('Error fetching lead:', error);
        toast.error('Lead not found');
        navigate('/admin/leads');
      } finally {
        setLoading(false);
      }
    };
    fetchLead();
  }, [id, navigate]);

  const handleSubmit = async (formData) => {
    setSaving(true);
    try {
      await updateLead(id, formData);
      toast.success('Lead updated successfully');
      navigate('/admin/leads');
    } catch (error) {
      console.error('Error updating lead:', error);
      toast.error('Failed to update lead');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Lead</h1>
        <p className="text-gray-500 dark:text-gray-400">Update information and status for <span className="font-semibold text-gray-700 dark:text-gray-300">{lead?.name}</span>.</p>
      </div>
      <LeadForm initialData={lead} onSubmit={handleSubmit} isLoading={saving} isEdit={true} />
    </div>
  );
};

export default EditLeadPage;
