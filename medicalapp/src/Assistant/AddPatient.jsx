import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton, CancelButton } from "../components/buttons";
import "../main.css";
import "./assistant.css";

function AddPatient() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",      // Matches $data['lastName'] in PHP
    email: "",
    password: "",
    phoneNumber: "",   // Matches $data['phoneNumber'] in PHP
    birthdate: "",     // Ensure format is YYYY-MM-DD
    address: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Use the absolute URL to avoid Vite routing issues
      const response = await axios.post(
        "http://localhost/Backend/Assistant/add_patient.php",
        formData,
        { withCredentials: true }
      );

      if (response.data.status === "success") {
        alert("Patient added successfully!");
        navigate("/assistant/patients"); // Go back to the list
      }
    } catch (error) {
      // Show the specific error message from PHP (e.g., "Email already exists")
      const errMsg = error.response?.data?.message || "Error connecting to server";
      alert("Failed: " + errMsg);
    }
  };

  return (
    <Layout role="assistant">
      <Navbar title="Add New Patient" username="Assistant" />
      <div className="dashboard-container">
        <h2 className="page-title">Register Patient</h2>
        <form className="patient-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>First Name</label>
              <input type="text" name="name" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" name="lastName" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" name="phoneNumber" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" name="birthdate" onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group full-width">
            <label>Address</label>
            <textarea name="address" onChange={handleChange}></textarea>
          </div>
          <div className="form-button-center">
            <button type="button" onClick={() => navigate("/assistant/patients")} className="btn-cancel">Cancel</button>
            <SaveButton type="submit" />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default AddPatient;