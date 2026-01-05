import React, { useEffect, useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { FaTrash, FaEdit, FaPlus, FaCalendarAlt, FaStethoscope, FaEye, FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./managepatients.css";

function ManagePatients() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchPatients = async () => {
    try {
      const res = await axios.get("http://localhost/Backend/Doctor/Managepatients.php");

      if (res.data && res.data.patients) {
        setPatients(res.data.patients);
        localStorage.setItem("cabinets_list", JSON.stringify(res.data.cabinets));
      }
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const filteredPatients = patients.filter((p) => {
    const search = searchTerm.trim().toLowerCase();
    if (!search) return true;

    const fullName = `${p.name} ${p.last_name}`.toLowerCase();
    const email = (p.email || "").toLowerCase();
    const phone = (p.pn || "").toLowerCase();

    return fullName.includes(search) || email.includes(search) || phone.includes(search);
  });

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;
    try {
      const res = await axios.post("http://localhost/Backend/Doctor/DeletePatient.php", { id });
      if (res.data.success) {
        alert("✅ Patient deleted successfully!");
        setPatients(patients.filter((p) => p.id !== id));
      }
    } catch (err) {
      console.error("Delete Error:", err);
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

        <div className="search-bar-container" style={{ margin: "20px 0", position: "relative" }}>
          <FaSearch style={{ position: "absolute", left: "15px", top: "12px", color: "#888" }} />
          <input
            type="text"
            placeholder="Search patient by name, email, or phone..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 10px 10px 40px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              fontSize: "16px"
            }}
          />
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
            {filteredPatients.length > 0 ? (
              filteredPatients.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{p.last_name}</td>
                  <td>{p.email}</td>
                  <td>{p.pn}</td>
                  <td id="actions">
                    <button 
                      onClick={() => navigate(`/Doctor/Appointment/${p.id}`)} 
                      title="Schedule"
                    >
                      <FaCalendarAlt />
                    </button>
                    
                    <button 
                      onClick={() => navigate(`/Doctor/Consultations/${p.id}`)} 
                      title="Consult"
                    >
                      <FaStethoscope />
                    </button>
                    
                    <button 
                      onClick={() => navigate(`/Doctor/ViewMedicalRecords/${p.id}`)} 
                      title="Records"
                    >
                      <FaEye />
                    </button>
                    
                    <button 
                      onClick={() => navigate(`/Doctor/Modifypatient/${p.id}`)} 
                      title="Edit"
                    >
                      <FaEdit />
                    </button>
                    
                    <button 
                      onClick={() => handleDelete(p.id)} 
                      style={{ color: "red" }} 
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", padding: "30px", color: "#777" }}>
                  {searchTerm ? `No results found for "${searchTerm}"` : "No patients found"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ManagePatients;