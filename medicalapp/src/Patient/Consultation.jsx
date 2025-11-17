import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Consultation.css";

function ConsultationPatient() {
  const navigate = useNavigate();

  const consultations = [
    {
      id: "C101",
      date: "2025-10-30",
      diagnosis: "Allergic Rhinitis",
      prescription: "Cetirizine 10mg",
      notes: "Follow-up in 2 weeks",
      doctorId: "D101",
      doctorName: "Dr. Alice Smith",
    },
    {
      id: "C099",
      date: "2025-09-15",
      diagnosis: "Sore Throat",
      prescription: "Amoxicillin",
      notes: "Condition improved",
      doctorId: "D102",
      doctorName: "Dr. Bob Johnson",
    },
    {
      id: "C098",
      date: "2025-08-10",
      diagnosis: "Fever and Cough",
      prescription: "Paracetamol",
      notes: "Rest and hydration",
      doctorId: "D103",
      doctorName: "Dr. Clara Lee",
    },
  ];

  return (
    <Layout role="patient">
      <Navbar title="Patient Dashboard" username="John Doe" />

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
                <tr key={c.id}>
                  <td><span id="pid">{c.id}</span></td>
                  <td>{c.date}</td>
                  <td>{c.diagnosis}</td>
                  <td>{c.prescription}</td>
                  <td>{c.doctorName}</td>
                  <td id="actions">
                    {/* View Consultation Details */}
                    <button
                      id="more"
                      className="btn-icon"
                      title="View Consultation Details"
                      onClick={() => navigate(`/Patient/ViewConsultation/${c.id}`)}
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
