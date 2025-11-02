import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./patientlist.css";

const ModifyPatient = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const patient = location.state?.patient;

  const [formData, setFormData] = useState({
    name: patient?.name || "",
    age: patient?.age || "",
    gender: patient?.gender || "",
    email: patient?.email || "",
    phone: patient?.phone || "",
  });

  if (!patient) {
    return (
      <div className="container">
        <h1>🏥 medicalapp</h1>
        <fieldset>
          <legend>Modify Patient</legend>
          <p>No patient selected.</p>
          <button className="secondary" onClick={() => navigate("/")}>
            ⬅ Back
          </button>
        </fieldset>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    alert("Patient information updated successfully!");
    navigate("/patient-info", {
      state: { patient: { ...patient, ...formData } },
    });
  };

  return (
    <div className="container">
      <h1>🏥 medicalapp</h1>

      <fieldset>
        <legend>Modify Patient</legend>

        <form onSubmit={handleConfirm} className="modify-form">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <label>Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
          />

          <label>Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <label>Phone</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />

          <div className="buttons">
            <button type="submit" className="primary">
              ✅ Confirm
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() => navigate("/patient-info", { state: { patient } })}
            >
              ⬅ Back
            </button>
          </div>
        </form>
      </fieldset>
    </div>
  );
};

export default ModifyPatient;
