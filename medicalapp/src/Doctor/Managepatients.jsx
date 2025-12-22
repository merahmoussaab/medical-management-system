import React, { useEffect, useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { FaTrash, FaEdit, FaPlus, FaCalendarAlt, FaStethoscope, FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./managepatients.css";

function ManagePatient() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);

  // Fetch patients from backend
  const fetchPatients = async () => {
    try {
      const res = await axios.get("http://localhost/Backend/Doctor/Managepatients.php");
      if (Array.isArray(res.data)) setPatients(res.data);
      else setPatients([]);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch patients");
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // Delete patient
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;

    try {
      const res = await axios.post("http://localhost/Backend/Doctor/DeletePatient.php", { id });
      if (res.data.success) {
        alert("✅ Patient deleted successfully!");
        setPatients(patients.filter((p) => p.id !== id));
      } else {
        alert("❌ Error: " + (res.data.error || "Delete failed"));
      }
    } catch (err) {
      console.error(err);
      alert("❌ Failed to delete patient");
    }
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />

      <div className="dashboard">
        <div className="dashtop">
          <h2 id="title">Patients List</h2>
          <HashLink to="/Doctor/Addpatient">
            <button id="add"><FaPlus /> Add New Patient</button>
          </HashLink>
        </div>

        <table className="patienttable">
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.length > 0 ? (
              patients.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{p.last_name}</td>
                  <td>{p.email}</td>
                  <td>{p.pn}</td>
                  <td id="actions">
                    <button onClick={() => navigate(`/Doctor/Appointment/${p.id}`)}><FaCalendarAlt /></button>
                    <button onClick={() => navigate(`/Doctor/Consultations/${p.id}`)}><FaStethoscope /></button>
                    <button onClick={() => navigate(`/Doctor/ViewMedicalRecords/${p.id}`)}><FaEye /></button>
                    <button onClick={() => navigate(`/Doctor/Modifypatient/${p.id}`)}><FaEdit /></button>
                    <button onClick={() => handleDelete(p.id)}><FaTrash /></button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No patients found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ManagePatient;
