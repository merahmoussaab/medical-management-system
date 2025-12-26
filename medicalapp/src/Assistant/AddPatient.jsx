import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { SaveButton, CancelButton } from "../components/buttons";
import api from "../api";

function AddPatient() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/Backend/Assistant/add_patient.php', patient);
      if (response.data.status === 'success') {
        alert("Patient added successfully!");
        navigate("/assistant/patients");
      } else {
        alert("Failed: " + response.data.message);
      }
    } catch (error) {
      // This will now show the SPECIFIC error from the PHP script
      const errorMsg = error.response?.data?.message || "Error adding patient";
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout role="assistant">
      <Navbar title="Add New Patient" username="Assistant" />
      <div className="dashboard-container">
        <h2 className="page-title">Add New Patient</h2>
        <form className="patient-form" onSubmit={handleSubmit}>
          <div className="form-group"><label>First Name *</label><input type="text" name="name" value={patient.name} onChange={handleChange} required /></div>
          <div className="form-group"><label>Last Name *</label><input type="text" name="lastName" value={patient.lastName} onChange={handleChange} required /></div>
          <div className="form-group"><label>Email *</label><input type="email" name="email" value={patient.email} onChange={handleChange} required /></div>
          <div className="form-group"><label>Phone Number *</label><input type="tel" name="phoneNumber" value={patient.phoneNumber} onChange={handleChange} required /></div>
          <div className="form-group"><label>Address</label><input type="text" name="address" value={patient.address} onChange={handleChange} /></div>
          <div className="form-group"><label>Birthdate *</label><input type="date" name="birthdate" value={patient.birthdate} onChange={handleChange} required /></div>
          <div className="form-group"><label>Password *</label><input type="password" name="password" value={patient.password} onChange={handleChange} required /></div>
          <div className="form-button-center">
            <CancelButton onClick={() => navigate("/assistant/patients")} />
            <SaveButton type="submit" text={loading ? "Saving..." : "Save"} disabled={loading} />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default AddPatient;