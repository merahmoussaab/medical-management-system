import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function EditDoctor() {
  const [doctor, setDoctor] = useState({
    firstName: "Emily",
    lastName: "Carter",
    phone: "123-456-789",
    email: "emily.carter@hospital.com",
    specialty: "Cardiology",
    isSuperDoctor: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDoctor({
      ...doctor,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Doctor information updated successfully!\nSuper Doctor: ${
        doctor.isSuperDoctor ? "Yes" : "No"
      }`
    );
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Doctor" username="Super Admin" />

      <div className="dashboard-container">
        <h2 className="page-title">Edit Doctor Details</h2>

        <div className="search">
          <input
            type="text"
            placeholder="Search patients by ID, name, or email..."
            className="search-input"
          />
        </div>

        <form className="edit-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>First Name:</label>
            <input
              type="text"
              name="firstName"
              value={doctor.firstName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Last Name:</label>
            <input
              type="text"
              name="lastName"
              value={doctor.lastName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Phone Number:</label>
            <input
              type="text"
              name="phone"
              value={doctor.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={doctor.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Specialty:</label>
            <input
              type="text"
              name="specialty"
              value={doctor.specialty}
              onChange={handleChange}
            />
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="isSuperDoctor"
                checked={doctor.isSuperDoctor}
                onChange={handleChange}
              />
              <span className="checkbox-label">Mark as Super Doctor ⭐</span>
            </label>
          </div>

          <div className="form-button">
            <SaveButton onClick={handleSubmit} />
            <HashLink to="/super-admin/manage-doctors">
              <BackButton />
               </HashLink>
          </div>
        </form>
      </div>
    </Layout>
  );
}


export default EditDoctor;
