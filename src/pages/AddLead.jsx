import React, { useState } from 'react';
import { createLead } from '../services/api';
import toast from 'react-hot-toast';

const AddLead = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    source: '',
    status: '',
    notes: '',
  });

  const [loading, setLoading] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      await createLead(formData);

      toast.success('Lead created successfully');

      // Clear Form After Submit
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        source: '',
        status: '',
        notes: '',
      });

    } catch (error) {

      console.error('Error creating lead:', error);

      toast.error('Failed to create lead');

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 shadow-lg rounded-2xl p-8">

      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        Add New Lead
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Name */}
        <div>
          <label className="block mb-2 font-medium">
            Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter Name"
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 font-medium">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Email"
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block mb-2 font-medium">
            Phone
          </label>

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter Phone"
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          />
        </div>

        {/* Company */}
        <div>
          <label className="block mb-2 font-medium">
            Company
          </label>

          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Enter Company"
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          />
        </div>

        {/* Source */}
        <div>
          <label className="block mb-2 font-medium">
            Source
          </label>

          <input
            type="text"
            name="source"
            value={formData.source}
            onChange={handleChange}
            placeholder="Lead Source"
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block mb-2 font-medium">
            Status
          </label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          >
            <option value="">Select Status</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Lost">Lost</option>
          </select>
        </div>

        {/* Notes */}
        <div>
          <label className="block mb-2 font-medium">
            Notes
          </label>

          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Enter Notes"
            rows="4"
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg transition"
        >
          {loading ? 'Adding Lead...' : 'Add Lead'}
        </button>

      </form>
    </div>
  );
};

export default AddLead;