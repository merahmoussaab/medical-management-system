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
      </div>
    </Layout>
  );
}

export default PatientMedicalRecord;

