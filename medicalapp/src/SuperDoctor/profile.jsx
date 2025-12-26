import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { FaEnvelope, FaPhoneAlt, FaHospitalAlt, FaEdit } from "react-icons/fa";

function ProfileD() {
  const navigate = useNavigate();
  const [superdoctor, setsuperdoctor] = useState(null);

  useEffect(() => {
    axios.get("http://localhost/Backend/SuperDoctor/Profile.php", { withCredentials: true })
      .then(res => { if (res.data.success) setsuperdoctor(res.data.data); })
      .catch(err => console.error(err));
  }, []);

  if (!superdoctor) return <Layout role="SuperDoctor"><div>Loading...</div></Layout>;

  return (
    <Layout role="SuperDoctor">
      <Navbar title="Profile" username={superdoctor.name} />
      <div className="dashboard-container">
        <div className="profile-page">
          <div className="profile-card">
            <div className="profile-header">
              <img src={superdoctor.profilePic} alt="Avatar" className="profile-avatar" />
              <h2 className="profile-name">{superdoctor.name}</h2>
              <p className="profile-role">{superdoctor.role}</p>
            </div>
            <div className="profile-info">
              <div className="info-row"><FaEnvelope /> <span>{superdoctor.email}</span></div>
              <div className="info-row"><FaPhoneAlt /> <span>{superdoctor.phone}</span></div>
              <div className="info-row"><FaHospitalAlt /> <span>{superdoctor.hospital || "No Cabinet"}</span></div>
            </div>
            <div className="profile-button">
          
              <button className="edit-btn" onClick={() => navigate(`/SuperDoctor/edit-profile/${superdoctor.id}`)}>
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