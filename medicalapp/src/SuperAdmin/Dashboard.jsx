import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./superadmin.css";
import { FaEdit } from "react-icons/fa";
import { SaveButton } from "../components/buttons";
import axios from "axios";

function SuperAdminDashboard() {
  const [limits, setLimits] = useState({ doctor: 0, assistant: 0 });
  const [editValues, setEditValues] = useState({ doctor: 0, assistant: 0 });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    axios.get("http://localhost/medicalapp/Backend/SuperAdmin/stats.php")
      .then(res => {
        if (res.data.success) {
          setLimits(res.data.limits);
          setEditValues(res.data.limits);
        }
      })
      .catch(() => alert("Failed to fetch limits"));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditValues({ ...editValues, [name]: Number(value) });
  };

  const handleSave = () => {
    axios.post("http://localhost/medicalapp/Backend/SuperAdmin/stats.php", editValues)
      .then(res => {
        if (res.data.success) {
          setLimits(editValues);
          setIsEditing(false);
          alert("Limits updated successfully!");
        } else {
          alert(res.data.error);
        }
      })
      .catch(() => alert("Server error"));
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Super Admin Dashboard" username="Super Admin" />
      <div className="dashboard-container">
        <h2 className="page-title">Hospital Overview</h2>

        <div className="stats-grid">
          <div className="stat-card doctors">
            <p>Doctors (max)</p>
            {isEditing ? (
              <input
                type="number"
                name="doctor"
                value={editValues.doctor}
                onChange={handleChange}
                min="1"
              />
            ) : (
              <h2>{limits.doctor}</h2>
            )}
          </div>

          <div className="stat-card assistants">
            <p>Assistants (max)</p>
            {isEditing ? (
              <input
                type="number"
                name="assistant"
                value={editValues.assistant}
                onChange={handleChange}
                min="1"
              />
            ) : (
              <h2>{limits.assistant}</h2>
            )}
          </div>
        </div>

        <div className="edit-buttons">
          {isEditing ? (
            <SaveButton onClick={handleSave} />
          ) : (
            <button className="btn-edit" onClick={() => setIsEditing(true)}>
              <FaEdit /> Edit Numbers
            </button>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default SuperAdminDashboard;
