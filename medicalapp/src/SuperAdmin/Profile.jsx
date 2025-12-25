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
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Super Administrator",
    hospital: "",
    profilePic: "",
  });

  useEffect(() => {
    setLoading(true); // Ensure loading starts as true
    axios.get("http://localhost/Backend/SuperAdmin/get_profile.php", { withCredentials: true })
      .then((res) => {
        if (res.data.success) {
          setAdmin(res.data.admin);
        } else {
          console.error("PHP Error:", res.data.error);
          alert(res.data.error || "Failed to fetch admin info");
        }
      })
      .catch((err) => {
        console.error("Request Error:", err);
        alert("Server error: Check if your PHP server is running.");
      })
      .finally(() => {
        // This runs no matter what, stopping the "Loading profile..." loop
        setLoading(false);
      });
  }, []);

  return (
    <Layout role="superadmin">
      <Navbar title="Profile" username={admin.name || "Super Admin"} />

      <div className="dashboard-container">
        <div className="profile-page">
          <div className="profile-card">
            {loading ? (
              <p style={{ textAlign: "center", padding: "20px" }}>Loading profile...</p>
            ) : (
              <>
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
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Profile;