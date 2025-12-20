import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function EditAssistant() {
  const [assistant, setAssistant] = useState({
    firstName: "Sarah",
    lastName: "Lee",
    phone: "123-456-789",
    email: "sarah.lee@hospital.com",
    department: "Cardiology",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAssistant({ ...assistant, [name]: value });
  };

  const isLettersOnly = (text) => /^[A-Za-z\s]+$/.test(text);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone) => {
    const re = /^[0-9+\s-]{7,15}$/;
    return re.test(phone);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!assistant.firstName.trim()) {
      alert("Please enter the first name.");
      return;
    }
    if (!isLettersOnly(assistant.firstName)) {
      alert("First name must contain letters only.");
      return;
    }

    if (!assistant.lastName.trim()) {
      alert("Please enter the last name.");
      return;
    }
    if (!isLettersOnly(assistant.lastName)) {
      alert("Last name must contain letters only.");
      return;
    }

    if (!assistant.email.trim() || !validateEmail(assistant.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!assistant.phone.trim() || !validatePhone(assistant.phone)) {
      alert("Please enter a valid phone number.");
      return;
    }

    if (!assistant.department.trim()) {
      alert("Please enter the department.");
      return;
    }
    if (!isLettersOnly(assistant.department)) {
      alert("Department must contain letters only.");
      return;
    }

    console.log(assistant);
    alert("Assistant information updated successfully!");
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Assistant" username="Super Admin" />

      <div className="dashboard-container">
        <h2 className="page-title">Edit Assistant Details</h2>

        <form className="edit-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>First Name:</label>
            <input
              type="text"
              name="firstName"
              value={assistant.firstName}
              onChange={handleChange}
              placeholder="First Name"
            />
          </div>

          <div className="form-group">
            <label>Last Name:</label>
            <input
              type="text"
              name="lastName"
              value={assistant.lastName}
              onChange={handleChange}
              placeholder="Last Name"
            />
          </div>

          <div className="form-group">
            <label>Phone Number:</label>
            <input
              type="text"
              name="phone"
              value={assistant.phone}
              onChange={handleChange}
              placeholder="Phone Number"
            />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={assistant.email}
              onChange={handleChange}
              placeholder="Email Address"
            />
          </div>

          <div className="form-group">
            <label>Department:</label>
            <input
              type="text"
              name="department"
              value={assistant.department}
              onChange={handleChange}
              placeholder="Department"
            />
          </div>

          <div className="form-button">
            <SaveButton onClick={handleSubmit} />

            <HashLink to="/super-admin/manage-assistants">
              <BackButton />
            </HashLink>
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default EditAssistant;
