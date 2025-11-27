import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { SaveButton, CancelButton } from "../components/buttons";

function EditPatient() {
  const navigate = useNavigate();

  const [patient, setPatient] = useState({
    name: "John",
    lastName: "Doe",
    email: "john.doe@email.com",
    phoneNumber: "123-456-7890",
    address: "123 Main St",
    birthdate: "1990-01-15",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPatient({ ...patient, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, lastName, email, phoneNumber, birthdate } = patient;

    // Validation
    if (!name || !lastName || !phoneNumber || !birthdate) {
      return alert("Please fill all required fields.");
    }

    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) return alert("First name cannot contain numbers or special characters.");
    if (!nameRegex.test(lastName)) return alert("Last name cannot contain numbers or special characters.");

    if (!email.includes("@")) return alert("Invalid email address.");

    const phoneRegex = /^[\d+\-\s]+$/;
    if (!phoneRegex.test(phoneNumber)) return alert("Invalid phone number format.");

    alert("Patient information updated successfully!");
    navigate("/assistant/patients");
  };

  const handleCancel = () => {
    navigate("/assistant/patients");
  };

  return (
    <Layout role="assistant">
      <Navbar title="Modify Patient Information" username="Assistant" />

      <div className="dashboard-container">
        <h2 className="page-title">Modify Patient Information</h2>

        <form className="patient-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={patient.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Last Name *</label>
            <input
              type="text"
              name="lastName"
              value={patient.lastName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={patient.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phoneNumber"
              value={patient.phoneNumber}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={patient.address}
              onChange={handleChange}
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

          <div className="form-button-center">
            <CancelButton onClick={handleCancel} />
            <SaveButton type="submit" text="Save" />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default EditPatient;
