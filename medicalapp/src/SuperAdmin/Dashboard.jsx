import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { FaEdit, FaHospital } from "react-icons/fa";
import { SaveButton } from "../components/buttons";
import "../main.css";
import "./superadmin.css";

function SuperAdminDashboard() {
  const [cabinets, setCabinets] = useState([]);
  const [selectedCabinet, setSelectedCabinet] = useState("");
  const [limits, setLimits] = useState({ doctor: 10, assistant: 10 });
  const [isEditing, setIsEditing] = useState(false);

  // 1. Fetch cabinets list
  useEffect(() => {
    axios.get("http://localhost/Backend/SuperAdmin/stats.php")
      .then(res => {
        if (res.data.success) {
          setCabinets(res.data.cabinets);
          if (res.data.cabinets.length > 0) {
            setSelectedCabinet(res.data.cabinets[0].cabinet_id);
          }
        }
      })
      .catch(() => console.error("Failed to load cabinets"));
  }, []);

  // 2. Fetch limits for the selected cabinet
  useEffect(() => {
    if (selectedCabinet) {
      axios.get(`http://localhost/Backend/SuperAdmin/stats.php?cabinet_id=${selectedCabinet}`)
        .then(res => {
          if (res.data.success) {
            setLimits(res.data.limits);
          }
        });
    }
  }, [selectedCabinet]);

  const handleSave = () => {
    axios.post("http://localhost/Backend/SuperAdmin/stats.php", {
      cabinet_id: selectedCabinet,
      doctor: limits.doctor,
      assistant: limits.assistant
    }).then(res => {
      if (res.data.success) {
        setIsEditing(false);
        alert("Cabinet limits updated successfully!");
      } else {
        alert("Error: " + res.data.error);
      }
    }).catch(err => {
      alert("Server error. Check your connection.");
    });
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Cabinet Management" username="Super Admin" />
      <div className="dashboard-container">

        <div className="cabinet-selector" style={{ marginBottom: '20px' }}>
          <label style={{ fontWeight: 'bold' }}><FaHospital /> Select Cabinet: </label>
          <select
            value={selectedCabinet}
            onChange={(e) => setSelectedCabinet(e.target.value)}
            disabled={isEditing}
            className="cabinet-dropdown"
          >
            {cabinets.map(cab => (
              <option key={cab.cabinet_id} value={cab.cabinet_id}>
                {cab.cabinet_name}
              </option>
            ))}
          </select>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <p>Max Doctors Limit</p>
            {isEditing ? (
              <input
                type="number"
                value={limits.doctor}
                onChange={(e) => setLimits({ ...limits, doctor: Number(e.target.value) })}
                className="edit-input"
              />
            ) : <h2>{limits.doctor}</h2>}
          </div>

          <div className="stat-card">
            <p>Max Assistants Limit</p>
            {isEditing ? (
              <input
                type="number"
                value={limits.assistant}
                onChange={(e) => setLimits({ ...limits, assistant: Number(e.target.value) })}
                className="edit-input"
              />
            ) : <h2>{limits.assistant}</h2>}
          </div>
        </div>

        <div className="edit-buttons" style={{ marginTop: '20px' }}>
          {isEditing ? (
            <div style={{ display: 'flex', gap: '10px' }}>
              <SaveButton onClick={handleSave} />
              <button className="btn-back" onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
          ) : (
            <button className="btn-edit" onClick={() => setIsEditing(true)}>
              <FaEdit /> Edit Cabinet Limits
            </button>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default SuperAdminDashboard;