import React, { useState, useEffect } from 'react';
import { getDashboardStats } from '../services/api';
import {
  Users,
  UserPlus,
  PhoneForwarded,
  CheckCircle,
  TrendingUp,
  Activity,
} from 'lucide-react';

import LoadingSpinner from '../components/LoadingSpinner';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

import { motion } from 'framer-motion';

import { useSocket } from '../hooks/useSocket';

const DashboardPage = () => {

  const [stats, setStats] = useState(null);

  const [loading, setLoading] = useState(true);

  const socket = useSocket();

  const fetchStats = async () => {

    try {

      const data = await getDashboardStats();

      setStats(data);

    } catch (error) {

      console.error(
        'Error fetching dashboard stats:',
        error
      );

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchStats();

    if (socket) {

      socket.on('lead_created', fetchStats);

      socket.on('lead_updated', fetchStats);

      socket.on('lead_deleted', fetchStats);

      return () => {

        socket.off('lead_created');

        socket.off('lead_updated');

        socket.off('lead_deleted');
      };
    }

  }, [socket]);

  if (loading || !stats) {

    return <LoadingSpinner />;
  }

  // Chart Data
  const last7Days = [...Array(7)]

    .map((_, i) => {

      const d = new Date();

      d.setDate(d.getDate() - i);

      return d.toLocaleDateString(
        'en-US',
        { weekday: 'short' }
      );

    })

    .reverse();

  const chartData = last7Days.map((day) => {

    const count = stats.recentLeads.filter(

      (lead) =>

        new Date(
          lead.createdAt
        ).toLocaleDateString(
          'en-US',
          { weekday: 'short' }
        ) === day

    ).length;

    return {
      name: day,
      leads: count,
    };
  });

  const cards = [
    {
      title: 'Total Leads',
      value: stats.total,
      icon: Users,
      color: 'bg-indigo-500',
      trend: '+12%',
    },

    {
      title: 'New Leads',
      value: stats.new,
      icon: UserPlus,
      color: 'bg-blue-500',
      trend: '+5%',
    },

    {
      title: 'Contacted',
      value: stats.contacted,
      icon: PhoneForwarded,
      color: 'bg-amber-500',
      trend: '+18%',
    },

    {
      title: 'Converted',
      value: stats.converted,
      icon: CheckCircle,
      color: 'bg-emerald-500',
      trend: '+24%',
    },
  ];

  const container = {
    hidden: { opacity: 0 },

    show: {
      opacity: 1,

      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 20,
    },

    show: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <div className="space-y-6 p-6 min-h-screen text-white">

      {/* Header */}
      <div className="
        flex
        flex-col
        lg:flex-row
        lg:items-center
        lg:justify-between
        gap-6
      ">

        <div>

          <h1 className="
            text-4xl
            font-bold
            text-white
          ">
            Dashboard Overview
          </h1>

          <p className="
            text-white/60
            mt-2
          ">
            Welcome back to LeadFlow Admin.
          </p>

          {/* Quick Buttons */}
          <div className="
            flex
            flex-wrap
            gap-4
            mt-5
          ">

            <a
              href="/admin/leads"
              className="
                px-5
                py-3
                rounded-2xl
                bg-indigo-500
                hover:bg-indigo-600
                text-white
                font-medium
                transition
                shadow-lg
              "
            >
              View Leads
            </a>

            <a
              href="/admin/leads/new"
              className="
                px-5
                py-3
                rounded-2xl
                bg-purple-500
                hover:bg-purple-600
                text-white
                font-medium
                transition
                shadow-lg
              "
            >
              Add Lead
            </a>

          </div>

        </div>

        {/* Live Feed */}
        <div className="
          flex
          items-center
          gap-2
          text-sm
          text-green-400
          bg-green-500/10
          px-4
          py-2
          rounded-full
          border
          border-green-500/20
          backdrop-blur-xl
        ">

          <span className="
            relative
            flex
            h-2
            w-2
          ">

            <span className="
              animate-ping
              absolute
              inline-flex
              h-full
              w-full
              rounded-full
              bg-green-400
              opacity-75
            " />

            <span className="
              relative
              inline-flex
              rounded-full
              h-2
              w-2
              bg-green-500
            " />

          </span>

          Live Feed Active

        </div>

      </div>

      {/* Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-4
          gap-6
        "
      >

        {cards.map((card, index) => (

          <motion.div
            key={index}
            variants={item}
            className="
              bg-white/10
              backdrop-blur-xl
              border
              border-white/10
              rounded-3xl
              p-6
              shadow-xl
            "
          >

            <div className="
              flex
              justify-between
              items-start
            ">

              <div>

                <p className="
                  text-sm
                  text-white/60
                ">
                  {card.title}
                </p>

                <h3 className="
                  text-4xl
                  font-bold
                  mt-2
                ">
                  {card.value}
                </h3>

              </div>

              <div className={`
                w-12
                h-12
                rounded-2xl
                flex
                items-center
                justify-center
                text-white
                shadow-lg
                ${card.color}
              `}>

                <card.icon className="w-6 h-6" />

              </div>

            </div>

            <div className="
              mt-5
              flex
              items-center
              text-sm
            ">

              <TrendingUp className="
                w-4
                h-4
                text-emerald-400
                mr-1
              " />

              <span className="
                text-emerald-400
                font-medium
              ">
                {card.trend}
              </span>

              <span className="
                text-white/40
                ml-2
              ">
                vs last week
              </span>

            </div>

          </motion.div>
        ))}

      </motion.div>

      {/* Bottom */}
      <div className="
        grid
        grid-cols-1
        lg:grid-cols-3
        gap-6
      ">

        {/* Chart */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            delay: 0.4,
          }}

          className="
            lg:col-span-2
            bg-white/10
            backdrop-blur-xl
            border
            border-white/10
            rounded-3xl
            p-6
            shadow-xl
          "
        >

          <div className="
            flex
            justify-between
            items-center
            mb-6
          ">

            <h3 className="
              text-xl
              font-bold
            ">
              Lead Acquisition
            </h3>

          </div>

          <div className="h-72">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <AreaChart
                data={chartData}
              >

                <defs>

                  <linearGradient
                    id="colorLeads"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >

                    <stop
                      offset="5%"
                      stopColor="#6366f1"
                      stopOpacity={0.3}
                    />

                    <stop
                      offset="95%"
                      stopColor="#6366f1"
                      stopOpacity={0}
                    />

                  </linearGradient>

                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#334155"
                  opacity={0.2}
                />

                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8' }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8' }}
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="leads"
                  stroke="#6366f1"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorLeads)"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            delay: 0.5,
          }}

          className="
            bg-white/10
            backdrop-blur-xl
            border
            border-white/10
            rounded-3xl
            p-6
            shadow-xl
          "
        >

          <h3 className="
            text-xl
            font-bold
            flex
            items-center
            gap-2
            mb-6
          ">

            <Activity className="
              w-5
              h-5
              text-indigo-400
            " />

            Recent Activity

          </h3>

          <div className="
            space-y-5
            max-h-[400px]
            overflow-y-auto
            pr-2
          ">

            {stats.recentLeads
              .slice(0, 5)
              .map((lead) => (

                <div
                  key={lead._id}
                  className="
                    flex
                    gap-4
                  "
                >

                  <div className="
                    w-10
                    h-10
                    rounded-full
                    bg-indigo-500/20
                    flex
                    items-center
                    justify-center
                    text-indigo-300
                    font-bold
                    shrink-0
                  ">

                    {lead.name.charAt(0)}

                  </div>

                  <div>

                    <p className="
                      font-medium
                    ">
                      New lead from {lead.name}
                    </p>

                    <p className="
                      text-sm
                      text-white/50
                      mt-1
                    ">
                      Tracking ID:
                      {' '}
                      {lead.trackingId}
                    </p>

                    <p className="
                      text-xs
                      text-white/40
                      mt-1
                    ">
                      {new Date(
                        lead.createdAt
                      ).toLocaleString()}
                    </p>

                  </div>

                </div>
              ))}

          </div>

        </motion.div>

      </div>

    </div>
  );
};

export default DashboardPage;