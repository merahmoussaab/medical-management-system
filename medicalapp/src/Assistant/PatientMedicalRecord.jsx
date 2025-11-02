import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { BackButton } from "../components/buttons";

function PatientMedicalRecord() {
  const navigate = useNavigate();

  // In a real app, this would be fetched based on the route parameter
  const patient = {
    id: 1,
    name: "John",
    lastName: "Doe",
    email: "john.doe@email.com",
    phone: "123-456-7890",
    address: "123 Main St",
    birthdate: "1990-01-15",
  };

  const consultations = [
    {
      id: 1,
      date: "2024-01-15",
      doctor: "Dr. Emily Carter",
      diagnosis: "Common cold",
      notes: "Patient reported symptoms for 3 days. Prescribed rest and fluids.",
      prescription: "Paracetamol 500mg, twice daily for 5 days",
    },
    {
      id: 2,
      date: "2024-02-20",
      doctor: "Dr. Ahmed Nour",
      diagnosis: "Follow-up check",
      notes: "Patient recovering well. Symptoms have improved.",
      prescription: "Continue medication as prescribed",
    },
  ];

  return (
    <Layout role="assistant">
      <Navbar title="Patient's Medical Record" username="Assistant" />

      <div className="dashboard-container">
        <div className="page-header">
          <BackButton onClick={() => navigate("/assistant/patients")} />
          <h2 className="page-title">Patient's Medical Record</h2>
        </div>

        <div className="patient-info-section">
          <h3>Patient Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <strong>Name:</strong> {patient.name} {patient.lastName}
            </div>
            <div className="info-item">
              <strong>Email:</strong> {patient.email}
            </div>
            <div className="info-item">
              <strong>Phone:</strong> {patient.phone}
            </div>
            <div className="info-item">
              <strong>Address:</strong> {patient.address}
            </div>
            <div className="info-item">
              <strong>Birthdate:</strong> {patient.birthdate}
            </div>
          </div>
        </div>

        <div className="consultations-section">
          <h3>Consultation History</h3>
          {consultations.length === 0 ? (
            <p className="no-data">No consultations found.</p>
          ) : (
            <div className="consultations-list">
              {consultations.map((consultation) => (
                <div key={consultation.id} className="consultation-card">
                  <div className="consultation-header">
                    <div className="consultation-date">
                      <strong>Date:</strong> {consultation.date}
                    </div>
                    <div className="consultation-doctor">
                      <strong>Doctor:</strong> {consultation.doctor}
                    </div>
                  </div>
                  <div className="consultation-body">
                    <div className="consultation-item">
                      <strong>Diagnosis:</strong> {consultation.diagnosis}
                    </div>
                    <div className="consultation-item">
                      <strong>Notes:</strong> {consultation.notes}
                    </div>
                    <div className="consultation-item">
                      <strong>Prescription:</strong> {consultation.prescription}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default PatientMedicalRecord;

