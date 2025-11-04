import React from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";

function ViewConsultationPatient() {
  const { id } = useParams();

  const consultations = {
    C101: {
      date: "2025-10-30",
      diagnosis: "Allergic Rhinitis",
      prescription: "Cetirizine 10mg",
      notes: "Follow-up in 2 weeks",
    },
    C099: {
      date: "2025-09-15",
      diagnosis: "Sore Throat",
      prescription: "Amoxicillin",
      notes: "Condition improved",
    },
    C098: {
      date: "2025-08-10",
      diagnosis: "Flu",
      prescription: "Paracetamol",
      notes: "Rest and hydration",
    },
  };

  const consultation = consultations[id];

  return (
    <Layout role="patient">
      <Navbar title="Patient Dashboard" username="John Doe" />

      <div className="dashboard">
        <div className="dashtop">
          <h2 id="title">My Consultation Details</h2>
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
            <p><strong>Date:</strong> {consultation.date}</p>
            <p><strong>Diagnosis:</strong> {consultation.diagnosis}</p>
            <p><strong>Prescription:</strong> {consultation.prescription}</p>
            <p><strong>Notes:</strong> {consultation.notes}</p>
          </div>
        ) : (
          <p style={{ textAlign: "center", marginTop: "40px" }}>
            No consultation found for ID: {id}
          </p>
        )}

        <div className="dashtop" style={{ marginTop: "30px", justifyContent: "center" }}>
          <HashLink to="/Patient/Consultation">
            <BackButton />
          </HashLink>
        </div>
      </div>
    </Layout>
  );
}

export default ViewConsultationPatient;
