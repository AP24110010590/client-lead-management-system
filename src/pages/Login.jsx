import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";

const Login = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Handle Input Change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Login
  const handleSubmit = (e) => {

    e.preventDefault();

    // Demo Admin Credentials
    if (
      formData.email === "kvarun97823@gmail.com" &&
      formData.password === "admin123"
    ) {

      localStorage.setItem("token", "admin-token");

      alert("Login Successful");

      navigate("/admin/dashboard");

    } else {

      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gradient-to-r
      from-indigo-500
      to-purple-600
      px-4
    ">

      <div className="
        bg-white
        dark:bg-slate-800
        rounded-3xl
        shadow-2xl
        p-8
        w-full
        max-w-md
      ">

        {/* Heading */}
        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Admin Login
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Sign in to access CRM dashboard
          </p>

        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>

            <label className="block mb-2 font-medium">
              Email
            </label>

            <div className="relative">

              <Mail
                size={18}
                className="absolute left-4 top-4 text-gray-400"
              />

              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={formData.email}
                onChange={handleChange}
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-xl
                  py-3
                  pl-11
                  pr-4
                  outline-none
                  focus:ring-2
                  focus:ring-indigo-500
                "
                required
              />

            </div>

          </div>

          {/* Password */}
          <div>

            <label className="block mb-2 font-medium">
              Password
            </label>

            <div className="relative">

              <Lock
                size={18}
                className="absolute left-4 top-4 text-gray-400"
              />

              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChange}
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-xl
                  py-3
                  pl-11
                  pr-4
                  outline-none
                  focus:ring-2
                  focus:ring-indigo-500
                "
                required
              />

            </div>

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="
              w-full
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              py-3
              rounded-xl
              font-medium
              transition
              shadow-lg
            "
          >
            Login
          </button>

        </form>

        {/* Demo Credentials */}
        <div className="
          mt-6
          bg-gray-100
          dark:bg-slate-700
          p-4
          rounded-xl
          text-sm
          text-gray-600
          dark:text-gray-300
        ">

          <p className="font-semibold mb-1">
            Demo Credentials
          </p>

          <p>Email: kvarun97823@gmail.com</p>

          <p>Password: admin123</p>

        </div>

      </div>

    </div>
  );
};

export default Login;