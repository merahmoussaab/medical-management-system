import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "../SuperAdmin/superadmin.css";
import { FaUser, FaEnvelope, FaPhoneAlt, FaHospitalAlt, FaEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function ProfileSD() {
  const navigate = useNavigate();

  const admin = {
    name: "SDr Mohammed",
    email: "Mohammed@hospital.com",
    phone: "+213 555 789 123",
    role: "SuperDoctor",
    hospital: "ESST Hospital",
    profilePic: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Profile" username="SDr Mohammed" />

      <div className="dashboard-container">
        <div className="profile-page">
          <div className="profile-card">
            <div className="profile-header">
              <img
                src={admin.profilePic}
                alt="Profile"
                className="profile-avatar"
              />
              <h2 className="profile-name">{admin.name}</h2>
              <p className="profile-role">{admin.role}</p>
            </div>

            <div className="profile-info">
              <div className="info-row">
                <FaEnvelope className="info-icon" />
                <span>{admin.email}</span>
              </div>
              <div className="info-row">
                <FaPhoneAlt className="info-icon" />
                <span>{admin.phone}</span>
              </div>
              <div className="info-row">
                <FaHospitalAlt className="info-icon" />
                <span>{admin.hospital}</span>
              </div>
            </div>

            <div className="profile-button">
              <button
                className="edit-btn"
                onClick={() => navigate("/superdoctor/edit-profile")}
              >
                <FaEdit /> Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ProfileSD;
