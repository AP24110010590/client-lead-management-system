import React from "react";

import { Link } from "react-router-dom";

import {
  Shield,
  ArrowRight,
} from "lucide-react";

const LandingPage = () => {

  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    notes: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost:5000/api/leads",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {

        alert("Report Submitted Successfully");

        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          notes: "",
        });

      } else {

        alert("Failed to submit report");
      }

    } catch (error) {

      console.log(error);

      alert("Server Error");
    }
  };

  return (
    <div className="
      min-h-screen
      relative
      overflow-hidden
      bg-gradient-to-br
      from-slate-950
      via-indigo-950
      to-slate-900
      flex
      items-center
      justify-center
      px-6
      py-20
    ">

      {/* Glow Effects */}
      <div className="
        absolute
        top-[-120px]
        left-[-120px]
        w-[400px]
        h-[400px]
        bg-indigo-500/30
        blur-[120px]
        rounded-full
      " />

      <div className="
        absolute
        bottom-[-120px]
        right-[-120px]
        w-[400px]
        h-[400px]
        bg-purple-500/30
        blur-[120px]
        rounded-full
      " />

      {/* Navbar */}
      <div className="
        absolute
        top-0
        left-0
        w-full
        px-6
        py-5
        flex
        justify-between
        items-center
        z-20
      ">

        <h1 className="
          text-2xl
          font-bold
          text-white
        ">
          LeadFlow CRM
        </h1>

        <div className="
          flex
          items-center
          gap-4
        ">

          {/* Track Request */}
          <Link
            to="/track"
            className="
              bg-white/10
              text-white
              px-5
              py-2.5
              rounded-xl
              border
              border-white/10
              hover:bg-white/20
              transition
            "
          >
            Track Request
          </Link>

          {/* Admin Login */}
          <Link
            to="/admin/login"
            className="
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              px-5
              py-2.5
              rounded-xl
              transition
            "
          >
            Admin Login
          </Link>

        </div>

      </div>

      {/* Main Content */}
      <div className="
        relative
        z-10
        max-w-7xl
        w-full
        grid
        lg:grid-cols-2
        gap-16
        items-center
      ">

        {/* Left */}
        <div>

          <div className="
            inline-flex
            items-center
            gap-2
            bg-white/10
            border
            border-white/10
            px-4
            py-2
            rounded-full
            backdrop-blur-xl
            mb-6
          ">

            <Shield className="
              w-4
              h-4
              text-indigo-300
            " />

            <span className="
              text-sm
              text-white/80
            ">
              Smart Lead Management
            </span>

          </div>

          <h1 className="
            text-6xl
            lg:text-7xl
            font-extrabold
            leading-tight
            text-white
            mb-6
          ">
            Modern CRM
            <br />

            <span className="
              bg-gradient-to-r
              from-indigo-400
              to-purple-400
              bg-clip-text
              text-transparent
            ">
              Reporting System
            </span>
          </h1>

          <p className="
            text-lg
            text-white/70
            leading-8
            max-w-2xl
            mb-10
          ">
            Submit your inquiry directly into our CRM.
            Our team will review and contact you shortly.
          </p>

          <div className="
            flex
            flex-wrap
            gap-4
          ">

            <div className="
              bg-white/10
              backdrop-blur-xl
              border
              border-white/10
              px-6
              py-4
              rounded-2xl
            ">

              <p className="
                text-4xl
                font-bold
                text-white
              ">
                24/7
              </p>

              <p className="
                text-white/60
              ">
                Lead Tracking
              </p>

            </div>

            <div className="
              bg-white/10
              backdrop-blur-xl
              border
              border-white/10
              px-6
              py-4
              rounded-2xl
            ">

              <p className="
                text-4xl
                font-bold
                text-white
              ">
                Live
              </p>

              <p className="
                text-white/60
              ">
                Status Updates
              </p>

            </div>

          </div>

        </div>

        {/* Right Form */}
        <div className="
          bg-white/10
          backdrop-blur-2xl
          border
          border-white/10
          rounded-3xl
          p-8
          shadow-2xl
        ">

          <h2 className="
            text-3xl
            font-bold
            text-white
            mb-6
          ">
            Submit Report
          </h2>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="
                w-full
                bg-white/10
                border
                border-white/10
                rounded-2xl
                px-5
                py-4
                text-white
                placeholder:text-white/50
                outline-none
              "
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="
                w-full
                bg-white/10
                border
                border-white/10
                rounded-2xl
                px-5
                py-4
                text-white
                placeholder:text-white/50
                outline-none
              "
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="
                w-full
                bg-white/10
                border
                border-white/10
                rounded-2xl
                px-5
                py-4
                text-white
                placeholder:text-white/50
                outline-none
              "
            />

            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={formData.company}
              onChange={handleChange}
              className="
                w-full
                bg-white/10
                border
                border-white/10
                rounded-2xl
                px-5
                py-4
                text-white
                placeholder:text-white/50
                outline-none
              "
            />

            <textarea
              rows="5"
              name="notes"
              placeholder="Describe your inquiry..."
              value={formData.notes}
              onChange={handleChange}
              required
              className="
                w-full
                bg-white/10
                border
                border-white/10
                rounded-2xl
                px-5
                py-4
                text-white
                placeholder:text-white/50
                outline-none
                resize-none
              "
            />

            <button
              type="submit"
              className="
                w-full
                py-4
                rounded-2xl
                bg-gradient-to-r
                from-indigo-500
                to-purple-600
                text-white
                font-semibold
                hover:scale-[1.02]
                transition
                flex
                items-center
                justify-center
                gap-2
              "
            >
              Submit Report

              <ArrowRight className="
                w-5
                h-5
              " />

            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default LandingPage;