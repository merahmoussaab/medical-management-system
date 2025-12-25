import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./superadmin.css";
import { FaTrash, FaEdit, FaStar, FaPlus } from "react-icons/fa";
import axios from "axios";

function ManageDoctors() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch doctors from backend
  useEffect(() => {
    axios
      .get("http://localhost/Backend/SuperAdmin/get_doctors.php", {
        withCredentials: true
      })
      .then((res) => {
        if (res.data.success) {
          const docs = Array.isArray(res.data.doctors) ? res.data.doctors : [];
          setDoctors(docs);
          setFiltered(docs);
        } else {
          alert("Failed to load doctors: " + res.data.error);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch doctors:", err);
        setLoading(false);
      });
  }, []);

  // Search filter
  const handleSearch = (value) => {
    setSearch(value);
    const s = value.toLowerCase();
    const filteredList = doctors.filter((doc) =>
      (doc.name || "").toLowerCase().includes(s) ||
      (doc.specialty || "").toLowerCase().includes(s) ||
      (doc.cabinet_name || "").toLowerCase().includes(s) ||
      (doc.email || "").toLowerCase().includes(s)
    );
    setFiltered(filteredList);
  };

  // Delete doctor
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) return;

    try {
      const res = await axios.post(
        "http://localhost/Backend/SuperAdmin/delete_doctor.php",
        { id },
        { withCredentials: true }
      );

      if (res.data.success) {
        alert(`Doctor "${name}" deleted successfully!`);
        const updated = doctors.filter((d) => d.id !== id);
        setDoctors(updated);
        setFiltered(updated);
      } else {
        alert(res.data.error || "Failed to delete doctor");
      }
    } catch (err) {
      alert("Server error while deleting doctor");
    }
  };

  if (loading) return (
    <Layout role="superadmin">
      <Navbar title="Doctors Management" />
      <div className="dashboard-container"><p>Loading doctors...</p></div>
    </Layout>
  );

  return (
    <Layout role="superadmin">
      <Navbar title="Doctors Management" username="Super Admin" />

      <div className="dashboard-container">
        <div className="dashboard-DA">
          <h2 className="page-title">Doctors Management</h2>
          <div className="top-actions">
            <button className="btn btn-add" onClick={() => navigate("/super-admin/add-doctor")}>
              <FaPlus className="btn-icon" /> Add New Doctor
            </button>
          </div>
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Search by name, specialty, cabinet, or email..."
            className="search-input"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>

        <table className="assistants-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Specialty</th>
              <th>Cabinet</th>
              <th>Experience</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.length > 0 ? (
              filtered.map((doc, index) => (
                <tr key={doc.id}>
                  <td>{index + 1}</td>
                  <td>
                    {doc.name}
                    {/* Only show star if doctor is a Super Doctor AND assigned to a cabinet */}
                    {doc.is_super && doc.cabinet_id && (
                      <FaStar
                        className="super-star"
                        title="Cabinet Manager"
                        style={{ marginLeft: "8px", color: "#f1c40f" }}
                      />
                    )}
                  </td>
                  <td>{doc.email}</td>
                  <td>{doc.phone}</td>
                  <td>{doc.specialty}</td>
                  <td>
                    {doc.cabinet_name ? (
                      <span style={{ color: "#2c3e50", fontWeight: "600" }}>{doc.cabinet_name}</span>
                    ) : (
                      <span style={{ color: "#e74c3c", fontStyle: "italic" }}>Unassigned</span>
                    )}
                  </td>
                  <td>{doc.experience} years</td>
                  <td className="actions">
                    <button className="edit-btn" onClick={() => navigate(`/super-admin/edit-doctor/${doc.id}`, { state: { doctor: doc } })}>
                      <FaEdit />
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(doc.id, doc.name)}>
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="8" style={{ textAlign: "center", padding: "20px" }}>No doctors found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ManageDoctors;