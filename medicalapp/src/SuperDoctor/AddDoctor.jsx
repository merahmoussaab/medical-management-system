import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "../SuperAdmin/superadmin.css";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import axios from "axios";

function AddDoctor() {
  const [loading, setLoading] = useState(false);

  const validateName = (name) => /^[A-Za-z\s'-]+$/.test(name);
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhoneNumber = (phone) => /^[0-9]{10,15}$/.test(phone);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const specialization = form.specialization.value.trim();
    const experience = form.experience.value.trim();
    const password = form.password.value.trim();

    // Frontend validation
    if (!name || !email || !phone || !specialization || !experience || !password) {
      return alert("Please fill in all required fields.");
    }
    if (!validateName(name)) return alert("Invalid name.");
    if (!validateEmail(email)) return alert("Invalid email.");
    if (!validatePhoneNumber(phone)) return alert("Invalid phone number.");
    if (isNaN(experience) || Number(experience) < 0) return alert("Invalid experience.");

    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost/Backend/SuperDoctor/AddDoctor.php",
        { name, email, phone, specialization, experience, password }
      );

      const data = response.data;

      if (data.success) {
        alert("Doctor added successfully!");
        form.reset();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Network or server error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Add Doctor" username="Dr. Mohamed" />
      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Add Doctor</h2>

          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" name="phone" />
            </div>

            <div className="form-group">
              <label>Specialization</label>
              <input type="text" name="specialization" />
            </div>

            <div className="form-group">
              <label>Years of Experience</label>
              <input type="number" name="experience" />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" />
            </div>

            <div className="form-button">
              <HashLink to="/SuperDoctor/ManageDoctors">
                <BackButton />
              </HashLink>
              <SaveButton type="submit" disabled={loading} />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddDoctor;
