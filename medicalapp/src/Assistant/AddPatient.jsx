import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { SaveButton, CancelButton } from "../components/buttons";

function AddPatient() {
  const navigate = useNavigate();
  const [patient, setPatient] = useState({
    name: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    address: "",
    birthdate: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPatient({ ...patient, [name]: value });
  };

  const validateName = (name) => /^[A-Za-z\s]+$/.test(name);
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone) => /^[0-9+\-\s]{7,15}$/.test(phone);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, lastName, email, phoneNumber, birthdate, password } = patient;

    if (!name || !lastName || !email || !phoneNumber || !birthdate || !password) {
      return alert("Please fill all required fields.");
    }

    if (!validateName(name) || !validateName(lastName)) {
      return alert("Name and Last Name can only contain letters and spaces.");
    }

    if (!validateEmail(email)) {
      return alert("Invalid email address.");
    }

    if (!validatePhone(phoneNumber)) {
      return alert("Invalid phone number. Use digits, +, -, and spaces (7-15 characters).");
    }

    if (password.length < 6) {
      return alert("Password must be at least 6 characters long.");
    }

    alert("Patient added successfully!");
    console.log("New Patient:", patient);
    navigate("/assistant/patients");
  };

  const handleCancel = () => {
    navigate("/assistant/patients");
  };

  return (
    <Layout role="assistant">
      <Navbar title="Add New Patient" username="Assistant" />
      <div className="dashboard-container">
        <h2 className="page-title">Add New Patient</h2>
        <form className="patient-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={patient.name}
              onChange={handleChange}
              placeholder="Enter patient's first name"
            />
          </div>

          <div className="form-group">
            <label>Last Name *</label>
            <input
              type="text"
              name="lastName"
              value={patient.lastName}
              onChange={handleChange}
              placeholder="Enter patient's last name"
            />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={patient.email}
              onChange={handleChange}
              placeholder="Enter patient's email"
            />
          </div>

          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phoneNumber"
              value={patient.phoneNumber}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={patient.address}
              onChange={handleChange}
              placeholder="Enter patient's address"
            />
          </div>

          <div className="form-group">
            <label>Birthdate *</label>
            <input
              type="date"
              name="birthdate"
              value={patient.birthdate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Password *</label>
            <input
              type="password"
              name="password"
              value={patient.password}
              onChange={handleChange}
              placeholder="Create password for patient"
            />
          </div>

          <div className="form-button-center">
            <CancelButton onClick={handleCancel} />
            <SaveButton type="submit" text="Save" />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default AddPatient;
