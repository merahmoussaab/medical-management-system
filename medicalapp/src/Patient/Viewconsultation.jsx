import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton } from "../components/buttons";

function ViewConsultationPatient() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [consultation, setConsultation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchConsultation = async () => {
      try {
        const response = await axios.get(
          "http://localhost/Backend/patient/ViewConsultation.php?consultation_id=" + id
        );

        if (response.data.success) {
          setConsultation(response.data.consultation);
        } else {
          setError(response.data.error || "Consultation introuvable");
        }
      } catch (err) {
        setError("Impossible de charger les details de la consultation.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchConsultation();
  }, [id]);

  if (loading) {
    return (
      <Layout role="patient">
        <Navbar title="Details Consultation" username="Patient" />
        <div className="loading-center">
          <p>Chargement des details... </p>
        </div>
      </Layout>
    );
  }

  if (error || !consultation) {
    return (
      <Layout role="patient">
        <Navbar title="Details Consultation" username="Patient" />
        <div className="error-center">
          <p style={{ color: "#d32f2f" }}>{error || "Consultation introuvable"}</p>
          <BackButton onClick={() => navigate("/Patient/Consultation")} />
        </div>
      </Layout>
    );
  }
  return (
    <Layout role="patient">
      <Navbar title="Patient Dashboard" username="Patient" />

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
            <p><strong>Doctor:</strong> {consultation.doctor_name}</p>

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
                onClick={() => navigate(`/Patient/RateDoctor/${consultation.doctor_id}?consultation=${consultation.consultation_id}`)}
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
