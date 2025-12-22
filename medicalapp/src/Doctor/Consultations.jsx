import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import { FaEye, FaEdit } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import "./managepatients.css";

function Consultation() {
  const navigate = useNavigate();
  const { id } = useParams(); // patient ID from URL
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchConsultations = async () => {
      try {
        let url = "http://localhost/Backend/Doctor/Consultation.php";
        if (id) {
          url += `?patient_id=${id}`;
        }

        const res = await axios.get(url);

        if (!res.data || (Array.isArray(res.data) && res.data.length === 0)) {
          setConsultations([]);
        } else if (res.data.error) {
          setError(res.data.error);
        } else {
          setConsultations(res.data);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load consultations from server.");
      } finally {
        setLoading(false);
      }
    };

    fetchConsultations();
  }, [id]);

  if (loading) return <p style={{ padding: "20px" }}>Loading consultations...</p>;
  if (error) return <p style={{ padding: "20px", color: "red" }}>{error}</p>;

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
              <tr>
                <td colSpan="7">No consultations found</td>
              </tr>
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
                    >
                      <FaEye />
                    </button>
                    <button
                      className="edit-btn"
                      title="Modify Consultation"
                      onClick={() => navigate(`/Doctor/Modifyconsultation/${con.id}`)}
                    >
                      <FaEdit />
                    </button>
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

          {/* Add Consultation button */}
          <HashLink to={id ? `/Doctor/Addconsultation/${id}` : "/Doctor/Addconsultation"}>
            <button id="add">➕ Add Consultation</button>
          </HashLink>
        </div>
      </div>
    </Layout>
  );
}

export default Consultation;
