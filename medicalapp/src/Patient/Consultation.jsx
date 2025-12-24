import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Consultation.css";
import { useState, useEffect } from "react";
import axios from "axios";




function ConsultationPatient() {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchConsultations = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user || !user.user_id) {
        alert("User not logged in");
        navigate("/Access/Login");
        return;
      }

      try {
        const res = await axios.get(`http://localhost/Backend/patient/GetConsultations.php?patient_id=${user.user_id}`);
        if (res.data.success) {
          setConsultations(res.data.consultations);
        } else {
          
          setConsultations([]);
        }
      } catch (err) {
        alert("Erreur lors du chargement des consultations");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchConsultations();
  }, []);

  return (
    <Layout role="patient">
      <Navbar title="Patient Concultation" username="Misipsa" />

      <div className="dashboard">
        <div className="dashtop">
          <h2 id="title">My Consultations</h2>
        </div>

        {consultations.length === 0 && (
          <p style={{ textAlign: "center", marginTop: "20px" }}>
            You have no consultations yet.
          </p>
        )}

        {consultations.length > 0 && (
          <table className="patienttable">
            <thead>
              <tr>
                <th>Consultation ID</th>
                <th>Date</th>
                <th>Diagnosis</th>
                <th>Prescription</th>
                <th>Doctor</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {consultations.map((c) => (
                <tr key={c.consultation_id}>
                  <td><span id="pid">{c.consultation_id}</span></td>
                  <td>{c.date}</td>
                  <td>{c.diagnosis}</td>
                  <td>{c.prescription}</td>
                  <td>{c.doctor_name}</td>
                  <td id="actions">
                    <button
                      id="more"
                      className="btn-icon"
                      title="View Consultation Details"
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
