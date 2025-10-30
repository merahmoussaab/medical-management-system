import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./superadmin.css";

function SuperAdminDashboard() {
  return (
    <Layout role="superadmin">
      {/* Navbar inside the page */}
      <Navbar title="Super Admin Dashboard" username="Arab Rahim" />

      <div className="dashboard-container">
        <h2 className="dashboard-header">Hospital Overview</h2>

        <div className="stats-grid">
          <div className="stat-card doctors">
            <h2>4</h2>
            <p>Doctors</p>
          </div>
          <div className="stat-card patients">
            <h2>18</h2>
            <p>Patients</p>
          </div>
          <div className="stat-card assistants">
            <h2>3</h2>
            <p>Assistants</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default SuperAdminDashboard;
