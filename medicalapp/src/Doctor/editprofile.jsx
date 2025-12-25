import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { FaUserEdit, FaEye, FaEyeSlash } from "react-icons/fa";
import { BackButton, SaveButton } from "../components/buttons";

function Editprofile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", newPassword: "" });

  useEffect(() => {
    axios.get("http://localhost/Backend/Doctor/Profile.php", { withCredentials: true })
      .then(res => {
        if (res.data.success) {
          const d = res.data.data;
          setForm(prev => ({ ...prev, name: d.name, email: d.email, phone: d.phone }));
        }
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost/Backend/Doctor/EditProfile.php", { ...form, id }, { withCredentials: true });
      if (res.data.success) {
        alert("✅ Profile Updated!");
        navigate("/Doctor/Profile");
      } else {
        alert("❌ " + res.data.error);
      }
    } catch (err) {
      alert("Server error.");
    }
  };

  return (
    <Layout role="doctor">
      <Navbar title="Edit Profile" username={form.name} />
      <div className="dashboard-container">
        <div className="edit-profile-card">
          {/* Removed the ID from the title as requested */}
          <h2 className="edit-title"><FaUserEdit /> Edit Profile</h2>

          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            </div>

            {/* Password with Eye inside the typing area */}
            <div className="form-group">
              <label>Current Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  className="password-field"
                />
                <span className="password-toggle-icon" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            <div className="form-group">
              <label>New Password (Leave blank to keep current)</label>
              <div className="password-input-wrapper">
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={form.newPassword}
                  onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
                  className="password-field"
                />
                <span className="password-toggle-icon" onClick={() => setShowNewPassword(!showNewPassword)}>
                  {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            <div id="confirm">
              <BackButton onClick={() => navigate(-1)} />
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default Editprofile;