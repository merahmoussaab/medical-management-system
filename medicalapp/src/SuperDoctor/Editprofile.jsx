import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "../SuperAdmin/superadmin.css";
import { FaUserEdit, FaEye, FaEyeSlash } from "react-icons/fa";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function EditProfile() {
  const [form, setForm] = useState({
    name: "SDr Mohammed",
    email: "Mohamed@hospital.com",
    phone: "+213 555 789 123",
    hospital: "ESST Hospital",
    password: "",
    newPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const validateName = (name) => /^[A-Za-z\s'-]+$/.test(name);
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone) => /^[+0-9\s]{10,20}$/.test(phone);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = e.target;
    const name = formData.name.value.trim();
    const email = formData.email.value.trim();
    const phone = formData.phone.value.trim();
    const hospital = formData.hospital.value.trim();
    const password = formData.password.value.trim();
    const newPassword = formData.newPassword.value.trim();

    if (!name || !email || !phone || !hospital) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!validateName(name)) {
      alert("Name can only contain letters, spaces, hyphens, or apostrophes.");
      return;
    }

    if (!validateEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!validatePhone(phone)) {
      alert("Please enter a valid phone number (digits, spaces, + allowed).");
      return;
    }

    alert("Profile updated successfully!");
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Edit Profile" username="SDr Mohammed" />

      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">
            <FaUserEdit /> Edit Profile
          </h2>

          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" defaultValue={form.name} />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" defaultValue={form.email} />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" name="phone" defaultValue={form.phone} />
            </div>

            <div className="form-group">
              <label>Hospital</label>
              <input type="text" name="hospital" defaultValue={form.hospital} />
            </div>

            <div className="form-group password-group">
              <label>Current Password</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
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
                  placeholder="••••••••"
                />
                <span className="eye-icon" onClick={() => setShowNewPassword(!showNewPassword)}>
                  {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            <div id="confirm">
              <HashLink to="/SuperDoctor/profile">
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

export default EditProfile;
