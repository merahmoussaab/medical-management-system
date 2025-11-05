import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";
import "../main.css"

function Dashboard() {
  const navigate = useNavigate();

  return (
    <Layout role="patient">
      <Navbar title="Patient Dashboard" username="Walid rez" />

      <div className="patient-dashboard">
        <h2 className="page-title">Welcome back, Walid</h2>

        <div className="dashboard-grid">

          <div className="card appointment-card">
            <h3>Next Appointment</h3>
            <p><strong>Doctor:</strong> Dr. Sarah Smith</p>
            <p><strong>Date:</strong> November 6, 2025 — 10:30 AM</p>
          </div>

          <div className="card help-card">
            <h3>Need Help?</h3>
            <p>
              Have questions, want to cancel an appointment, or need quick support?  
              Our assistants are always here to help. Reach out to your assigned assistant
              for personalized guidance and immediate assistance.
            </p>
            <button className="view-btn" onClick={() => navigate("/Patient/ContactAssistant")}>
              Contact Assistant
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
