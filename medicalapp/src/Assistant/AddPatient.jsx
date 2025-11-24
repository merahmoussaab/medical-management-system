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

  const handleSubmit = (e) => {
    e.preventDefault();
    form = e.target;
    const name = form.name.value.trim();
    const lastName = form.lastName.value.trim();
    const email = form.email.value.trim();
    const phoneNumber = form.phoneNumber.value.trim();
    const birthdate = form.birthdate.value.trim();
    const password = form.password.value.trim();
    
    if (!name || !lastName || !phoneNumber || !birthdate || !password) {
      return alert("Please fill all required fields.");
    }
    if (!email.includes("@")) {
      return alert("Invalid email address.");
    }
    alert("Patient added successfully!");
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
              required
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
              required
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
              required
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
              required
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
              required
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
              required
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
