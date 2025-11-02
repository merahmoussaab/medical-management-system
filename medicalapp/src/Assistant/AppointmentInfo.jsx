import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { BackButton } from "../components/buttons";

function AppointmentInfo() {
  const navigate = useNavigate();

  // In a real app, this would be fetched based on the route parameter
  const appointment = {
    id: 1,
    patient: "John Doe",
    patientEmail: "john.doe@email.com",
    patientPhone: "123-456-7890",
    doctor: "Dr. Emily Carter",
    doctorSpecialty: "Cardiology",
    date: "2024-03-15",
    time: "10:00 AM",
    status: "scheduled",
    notes: "Regular check-up appointment",
  };

  return (
    <Layout role="assistant">
      <Navbar title="Appointment Information" username="Assistant" />

      <div className="dashboard-container">
        <div className="page-header">
          <BackButton onClick={() => navigate("/assistant/appointments")} />
          <h2 className="page-title">Appointment Information</h2>
        </div>

        <div className="appointment-info-section">
          <div className="info-card">
            <h3>Patient Details</h3>
            <div className="info-grid">
              <div className="info-item">
                <strong>Name:</strong> {appointment.patient}
              </div>
              <div className="info-item">
                <strong>Email:</strong> {appointment.patientEmail}
              </div>
              <div className="info-item">
                <strong>Phone:</strong> {appointment.patientPhone}
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3>Doctor Details</h3>
            <div className="info-grid">
              <div className="info-item">
                <strong>Name:</strong> {appointment.doctor}
              </div>
              <div className="info-item">
                <strong>Specialty:</strong> {appointment.doctorSpecialty}
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3>Appointment Details</h3>
            <div className="info-grid">
              <div className="info-item">
                <strong>Date:</strong> {appointment.date}
              </div>
              <div className="info-item">
                <strong>Time:</strong> {appointment.time}
              </div>
              <div className="info-item">
                <strong>Status:</strong>{" "}
                <span className={`status-badge ${appointment.status}`}>
                  {appointment.status}
                </span>
              </div>
              <div className="info-item">
                <strong>Notes:</strong> {appointment.notes}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default AppointmentInfo;

