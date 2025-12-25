import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { FaEnvelope, FaPhoneAlt, FaHospitalAlt, FaEdit } from "react-icons/fa";

function ProfileD() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    axios.get("http://localhost/Backend/Doctor/Profile.php", { withCredentials: true })
      .then(res => { if (res.data.success) setAdmin(res.data.data); })
      .catch(err => console.error(err));
  }, []);

  if (!admin) return <Layout role="doctor"><div>Loading...</div></Layout>;

  return (
    <Layout role="doctor">
      <Navbar title="Profile" username={admin.name} />
      <div className="dashboard-container">
        <div className="profile-page">
          <div className="profile-card">
            <div className="profile-header">
              <img src={admin.profilePic} alt="Avatar" className="profile-avatar" />
              <h2 className="profile-name">{admin.name}</h2>
              <p className="profile-role">{admin.role}</p>
            </div>
            <div className="profile-info">
              <div className="info-row"><FaEnvelope /> <span>{admin.email}</span></div>
              <div className="info-row"><FaPhoneAlt /> <span>{admin.phone}</span></div>
              <div className="info-row"><FaHospitalAlt /> <span>{admin.hospital || "No Cabinet"}</span></div>
            </div>
            <div className="profile-button">
              {/* Correct dynamic navigation */}
              <button className="edit-btn" onClick={() => navigate(`/Doctor/edit-profile/${admin.id}`)}>
                <FaEdit /> Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
export default ProfileD;