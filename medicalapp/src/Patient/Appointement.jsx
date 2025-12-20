import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./Appointement.css";
import "../main.css"

function Appointement() {
  return (
    <Layout role="patient">
      <Navbar title="Appointments" username="Patient" /> 

       

      <div className="appointmentcontainer">
        <h2 className="page-title">My Appointments</h2>
          <div className="search">
          <input
            type="text"
            placeholder="Search Appointments by ID, name, or email..."
            className="search-input"
          />
        </div>

        <div className="appointments-section">
          <h3>Upcoming Appointment</h3>
          <div className="appointment-card current">
            <p><strong>Doctor:</strong> Dr. Sarah Ahmed</p>
            <p><strong>Date:</strong> 10 November 2025</p>
            <p><strong>Time:</strong> 14:00</p>
            <button className="cancel-btn">Cancel Appointment</button>
          </div>
        </div>

        <div className="appointments-section">
          <h3>Past Appointments</h3>
          <div className="appointment-card past">
            <p><strong>Doctor:</strong> Dr. Ali Ben</p>
            <p><strong>Date:</strong> 25 October 2025</p>
            <p><strong>Status:</strong> Completed</p>
          </div>
        </div>

        <div className="add-appointment">
          <p>Need a new appointment?</p>
          <button
            className="add-btn"
            onClick={() => (window.location.href = "/Patient/Addappointement")}
          >
            Request New Appointment
          </button>
        </div>
      </div>
    </Layout>
  );
}

export default Appointement;
