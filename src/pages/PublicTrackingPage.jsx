import React, {
  useState,
} from 'react';

import axios from 'axios';

import {
  motion,
} from 'framer-motion';

import {
  Search,
  Package,
  Clock,
  CheckCircle,
  ArrowLeft,
} from 'lucide-react';

import {
  Link,
} from 'react-router-dom';

const PublicTrackingPage = () => {

  const [
    trackingId,
    setTrackingId,
  ] = useState('');

  const [
    lead,
    setLead,
  ] = useState(null);

  const [
    loading,
    setLoading,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState('');

  const handleTrack =
    async (e) => {

      e.preventDefault();

      if (
        !trackingId.trim()
      ) return;

      setLoading(true);

      setError('');

      setLead(null);

      try {

        const response =
          await axios.get(
            `http://localhost:5000/api/tracking/${trackingId.trim()}`
          );

        setLead(
          response.data
        );

      } catch (err) {

        console.log(err);

        setError(

          err.response
            ?.data
            ?.message ||

          'Lead not found. Please check your Tracking ID.'
        );

        setLead(null);

      } finally {

        setLoading(false);
      }
    };

  const steps = [
    'new',
    'contacted',
    'converted',
  ];

  const currentStepIndex =
    lead
      ? steps.indexOf(
          lead.status
        )
      : -1;

  return (

    <div className="
      min-h-screen
      bg-gradient-to-br
      from-slate-950
      via-indigo-950
      to-slate-900
      py-12
      px-4
      sm:px-6
      lg:px-8
      text-white
    ">

      <div className="
        max-w-3xl
        mx-auto
      ">

        {/* Back Button */}
        <div className="
          mb-8
        ">

          <Link
            to="/"
            className="
              inline-flex
              items-center
              text-indigo-400
              hover:text-indigo-300
              transition
            "
          >

            <ArrowLeft
              className="
                mr-2
                h-4
                w-4
              "
            />

            Back to Home

          </Link>

        </div>

        {/* Main Card */}
        <motion.div

          initial={{
            opacity: 0,
            y: 20,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          className="
            bg-white/10
            backdrop-blur-xl
            border
            border-white/10
            rounded-3xl
            shadow-2xl
            overflow-hidden
          "
        >

          {/* Header */}
          <div className="
            px-6
            py-10
            text-center
          ">

            <h2 className="
              text-4xl
              font-bold
              mb-4
            ">
              Track Your Request
            </h2>

            <p className="
              text-white/60
              max-w-xl
              mx-auto
            ">
              Enter your Tracking ID
              or Email to see
              real-time status
              updates.
            </p>

          </div>

          {/* Search */}
          <div className="
            px-6
            pb-10
          ">

            <form
              onSubmit={
                handleTrack
              }
              className="
                flex
                gap-4
                flex-wrap
                sm:flex-nowrap
              "
            >

              <div className="
                relative
                flex-grow
                w-full
              ">

                <Search
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-white/40
                    h-5
                    w-5
                  "
                />

                <input
                  type="text"

                  placeholder="
                    Enter Tracking ID or Email
                  "

                  className="
                    w-full
                    pl-12
                    pr-4
                    py-4
                    rounded-2xl
                    bg-white/10
                    border
                    border-white/10
                    text-white
                    placeholder:text-white/40
                    outline-none
                    focus:border-indigo-400
                  "

                  value={
                    trackingId
                  }

                  onChange={(e) =>
                    setTrackingId(
                      e.target.value.trim()
                    )
                  }

                  required
                />

              </div>

              <button

                type="submit"

                disabled={loading}

                className="
                  bg-gradient-to-r
                  from-indigo-500
                  to-purple-600
                  hover:scale-105
                  transition
                  text-white
                  px-8
                  py-4
                  rounded-2xl
                  font-semibold
                  whitespace-nowrap
                "
              >

                {
                  loading
                    ? 'Searching...'
                    : 'Track'
                }

              </button>

            </form>

            {/* Error */}
            {error && (

              <motion.div

                initial={{
                  opacity: 0,
                }}

                animate={{
                  opacity: 1,
                }}

                className="
                  mt-6
                  bg-red-500/20
                  border
                  border-red-500/20
                  text-red-300
                  p-4
                  rounded-2xl
                  text-center
                "
              >

                {error}

              </motion.div>
            )}

            {/* Result */}
            {lead && (

              <motion.div

                initial={{
                  opacity: 0,
                  y: 20,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                className="
                  mt-10
                  border-t
                  border-white/10
                  pt-8
                "
              >

                {/* Top */}
                <div className="
                  flex
                  flex-col
                  md:flex-row
                  justify-between
                  items-start
                  md:items-center
                  gap-4
                  mb-10
                ">

                  <div>

                    <h3 className="
                      text-2xl
                      font-bold
                    ">
                      {lead.name}
                    </h3>

                    <p className="
                      text-white/60
                      mt-1
                    ">
                      {lead.email}
                    </p>

                  </div>

                  <div className="
                    bg-white/10
                    px-5
                    py-3
                    rounded-2xl
                    text-sm
                  ">

                    Tracking ID:

                    <span className="
                      ml-2
                      font-mono
                      font-bold
                    ">
                      {
                        lead.trackingId
                      }
                    </span>

                  </div>

                </div>

                {/* Timeline */}
                <div className="
                  flex
                  justify-between
                  items-center
                  gap-4
                  flex-wrap
                ">

                  {steps.map(
                    (
                      step,
                      index
                    ) => {

                      const active =
                        index <=
                        currentStepIndex;

                      return (

                        <div
                          key={step}
                          className="
                            flex
                            flex-col
                            items-center
                            flex-1
                          "
                        >

                          <div className={`
                            w-14
                            h-14
                            rounded-full
                            flex
                            items-center
                            justify-center
                            ${
                              active
                                ? 'bg-indigo-500'
                                : 'bg-white/10'
                            }
                          `}>

                            {index === 0 && (
                              <Package />
                            )}

                            {index === 1 && (
                              <Clock />
                            )}

                            {index === 2 && (
                              <CheckCircle />
                            )}

                          </div>

                          <p className={`
                            mt-3
                            capitalize
                            font-medium
                            ${
                              active
                                ? 'text-indigo-300'
                                : 'text-white/40'
                            }
                          `}>

                            {step}

                          </p>

                        </div>
                      );
                    }
                  )}

                </div>

                {/* Notes */}
                {lead.notes && (

                  <div className="
                    mt-10
                    bg-white/5
                    border
                    border-white/10
                    rounded-2xl
                    p-6
                  ">

                    <h4 className="
                      font-bold
                      mb-3
                      text-indigo-300
                    ">
                      Latest Update
                    </h4>

                    <p className="
                      text-white/80
                    ">
                      {lead.notes}
                    </p>

                  </div>
                )}

              </motion.div>
            )}

          </div>

        </motion.div>

      </div>

    </div>
  );
};

export default PublicTrackingPage;