import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import { FaEye, FaEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../Doctor/managepatients.css";

function Consultation() {
  const navigate = useNavigate();

  const consultations = [
    { id: "C001", name: "John Doe", date: "2025-10-31", diagnosis: "Flu", prescription: "Paracetamol", notes: "Patient needs rest" },
    { id: "C002", name: "Jane Smith", date: "2025-10-29", diagnosis: "Headache", prescription: "Ibuprofen", notes: "Monitor blood pressure" },
    { id: "C003", name: "Robert Johnson", date: "2025-10-25", diagnosis: "Back Pain", prescription: "Muscle Relaxant", notes: "Follow-up in 1 week" },
  ];

  return (
    <Layout role="doctor">
      <Navbar title="Super Doctor Dashboard" username="Dr. Mohamed" />

      <div className="dashboard">
        <div className="dashtop">
          <h2 id="title">Consultations</h2>
        </div>

        <div className="search">
          <input type="text" placeholder="Search consultations by patient name or ID..." className="search-input" />
        </div>

        <table className="patienttable">
          <thead>
            <tr>
              <th>Consultation ID</th>
              <th>Patient Name</th>
              <th>Date</th>
              <th>Diagnosis</th>
              <th>Prescription</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {consultations.map((con) => (
              <tr key={con.id} id="row">
                <td><span id="pid">{con.id}</span></td>
                <td>{con.name}</td>
                <td>{con.date}</td>
                <td>{con.diagnosis}</td>
                <td>{con.prescription}</td>
                <td>{con.notes}</td>
                <td id="actions">
                  <button
                    id="more"
                    className="btn-icon"
                    title="View Consultation"
                    onClick={() => navigate(`/SuperDoctor/Viewconsultation/${con.id}`)}
                  >
                    <FaEye />
                  </button>

                  <button
                    className="edit-btn"
                    title="Modify Consultation"
                    onClick={() => navigate(`/SuperDoctor/Modifyconsultation/${con.id}`)}
                  >
                    <FaEdit />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="dashtop" style={{ marginTop: "25px" }}>
          <HashLink to="/SuperDoctor/Managepatients">
            <BackButton />
          </HashLink>

          <HashLink to="/SuperDoctor/Addconsultation">
            <button id="add">➕ Add Consultation</button>
          </HashLink>
        </div>
      </div>
    </Layout>
  );
}

export default Consultation;
