import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import PublicTrackingPage from "./pages/PublicTrackingPage";

import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import AddLead from "./pages/AddLead";

const PrivateRoute = ({ children }) => {

  const token = localStorage.getItem("token");

  return token
    ? children
    : <Navigate to="/admin/login" />;
};

function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Landing */}
        <Route
          path="/"
          element={<LandingPage />}
        />

        {/* Track Page */}
        <Route
          path="/track"
          element={<PublicTrackingPage />}
        />

        {/* Login */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* Dashboard */}
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* Leads */}
        <Route
          path="/admin/leads"
          element={
            <PrivateRoute>
              <Leads />
            </PrivateRoute>
          }
        />

        {/* Add Lead */}
        <Route
          path="/admin/leads/new"
          element={
            <PrivateRoute>
              <AddLead />
            </PrivateRoute>
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;