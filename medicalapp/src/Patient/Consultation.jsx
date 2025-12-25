import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { FaEye } from "react-icons/fa";
import "./Consultation.css";

function ConsultationPatient() {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          "http://localhost/Backend/patient/GetConsultations.php",
          { withCredentials: true }
        );

        if (res.data.success) {
          setConsultations(res.data.consultations);
        }
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <Layout role="patient">
      <Navbar title="Medical Records" username="Patient" />

      <div className="dashboard">
        <div className="dashtop">
          <h2 id="title">My Consultation History</h2>
        </div>

        {loading ? (
          <p style={{ textAlign: "center", padding: "20px" }}>Loading records...</p>
        ) : consultations.length === 0 ? (
          /* DISPLAYED IF ARRAY IS EMPTY */
          <div className="no-data-message" style={{ textAlign: "center", marginTop: "50px" }}>
            <p style={{ fontSize: "1.2rem", color: "#666" }}>You have no consultations yet.</p>
          </div>
        ) : (
          /* DISPLAYED IF DATA EXISTS */
          <table className="patienttable">
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Doctor</th>
                <th>Diagnosis</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {consultations.map((c) => (
                <tr key={c.consultation_id}>
                  <td><span id="pid">#{c.consultation_id}</span></td>
                  <td>{c.date}</td>
                  <td>Dr. {c.doctor_name}</td>
                  <td>{c.diagnosis}</td>
                  <td id="actions">
                    <button
                      className="btn-icon"
                      title="View Details"
                      onClick={() => navigate(`/Patient/ViewConsultation/${c.consultation_id}`)}
                    >
                      <FaEye />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}

export default ConsultationPatient;