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

  // Fetch doctors from backend
  useEffect(() => {
    axios
      .get("http://localhost/medicalapp/Backend/SuperAdmin/get_doctors.php", { withCredentials: true })
      .then((res) => {
        const docs = Array.isArray(res.data.doctors) ? res.data.doctors : [];
        setDoctors(docs);
        setFiltered(docs);
      })
      .catch((err) => console.error("Failed to fetch doctors:", err));
  }, []);

  // Search filter
  const handleSearch = (value) => {
    setSearch(value);
    const s = value.toLowerCase();
    const filteredList = doctors.filter((doc) =>
      (doc.id?.toString() || "").includes(s) ||
      (doc.name || "").toLowerCase().includes(s) ||
      (doc.specialty || "").toLowerCase().includes(s) ||
      (doc.contact || "").toLowerCase().includes(s)
    );
    setFiltered(filteredList);
  };

  // Delete doctor
  const handleDelete = (id, name) => {
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) return;
    axios
      .post("http://localhost/medicalapp/Backend/SuperAdmin/delete_doctor.php", { id }, { withCredentials: true })
      .then(() => {
        const updated = doctors.filter((d) => d.id !== id);
        setDoctors(updated);
        setFiltered(updated);
      })
      .catch((err) => console.error("Failed to delete doctor:", err));
  };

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
            placeholder="Search by ID, name, specialty, or contact..."
            className="search-input"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>

        <table className="assistants-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Specialty</th>
              <th>Contact</th>

              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.length > 0 ? (
              filtered.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.id}</td>
                  <td>
                    {doc.name}
                    {doc.isSuper == 1 && <FaStar className="super-star" title="Super Doctor" style={{ marginLeft: "8px" }} />}
                  </td>
                  <td>{doc.specialty}</td>
                  <td>{doc.contact}</td>

                  <td className="actions">
                    <button
                      className="edit-btn"
                      onClick={() =>
                        navigate(`/super-admin/edit-doctor/${doc.id}`, { state: { doctor: doc } })
                      }
                    >
                      <FaEdit />
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(doc.id, doc.name)}>
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-results">
                  No doctors found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ManageDoctors;
