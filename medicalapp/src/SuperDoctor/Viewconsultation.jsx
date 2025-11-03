import React from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import "../Doctor/managepatients.css";

function ViewConsultationSD() {
  const { id } = useParams();

  const consultations = {
    C001: { name: "John Doe", date: "2025-10-31", diagnosis: "Flu", prescription: "Paracetamol" },
    C002: { name: "Jane Smith", date: "2025-10-29", diagnosis: "Headache", prescription: "Ibuprofen" },
    C003: { name: "Robert Johnson", date: "2025-10-25", diagnosis: "Back Pain", prescription: "Muscle Relaxant" },
  };

  const consultation = consultations[id];

  return (
    <Layout role="superdoctor">
      <Navbar title="Super Doctor Dashboard" username="Dr.Mohammed" />

      <div className="dashboard">
        <div className="dashtop">
          <h2 id="title">Consultation Details</h2>
        </div>

        {consultation ? (
          <div className="consultation-view">
            <p><strong>ID:</strong> {id}</p>
            <p><strong>Patient:</strong> {consultation.name}</p>
            <p><strong>Date:</strong> {consultation.date}</p>
            <p><strong>Diagnosis:</strong> {consultation.diagnosis}</p>
            <p><strong>Prescription:</strong> {consultation.prescription}</p>
          </div>
        ) : (
          <p>No consultation found for ID: {id}</p>
        )}

        <div className="dashtop" style={{ marginTop: "25px" }}>
          <HashLink to="/SuperDoctor/Consultations">
            <BackButton />
          </HashLink>
          
        </div>
      </div>
    </Layout>
  );
}

export default ViewConsultationSD;
