import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { FaEnvelope, FaPhoneAlt, FaHospitalAlt, FaEdit } from "react-icons/fa";

function ProfileD() {
  const navigate = useNavigate();
  const [superdoctor, setsuperdoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  // FIX: Use "superdoctor" to match Sidebar.jsx exactly
  const SIDEBAR_ROLE = "superdoctor";

  useEffect(() => {
    axios.get("http://localhost/Backend/SuperDoctor/Profile.php", { withCredentials: true })
      .then(res => {
        if (res.data.success) {
          setsuperdoctor(res.data.data);
        } else {
          navigate("/Access/Login");
        }
      })
      .catch(err => console.error("Profile Fetch Error:", err))
      .finally(() => setLoading(false));
  }, [navigate]);

  return (
    <Layout role={SIDEBAR_ROLE}>
      <Navbar title="Profile" username={superdoctor ? superdoctor.name : "mohamed hammouche"} />
      <div className="dashboard-container">
        {loading ? (
          <div style={{ padding: "50px", textAlign: "center" }}>Loading Profile...</div>
        ) : superdoctor ? (
          <div className="profile-page">
            <div className="profile-card">
              <div className="profile-header">
                <img
                  src={superdoctor.profilePic || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                  alt="Avatar"
                  className="profile-avatar"
                />
                <h2 className="profile-name">{superdoctor.name}</h2>
                <p className="profile-role">{superdoctor.role}</p>
              </div>
              <div className="profile-info">
                <div className="info-row"><FaEnvelope /> <span>{superdoctor.email}</span></div>
                <div className="info-row"><FaPhoneAlt /> <span>{superdoctor.phone}</span></div>
                <div className="info-row"><FaHospitalAlt /> <span>{superdoctor.hospital || "cabinet 1"}</span></div>
              </div>
              <div className="profile-button">
                <button className="edit-btn" onClick={() => navigate(`/SuperDoctor/edit-profile/${superdoctor.id}`)}>
                  <FaEdit /> Edit Profile
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "20px" }}>No profile data found.</div>
        )}
      </div>
    </Layout>
  );
}

export default ProfileD;