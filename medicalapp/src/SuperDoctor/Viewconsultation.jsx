import React from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import "../Doctor/managepatients.css";

function ViewConsultation() {
  const { id } = useParams();

  const consultations = {
    C001: {
      name: "John Doe",
      date: "2025-10-31",
      diagnosis: "Flu",
      prescription: "Paracetamol",
    },
    C002: {
      name: "Jane Smith",
      date: "2025-10-29",
      diagnosis: "Headache",
      prescription: "Ibuprofen",
    },
    C003: {
      name: "Robert Johnson",
      date: "2025-10-25",
      diagnosis: "Back Pain",
      prescription: "Muscle Relaxant",
    },
  };

  const consultation = consultations[id];

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />

      <div className="dashboard">
        <div className="dashtop">
          <h2 id="title">Consultation Details</h2>
        </div>

        {consultation ? (
          <div
            style={{
              background: "#ffffff",
              padding: "30px 40px",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              maxWidth: "600px",
              margin: "30px auto",
              lineHeight: "1.8",
            }}
          >
            <p><strong>ID:</strong> {id}</p>
            <p><strong>Patient:</strong> {consultation.name}</p>
            <p><strong>Date:</strong> {consultation.date}</p>
            <p><strong>Diagnosis:</strong> {consultation.diagnosis}</p>
            <p><strong>Prescription:</strong> {consultation.prescription}</p>
          </div>
        ) : (
          <p style={{ textAlign: "center", marginTop: "40px" }}>
            No consultation found for ID: {id}
          </p>
        )}

        <div
          className="dashtop"
          style={{ marginTop: "30px", justifyContent: "center" }}
        >
          <HashLink to="/Doctor/Consultations">
            <BackButton />
          </HashLink>
        </div>
      </div>
    </Layout>
  );
}

export default ViewConsultation;
