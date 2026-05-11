import React from "react";
import {
  Mail,
  Phone,
  Building2,
  BadgeCheck,
} from "lucide-react";

const Leads = () => {

  const leads = [
    {
      id: 1,
      name: "John Doe",
      email: "john@gmail.com",
      phone: "9876543210",
      company: "Google",
      status: "New",
    },

    {
      id: 2,
      name: "Sarah Smith",
      email: "sarah@gmail.com",
      phone: "9123456780",
      company: "Microsoft",
      status: "Qualified",
    },

    {
      id: 3,
      name: "David Lee",
      email: "david@gmail.com",
      phone: "9988776655",
      company: "Amazon",
      status: "Contacted",
    },
  ];

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Leads Management
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage all customer inquiries and leads.
          </p>
        </div>

      </div>

      {/* Leads Table */}
      <div className="overflow-x-auto bg-white dark:bg-slate-800 rounded-2xl shadow-lg">

        <table className="w-full text-left">

          <thead className="bg-gray-100 dark:bg-slate-700">

            <tr>

              <th className="p-4">Name</th>

              <th className="p-4">Email</th>

              <th className="p-4">Phone</th>

              <th className="p-4">Company</th>

              <th className="p-4">Status</th>

            </tr>

          </thead>

          <tbody>

            {leads.map((lead) => (

              <tr
                key={lead.id}
                className="border-b border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 transition"
              >

                {/* Name */}
                <td className="p-4 font-medium text-gray-900 dark:text-white">
                  {lead.name}
                </td>

                {/* Email */}
                <td className="p-4">

                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <Mail size={16} />
                    {lead.email}
                  </div>

                </td>

                {/* Phone */}
                <td className="p-4">

                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <Phone size={16} />
                    {lead.phone}
                  </div>

                </td>

                {/* Company */}
                <td className="p-4">

                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <Building2 size={16} />
                    {lead.company}
                  </div>

                </td>

                {/* Status */}
                <td className="p-4">

                  <span className="
                    inline-flex
                    items-center
                    gap-1
                    px-3
                    py-1
                    rounded-full
                    text-sm
                    font-medium
                    bg-green-100
                    text-green-700
                  ">
                    <BadgeCheck size={14} />
                    {lead.status}
                  </span>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Leads;