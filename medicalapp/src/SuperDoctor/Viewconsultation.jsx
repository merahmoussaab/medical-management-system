import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import axios from "axios";
import "../Doctor/managepatients.css";

function ViewConsultation() {
  const { id } = useParams();
  const [consultation, setConsultation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchConsultation = async () => {
      try {
        const res = await axios.get(
          `http://localhost/Backend/SuperDoctor/Viewconsultation.php?id=${id}`
        );

        if (res.data.error) {
          setError(res.data.error);
        } else {
          setConsultation(res.data);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load consultation");
      } finally {
        setLoading(false);
      }
    };

    fetchConsultation();
  }, [id]);

  return (
    <Layout role="superdoctor">
      <Navbar title="SuperDoctor Dashboard" username="Dr. Mohamed" />

      <div className="dashboard">
        <div className="dashtop">
          <h2 id="title">Consultation Details</h2>
        </div>

        {loading ? (
          <p style={{ textAlign: "center", marginTop: "40px" }}>Loading...</p>
        ) : error ? (
          <p style={{ textAlign: "center", marginTop: "40px", color: "red" }}>{error}</p>
        ) : consultation ? (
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
            <p><strong>ID:</strong> {consultation.id}</p>
            <p><strong>Patient:</strong> {consultation.name}</p>
            <p><strong>Date:</strong> {consultation.date}</p>
            <p><strong>Diagnosis:</strong> {consultation.diagnosis}</p>
            <p><strong>Prescription:</strong> {consultation.prescription}</p>
            <p><strong>Notes:</strong> {consultation.notes || "—"}</p>
          </div>
        ) : (
          <p style={{ textAlign: "center", marginTop: "40px" }}>
            No consultation found for ID: {id}
          </p>
        )}

       
        {consultation?.patient_id && (
          <div
            className="dashtop"
            style={{ marginTop: "30px", justifyContent: "center" }}
          >
            <HashLink to={`/SuperDoctor/Consultations/${consultation.patient_id}#title`}>
              <BackButton />
            </HashLink>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default ViewConsultation;
