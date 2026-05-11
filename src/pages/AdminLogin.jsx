import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

function AdminLogin() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] =
    useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const response = await fetch(
        "http://localhost:5000/api/admin/login",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            username:
              formData.username,
            password:
              formData.password,
          }),
        }
      );

      const data =
        await response.json();

      if (response.ok) {

        localStorage.setItem(
          "token",
          data.token
        );

        localStorage.setItem(
          "admin",
          JSON.stringify(
            data.admin
          )
        );

        alert(
          "Login Successful"
        );

        navigate(
          "/admin/dashboard"
        );

      } else {

        alert(
          data.message
        );
      }

    } catch (error) {

      console.log(error);

      alert(
        "Server Error"
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="
      min-h-screen
      flex
      items-center
      justify-center
      px-6
      relative
      overflow-hidden
      bg-gradient-to-br
      from-slate-950
      via-indigo-950
      to-slate-900
    ">

      {/* Glow Effects */}
      <div className="
        absolute
        top-[-120px]
        left-[-120px]
        w-[350px]
        h-[350px]
        bg-indigo-500/30
        blur-[120px]
        rounded-full
      " />

      <div className="
        absolute
        bottom-[-120px]
        right-[-120px]
        w-[350px]
        h-[350px]
        bg-purple-500/30
        blur-[120px]
        rounded-full
      " />

      {/* Login Card */}
      <div className="
        relative
        z-10
        w-full
        max-w-md
        bg-white/10
        backdrop-blur-xl
        border
        border-white/10
        rounded-3xl
        shadow-2xl
        p-8
      ">

        <div className="
          text-center
          mb-8
        ">

          <h1 className="
            text-4xl
            font-bold
            text-white
            mb-3
          ">
            Admin Login
          </h1>

          <p className="
            text-white/60
          ">
            Access your CRM dashboard
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Username */}
          <div>

            <label className="
              block
              mb-2
              text-sm
              text-white/70
            ">
              Username
            </label>

            <input
              type="text"
              name="username"
              placeholder="Enter Username"
              value={formData.username}
              onChange={handleChange}
              className="
                w-full
                px-5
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
              required
            />

          </div>

          {/* Password */}
          <div>

            <label className="
              block
              mb-2
              text-sm
              text-white/70
            ">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              className="
                w-full
                px-5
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
              required
            />

          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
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
              disabled:opacity-70
            "
          >

            {loading
              ? "Logging in..."
              : "Login"}

          </button>

        </form>

      </div>

    </div>
  );
}

export default AdminLogin;