import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "../SuperAdmin/superadmin.css";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";


function AddDoctor() {

  const validateName = (name) => /^[A-Za-z\s'-]+$/.test(name);
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhoneNumber = (phone) => /^[0-9]{10,15}$/.test(phone);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const specialization = form.specialization.value.trim();
    const experience = form.experience.value.trim();
    const password = form.password.value.trim();

    // Required fields check
    if (!name || !email || !phone || !specialization || !experience || !password) {
      alert("Please fill in all required fields.");
      return;
    }

    // Name validation
    if (!validateName(name)) {
      alert("Name can only contain letters, spaces, hyphens, or apostrophes.");
      return;
    }

    // Email validation
    if (!validateEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Phone validation
    if (!validatePhoneNumber(phone)) {
      alert("Please enter a valid phone number (10-15 digits).");
      return;
    }

    // Experience validation
    if (isNaN(experience) || Number(experience) < 0) {
      alert("Please enter a valid number of years of experience.");
      return;
    }

    alert("Doctor added successfully!");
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
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddDoctor;
