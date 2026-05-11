import React, {
  useEffect,
  useState,
} from "react";

import {
  Users,
  UserPlus,
  TrendingUp,
  Briefcase,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

import axios from "axios";

const Dashboard = () => {

  const [stats, setStats] =
    useState({
      total: 0,
      newLeads: 0,
      qualified: 0,
      closed: 0,
    });

  const [recentLeads, setRecentLeads] =
    useState([]);

  useEffect(() => {

    fetchDashboard();

  }, []);

  const fetchDashboard =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost:5000/api/leads"
          );

        const leads =
          response.data || [];

        setStats({
          total:
            leads.length,

          newLeads:
            leads.filter(
              (lead) =>
                lead.status === "new"
            ).length,

          qualified:
            leads.filter(
              (lead) =>
                lead.status ===
                "qualified"
            ).length,

          closed:
            leads.filter(
              (lead) =>
                lead.status ===
                "closed"
            ).length,
        });

        setRecentLeads(
          leads.slice(0, 5)
        );

      } catch (error) {

        console.log(error);
      }
    };

  const cards = [
    {
      title: "Total Leads",
      value: stats.total,
      icon: <Users size={30} />,
      color:
        "from-blue-500 to-cyan-500",
    },

    {
      title: "New Leads",
      value: stats.newLeads,
      icon: <UserPlus size={30} />,
      color:
        "from-green-500 to-emerald-500",
    },

    {
      title: "Qualified Leads",
      value: stats.qualified,
      icon: <TrendingUp size={30} />,
      color:
        "from-purple-500 to-pink-500",
    },

    {
      title: "Closed Deals",
      value: stats.closed,
      icon: <Briefcase size={30} />,
      color:
        "from-orange-500 to-yellow-500",
    },
  ];

  return (
    <div className="
      min-h-screen
      p-6
      text-white
    ">

      {/* Header */}
      <div className="
        flex
        flex-col
        lg:flex-row
        lg:items-center
        lg:justify-between
        gap-6
        mb-10
      ">

        <div>

          <h1 className="
            text-4xl
            font-bold
            mb-2
          ">
            CRM Dashboard
          </h1>

          <p className="text-white/60">
            Welcome back, Admin 👋
          </p>

        </div>

        <div className="
          flex
          flex-wrap
          gap-4
        ">

          <Link
            to="/admin/leads"
            className="
              px-6
              py-3
              rounded-2xl
              bg-indigo-500
              text-white
              flex
              items-center
              gap-2
            "
          >
            View Leads

            <ArrowRight
              className="w-4 h-4"
            />
          </Link>

          <Link
            to="/admin/leads/new"
            className="
              px-6
              py-3
              rounded-2xl
              bg-purple-500
              text-white
              flex
              items-center
              gap-2
            "
          >
            Add Lead

            <ArrowRight
              className="w-4 h-4"
            />
          </Link>

        </div>

      </div>

      {/* Cards */}
      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-4
        gap-6
        mb-10
      ">

        {cards.map(
          (card, index) => (

            <div
              key={index}
              className="
                bg-white/10
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-6
                flex
                items-center
                justify-between
              "
            >

              <div>

                <p className="
                  text-white/60
                ">
                  {card.title}
                </p>

                <h2 className="
                  text-4xl
                  font-bold
                  mt-2
                ">
                  {card.value}
                </h2>

              </div>

              <div className={`
                bg-gradient-to-r
                ${card.color}
                p-4
                rounded-2xl
              `}>
                {card.icon}
              </div>

            </div>
          )
        )}

      </div>

      {/* Recent Activity */}
      <div className="
        bg-white/10
        backdrop-blur-xl
        border
        border-white/10
        rounded-3xl
        p-8
      ">

        <h2 className="
          text-2xl
          font-bold
          mb-6
        ">
          Recent Leads
        </h2>

        <div className="
          space-y-5
        ">

          {recentLeads.length > 0 ? (

            recentLeads.map(
              (lead) => (

                <div
                  key={lead._id}
                  className="
                    border-b
                    border-white/10
                    pb-4
                  "
                >

                  <p className="
                    font-medium
                  ">
                    {lead.name}
                  </p>

                  <p className="
                    text-white/60
                    text-sm
                    mt-1
                  ">
                    {lead.email}
                  </p>

                </div>
              )
            )

          ) : (

            <p className="
              text-white/60
            ">
              No leads found.
            </p>
          )}

        </div>

      </div>

    </div>
  );
};

export default Dashboard;