import React, { useEffect, useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { FaUser, FaEnvelope, FaPhoneAlt, FaHospitalAlt, FaEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Profile() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    hospital: "",
    profilePic: "",
  });

  useEffect(() => {
    // Fetch admin info from backend
    axios.get("http://localhost/medicalapp/Backend/SuperAdmin/get_profile.php", { withCredentials: true })
      .then((res) => {
        if (res.data.success) {
          setAdmin(res.data.admin);
        } else {
          alert("Failed to fetch admin info");
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Server error while fetching admin info");
      });
  }, []);

  return (
    <Layout role="superadmin">
      <Navbar title="Profile" username={admin.name || "Super Admin"} />

      <div className="dashboard-container">
        <div className="profile-page">
          <div className="profile-card">
            <div className="profile-header">
              <img
                src={admin.profilePic || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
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
                onClick={() => navigate("/super-admin/edit-profile", { state: { admin } })}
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

export default Profile;
