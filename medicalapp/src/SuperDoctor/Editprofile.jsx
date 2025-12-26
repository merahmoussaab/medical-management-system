import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { FaUserEdit, FaEye, FaEyeSlash } from "react-icons/fa";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function EditProfileSD() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "", // Required for verification
    newPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  useEffect(() => {
    async function fetchSuperdoctor() {
      try {
        const res = await axios.get("http://localhost/Backend/SuperDoctor/EditProfile.php", { withCredentials: true });
        if (res.data.success) {
          const userData = res.data.superdoctor;
          setForm((prev) => ({
            ...prev,
            name: userData.name || "",
            email: userData.email || "",
            phone: userData.phone || "",
          }));
        }
      } catch (err) {
        console.error("Fetch Error:", err);
      }
    }
    fetchSuperdoctor();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!form.password) {
      alert("Please enter your current password to save changes.");
      return;
    }

    try {
      const res = await axios.post("http://localhost/Backend/SuperDoctor/EditProfile.php", form, { withCredentials: true });
      if (res.data.success) {
        alert("Profile updated successfully!");
        navigate("/SuperDoctor/profile");
      } else {
        alert(res.data.error || "Update failed.");
      }
    } catch (err) {
      alert("Server error.");
    }
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Edit Profile" username={form.name || "Super Doctor"} />
      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title"><FaUserEdit /> Edit Profile</h2>
          <form className="edit-form" onSubmit={handleSubmit}>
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

            {/* Hospital field removed here */}

            <div className="form-group password-group">
              <label>Current Password (Required to save)</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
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
                />
                <span className="eye-icon" onClick={() => setShowNewPassword(!showNewPassword)}>
                  {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            <div className="form-button">
              <SaveButton type="submit" />
              <HashLink to="/SuperDoctor/profile"><BackButton /></HashLink>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default EditProfileSD;