import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import { FaEye, FaEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./managepatients.css";

function Consultation() {
  const navigate = useNavigate();
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchConsultations = async () => {
    try {
      const res = await axios.get("http://localhost/Backend/Doctor/Consultation.php");
      setConsultations(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load consultations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConsultations();
  }, []);

  if (loading) return <p>Loading consultations...</p>;

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />

      <div className="dashboard">
        <div className="dashtop">
          <h2 id="title">Consultations</h2>
        </div>

        <div className="search">
          <input type="text" placeholder="Search consultations..." className="search-input" />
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
            {consultations.length === 0 ? (
              <tr><td colSpan="7">No consultations found</td></tr>
            ) : (
              consultations.map((con) => (
                <tr key={con.id} id="row">
                  <td>{con.id}</td>
                  <td>{con.name}</td>
                  <td>{con.date}</td>
                  <td>{con.diagnosis}</td>
                  <td>{con.prescription}</td>
                  <td>{con.notes}</td>
                  <td id="actions">
                    <button
                      className="btn-icon"
                      title="View Consultation"
                      onClick={() => navigate(`/Doctor/Viewconsultation/${con.id}`)}
                    ><FaEye /></button>
                    <button
                      className="edit-btn"
                      title="Modify Consultation"
                      onClick={() => navigate(`/Doctor/Modifyconsultation/${con.id}`)}
                    ><FaEdit /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="dashtop" style={{ marginTop: "25px" }}>
          <HashLink to="/Doctor/Managepatients">
            <BackButton />
          </HashLink>
          <HashLink to="/Doctor/Addconsultation">
            <button id="add">➕ Add Consultation</button>
          </HashLink>
        </div>
      </div>
    </Layout>
  );
}

export default Consultation;
