import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton } from "../components/buttons";
import { FaEye, FaEdit } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import "./managepatients.css";

function Consultation() {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError("Patient ID is missing");
      setLoading(false);
      return;
    }

    const fetchConsultations = async () => {
      try {
        const res = await axios.get(
          `http://localhost/Backend/Doctor/Consultation.php?patient_id=${id}`
        );

        if (res.data.error) {
          setError(res.data.error);
        } else {
          setConsultations(Array.isArray(res.data) ? res.data : []);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load consultations");
      } finally {
        setLoading(false);
      }
    };

    fetchConsultations();
  }, [id]);

  if (loading) return <p style={{ padding: 20 }}>Loading consultations...</p>;
  if (error) return <p style={{ padding: 20, color: "red" }}>{error}</p>;

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />

      <div className="dashboard">
        <div className="dashtop">
          <h2 id="title">Consultations</h2>
        </div>

        <table className="patienttable">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Date</th>
              <th>Diagnosis</th>
              <th>Prescription</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {consultations.length === 0 ? (
              <tr>
                <td colSpan="7">No consultations found</td>
              </tr>
            ) : (
              consultations.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.patient_name}</td>
                  <td>{c.date}</td>
                  <td>{c.diagnosis}</td>
                  <td>{c.prescription}</td>
                  <td>{c.notes}</td>
                  <td id="actions">
                    <button onClick={() => navigate(`/Doctor/Viewconsultation/${c.id}`)}>
                      <FaEye />
                    </button>
                    <button onClick={() => navigate(`/Doctor/Modifyconsultation/${c.id}`)}>
                      <FaEdit />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="dashtop" style={{ marginTop: 20, display: "flex", gap: "10px" }}>
          {/* Back Button in "second snippet" style */}
          <div style={{ display: "inline-block" }}>
            <BackButton onClick={() => navigate("/Doctor/Managepatients")} />
          </div>

          {/* Add Consultation Button in "second snippet" style */}
          <div style={{ display: "inline-block" }}>
            <button
              id="add"
              onClick={() =>
                navigate("/Doctor/Addconsultation", {
                  state: { patient_id: id },
                })
              }
            >
              ➕ Add Consultation
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Consultation;
