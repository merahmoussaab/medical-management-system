import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./Dashboard.css";

function AssistantDashboard() {
  return (
    <Layout role="assistant">
      <Navbar title="Assistant Dashboard" username="Assistant" />

      <div className="assistant-dashboard-container">
        <h2 className="assistant-dashboard-header">Welcome, Assistant</h2>

        <div className="assistant-actions-grid">
          <div className="assistant-action-card">
            <h3>Patients List</h3>
            <p>View and manage patients</p>
          </div>

          <div className="assistant-action-card">
            <h3>Add Appointment</h3>
            <p>Schedule new appointments</p>
          </div>

          <div className="assistant-action-card">
            <h3>Appointment Calendar</h3>
            <p>View doctors' schedules and appointments</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default AssistantDashboard;

