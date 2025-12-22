import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { FaUserEdit, FaEye, FaEyeSlash } from "react-icons/fa";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function EditProfile() {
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

  // Fetch admin info on mount
  useEffect(() => {
    async function fetchAdmin() {
      try {
        const res = await axios.get(
          "http://localhost/medicalapp/Backend/SuperAdmin/get_profile.php",
          { withCredentials: true }
        );
        if (res.data.success) {
          setForm((prev) => ({
            ...prev,
            name: res.data.admin.name,
            email: res.data.admin.email,
            phone: res.data.admin.phone,
            hospital: res.data.admin.hospital,
          }));
        } else {
          alert("Failed to fetch admin info");
        }
      } catch (err) {
        console.error(err);
        alert("Server error while fetching admin info");
      }
    }
    fetchAdmin();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const validateForm = () => {
    if (!form.name.trim()) { alert("Full name cannot be empty."); return false; }
    if (!/^[A-Za-z\s]+$/.test(form.name)) { alert("Full name cannot contain numbers or symbols."); return false; }
    if (!form.email.trim()) { alert("Email cannot be empty."); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { alert("Please enter a valid email address."); return false; }
    if (!form.phone.trim()) { alert("Phone number cannot be empty."); return false; }
    if (!/^[0-9+\s-]{6,}$/.test(form.phone)) { alert("Please enter a valid phone number."); return false; }
    if (!form.hospital.trim()) { alert("Hospital name cannot be empty."); return false; }
    if (!form.password.trim()) { alert("Current password cannot be empty."); return false; }
    if (form.password.length < 6) { alert("Current password must be at least 6 characters."); return false; }
    if (!form.newPassword.trim()) { alert("New password cannot be empty."); return false; }
    if (form.newPassword.length < 6) { alert("New password must be at least 6 characters."); return false; }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const res = await axios.post(
        "http://localhost/medicalapp/Backend/SuperAdmin/update_profile.php",
        form,
        { withCredentials: true }
      );

      if (res.data.success) {
        alert("Profile updated successfully!");
      } else {
        alert("Error: " + (res.data.error || "Unknown error"));
      }
    } catch (err) {
      console.error(err);
      alert("Server error while updating profile.");
    }
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Profile" username="Super Admin" />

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
              <input type="text" name="name" value={form.name} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" name="phone" value={form.phone} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Hospital</label>
              <input type="text" name="hospital" value={form.hospital} onChange={handleChange} />
            </div>

            <div className="form-group password-group">
              <label>Current Password</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                />
                <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            <div className="form-group password-group">
              <label>New Password</label>
              <div className="password-wrapper">
                <input
                  type={showNewPassword ? "text" : "password"}
                  name="newPassword"
                  value={form.newPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                />
                <span className="eye-icon" onClick={() => setShowNewPassword(!showNewPassword)}>
                  {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            <div id="confirm">
              <HashLink to="/super-admin/profile"><BackButton /></HashLink>
              <SaveButton onClick={handleSubmit} />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default EditProfile;
