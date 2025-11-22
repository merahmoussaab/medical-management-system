import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "../SuperAdmin/superadmin.css";
import { FaUserEdit, FaEye, FaEyeSlash } from "react-icons/fa";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function Editprofile() {
  const [form, setForm] = useState({
    name: "Dr Rayan",
    email: "Rayan@hospital.com",
    phone: "+213 555 789 123",
    hospital: "ESST Hospital",
    password: "",
    newPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, phone, hospital, password, newPassword } = form;

    if (!name.trim() || !email.trim() || !phone.trim() || !hospital.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!password.trim()) {
      alert("Please enter your current password.");
      return;
    }

    if (!newPassword.trim()) {
      alert("Please enter a new password.");
      return;
    }

    alert("Profile updated successfully!");
  };

  return (
    <Layout role="doctor">
      <Navbar title="Edit Profile" username="Dr Rayan" />

      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">
            <FaUserEdit /> Edit Profile
          </h2>

          <form className="edit-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter full name"
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email address"
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>

            <div className="form-group">
              <label>Hospital *</label>
              <input
                type="text"
                name="hospital"
                value={form.hospital}
                onChange={handleChange}
                placeholder="Enter hospital name"
              />
            </div>

     
            <div className="form-group password-group">
              <label>Current Password *</label>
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
            </div>

    
            <div className="form-group password-group">
              <label>New Password *</label>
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
            </div>

   
            <div id="confirm">
              <HashLink to="/Doctor/profile">
                <BackButton />
              </HashLink>

      
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default Editprofile;
