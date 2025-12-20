import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton } from "../components/buttons";

function ViewConsultationPatient() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Same data as ConsultationPatient
  const consultations = {
    C101: {
      date: "2025-10-30",
      diagnosis: "Allergic Rhinitis",
      prescription: "Cetirizine 10mg",
      notes: "Follow-up in 2 weeks",
      doctorId: "D101",
      doctorName: "Dr. Alice Smith",
    },
    C099: {
      date: "2025-09-15",
      diagnosis: "Sore Throat",
      prescription: "Amoxicillin",
      notes: "Condition improved",
      doctorId: "D102",
      doctorName: "Dr. Bob Johnson",
    },
    C098: {
      date: "2025-08-10",
      diagnosis: "Fever and Cough",
      prescription: "Paracetamol",
      notes: "Rest and hydration",
      doctorId: "D103",
      doctorName: "Dr. Clara Lee",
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
            <p><strong>Doctor:</strong> {consultation.doctorName}</p>

            <div style={{ marginTop: "25px", textAlign: "center" }}>
              <button
                style={{
                  backgroundColor: "#ffb300",
                  color: "white",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
                onClick={() => navigate(`/Patient/RateDoctor/${consultation.doctorId}`)}
              >
                ⭐ Rate This Doctor
              </button>
            </div>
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
          <BackButton onClick={() => navigate("/Patient/Consultation")} />
        </div>
      </div>
    </Layout>
  );
}

export default ViewConsultationPatient;
