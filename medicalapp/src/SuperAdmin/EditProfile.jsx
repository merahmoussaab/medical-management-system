import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { FaUserEdit, FaEye, FaEyeSlash } from "react-icons/fa";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function EditProfile() {
  const [form, setForm] = useState({
    name: "Rahim Arab",
    email: "admin@hospital.com",
    phone: "+213 555 789 123",
    hospital: "ESST Hospital",
    password: "",
    newPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const validateForm = () => {
  if (!form.name.trim()) {
    alert("Full name cannot be empty.");
    return false;
  }

  if (!/^[A-Za-z\s]+$/.test(form.name)) {
    alert("Full name cannot contain numbers or symbols.");
    return false;
  }

  if (!form.email.trim()) {
    alert("Email cannot be empty.");
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(form.email)) {
    alert("Please enter a valid email address.");
    return false;
  }

  if (!form.phone.trim()) {
    alert("Phone number cannot be empty.");
    return false;
  }

  const phoneRegex = /^[0-9+\s-]{6,}$/;
  if (!phoneRegex.test(form.phone)) {
    alert("Please enter a valid phone number.");
    return false;
  }

  if (!form.hospital.trim()) {
    alert("Hospital name cannot be empty.");
    return false;
  }

  if (!form.password.trim()) {
    alert("Current password cannot be empty.");
    return false;
  }
  if (form.password.length < 6) {
    alert("Current password must be at least 6 characters.");
    return false;
  }

  if (!form.newPassword.trim()) {
    alert("New password cannot be empty.");
    return false;
  }
  if (form.newPassword.length < 6) {
    alert("New password must be at least 6 characters.");
    return false;
  }

  return true;
};

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert("Profile updated successfully!");
      console.log("Form data:", form);
    }
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Profile" username="Super Admin" />

      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">
            <FaUserEdit /> Edit Profile
          </h2>

          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
              {errors.name && <small className="error-msg">{errors.name}</small>}
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <small className="error-msg">{errors.email}</small>}
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
              {errors.phone && <small className="error-msg">{errors.phone}</small>}
            </div>

            <div className="form-group">
              <label>Hospital</label>
              <input
                type="text"
                name="hospital"
                value={form.hospital}
                onChange={handleChange}
              />
              {errors.hospital && (
                <small className="error-msg">{errors.hospital}</small>
              )}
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
                <span
                  className="eye-icon"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              {errors.password && (
                <small className="error-msg">{errors.password}</small>
              )}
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
                <span
                  className="eye-icon"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              {errors.newPassword && (
                <small className="error-msg">{errors.newPassword}</small>
              )}
            </div>

            <div id="confirm">
              <HashLink to="/super-admin/profile">
                <BackButton />
              </HashLink>
              <SaveButton onClick={handleSubmit} />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default EditProfile;
