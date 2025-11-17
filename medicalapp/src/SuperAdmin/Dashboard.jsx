import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./superadmin.css";
import { FaEdit, FaSave, FaUserMd, FaUserNurse, FaUsers } from "react-icons/fa";
import { SaveButton } from "../components/buttons";

function SuperAdminDashboard() {

  const [stats, setStats] = useState({
    doctors: 4,
    patients: 18,
    assistants: 3,
  });

  const [isEditing, setIsEditing] = useState(false);

  const [editValues, setEditValues] = useState(stats);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditValues({ ...editValues, [name]: Number(value) });
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setStats(editValues);
    setIsEditing(false);
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Super Admin Dashboard" username="Super Admin" />

      <div className="dashboard-container">
        <div className="dashboard-DA">
        <h2 className="page-title">Hospital Overview</h2>
      </div>
      
        <div className="stats-grid">

          <div className="stat-card doctors">
            <div className="stat-icon">
              <FaUserMd />
            </div>
            {isEditing ? (
              <input
                type="number"
                name="doctors"
                value={editValues.doctors}
                onChange={handleChange}
                className="stat-input"
                min="1"
              />
            ) : (
              <h2>{stats.doctors}</h2>
            )}
            <p>Doctors</p>
          </div>

          <div className="stat-card patients">
            <div className="stat-icon">
              <FaUsers />
            </div>
              <h2>{stats.patients}</h2>
            <p>Patients</p>
          </div>

          <div className="stat-card assistants">
            <div className="stat-icon">
              <FaUserNurse />
            </div>
            {isEditing ? (
              <input
                type="number"
                name="assistants"
                value={editValues.assistants}
                onChange={handleChange}
                className="stat-input"
                min="1"
              />
            ) : (
              <h2>{stats.assistants}</h2>
            )}
            <p>Assistants</p>
          </div>
        </div>

        <div className="edit-buttons">
          {isEditing ? (
            <SaveButton onClick={handleSave} />
          ) : (
            <button className="btn-edit" onClick={handleEdit}>
              <FaEdit /> Edit Numbers
            </button>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default SuperAdminDashboard;
