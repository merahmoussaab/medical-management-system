import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "../SuperAdmin/superadmin.css";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function AddAssistant() {

<<<<<<< HEAD
  
=======
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhoneNumber = (phone) => /^[0-9]{10,15}$/.test(phone);
  const validateName = (name) => /^[A-Za-z\s'-]+$/.test(name);

>>>>>>> 48adaf35550c8cb443bcb57ac5e5ea0b3ad245ca
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const password = form.password.value.trim();

    if (!name || !email || !phone || !password) {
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

    if (!validatePhoneNumber(phone)) {
      alert("Please enter a valid phone number (10-15 digits).");
      return;
    }

    alert("Assistant added successfully!");
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Add Assistant" username="Dr. Mohamed" />

      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Add Assistant</h2>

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
              <input type="tel" name="phone" />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" />
            </div>

            <div className="form-button">
              <HashLink to="/SuperDoctor/ManageAssistants">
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

export default AddAssistant;
