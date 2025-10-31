import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./Dashboard.css";

function DoctorDashboard() {
  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Ryan" />

      <div className="doctor-dashboard-container">
        <h2 className="doctor-dashboard-header">Welcome, Doctor</h2>

        <div className="doctor-actions-grid">
          <div className="doctor-action-card">
            <h3>Manage Patients</h3>
            <p>View and manage your assigned patients</p>
          </div>

          <div className="doctor-action-card">
            <h3>Appointment Calendar</h3>
            <p>Check your upcoming appointments</p>
          </div>

          <Link to="#/Doctor/availability" className="doctor-action-card link-card">
            <h3>Availability</h3>
            <p>Update when you are available</p>
          </Link>
        </div>
      </div>
    </Layout>
  );
}

export default DoctorDashboard;
