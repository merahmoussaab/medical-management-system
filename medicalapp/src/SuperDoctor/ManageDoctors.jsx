import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { FaTrash, FaEdit, FaStar, FaPlus } from "react-icons/fa";
import axios from "axios";
import "../main.css";
import "./ManageDoctors.css";

function ManageDoctors() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost/Backend/SuperDoctor/get_doctors.php", {
          withCredentials: true,
        });

        if (res.data.success) {
          const docs = (res.data.doctors || []).map(doc => ({
            ...doc,
            id: doc.id || doc.doctor_id
          }));
          setDoctors(docs);
        } else {
          alert("Failed to load: " + res.data.error);
        }
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return doctors.filter((doc) =>
      (doc.name || doc.fullname || "").toLowerCase().includes(s) ||
      (doc.specialty || "").toLowerCase().includes(s) ||
      (doc.cabinet_name || "").toLowerCase().includes(s) ||
      (doc.email || "").toLowerCase().includes(s)
    );
  }, [doctors, search]);

  const handleDelete = async (id, name) => {
    if (!id) return alert("Doctor ID is missing.");
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) return;

    try {
      const res = await axios.post(
        "http://localhost/Backend/SuperDoctor/delete_doctor.php",
        { id },
        { withCredentials: true }
      );
      if (res.data.success) {
        setDoctors(prev => prev.filter(d => d.id !== id));
      } else {
        alert(res.data.error || "Failed to delete doctor");
      }
    } catch (err) {
      alert("Server error while deleting");
    }
  };

  if (loading) return (
    <Layout role="superdoctor">
      <Navbar title="Doctors Management" />
      <div className="dashboard-container"><p>Loading doctors...</p></div>
    </Layout>
  );

  return (
    <Layout role="superdoctor">
      <Navbar title="Doctors Management" username="SuperDoctor" />

      <div className="dashboard-container">
        <div className="dashboard-DA">
          <h2 className="page-title">Doctors Management</h2>
          <div className="top-actions">
            <button className="btn btn-add" onClick={() => navigate("/SuperDoctor/add-doctor")}>
              <FaPlus className="btn-icon" /> Add New Doctor
            </button>
          </div>
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Search by name, specialty, cabinet..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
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
                <tr key={doc.id || index}>
                  <td>{index + 1}</td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span>{doc.name || doc.fullname}</span>
                      {doc.is_super && (
                        <FaStar
                          title="Cabinet Manager"
                          style={{ color: "#f1c40f", fontSize: "0.9rem", flexShrink: 0 }}
                        />
                      )}
                    </div>
                  </td>

                  <td>{doc.email}</td>
                  <td>{doc.phone || doc.pn}</td>
                  <td>{doc.specialty}</td>

                  <td>
                    <span>
                      {doc.cabinet_name || "Unassigned"}
                    </span>
                  </td>

                  <td>{doc.experience} years</td>

                  <td className="actions" style={{ textAlign: "center" }}>
                    <button className="edit-btn" onClick={() => navigate(`/SuperDoctor/edit-doctor/${doc.id}`, { state: { doctor: doc } })}>
                      <FaEdit />
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(doc.id, doc.name || doc.fullname)}>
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