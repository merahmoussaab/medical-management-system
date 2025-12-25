import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { FaUserEdit, FaEye, FaEyeSlash } from "react-icons/fa";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "./superadmin.css";

function EditProfile() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    hospital: "",
    password: "",
    newPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  useEffect(() => {
    async function fetchAdmin() {
      try {
        const res = await axios.get("http://localhost/Backend/SuperAdmin/get_profile.php", { withCredentials: true });
        if (res.data.success) {
          setForm((prev) => ({
            ...prev,
            name: res.data.admin.name,
            email: res.data.admin.email,
            phone: res.data.admin.phone,
            hospital: res.data.admin.hospital,
          }));
        }
      } catch (err) {
        console.error("Fetch Error:", err);
      }
    }
    fetchAdmin();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple Validation
    if (!form.password) {
      alert("Please enter your current password to confirm changes.");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost/Backend/SuperAdmin/update_profile.php",
        form,
        { withCredentials: true }
      );

      if (res.data.success) {
        alert("Profile updated successfully!");
        navigate("/super-admin/profile"); // Redirect back to profile view
      } else {
        alert(res.data.error || "Update failed.");
      }
    } catch (err) {
      alert("Server error while updating profile.");
    }
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Profile" username={form.name || "Super Admin"} />

      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title"><FaUserEdit /> Edit Profile</h2>

          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="profile-preview-container">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="Profile"
                className="profile-avatar"
              />
            </div>

            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" name="phone" value={form.phone} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Hospital</label>
              <input type="text" name="hospital" value={form.hospital} onChange={handleChange} />
            </div>

            <div className="form-group password-group">
              <label>Current Password (Required to save)</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Confirm current password"
                  required
                />
                <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            <div className="form-group password-group">
              <label>New Password (Optional)</label>
              <div className="password-wrapper">
                <input
                  type={showNewPassword ? "text" : "password"}
                  name="newPassword"
                  value={form.newPassword}
                  onChange={handleChange}
                  placeholder="Leave blank to keep current"
                />
                <span className="eye-icon" onClick={() => setShowNewPassword(!showNewPassword)}>
                  {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            <div className="form-button">
              <SaveButton onClick={handleSubmit} />
              <HashLink to="/super-admin/profile"><BackButton /></HashLink>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default EditProfile;