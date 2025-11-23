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
    startDate: "2018-05", // YYYY-MM
    experience: { years: 0, months: 0 },
    isSuperDoctor: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDoctor(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleStartDateChange = (e) => {
    const startDate = e.target.value; // format YYYY-MM
    setDoctor(prev => {
      const [year, month] = startDate.split("-").map(Number);
      const today = new Date();
      let years = today.getFullYear() - year;
      let months = today.getMonth() + 1 - month;
      if (months < 0) {
        years -= 1;
        months += 12;
      }
      return { ...prev, startDate, experience: { years, months } };
    });
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!doctor.firstName.trim()) {
      alert("Please enter the first name.");
      return;
    }
    if (!doctor.lastName.trim()) {
      alert("Please enter the last name.");
      return;
    }
    if (!doctor.phone.trim()) {
      alert("Please enter the phone number.");
      return;
    }
    if (!doctor.email.trim() || !validateEmail(doctor.email)) {
      alert("Please enter a valid email address.");
      return;
    }
    if (!doctor.specialty.trim()) {
      alert("Please enter the specialty.");
      return;
    }
    if (!doctor.startDate) {
      alert("Please select the start date.");
      return;
    }

    alert(
      `Doctor information updated successfully!
Experience: ${doctor.experience.years} yrs ${doctor.experience.months} mos
Super Doctor: ${doctor.isSuperDoctor ? "Yes" : "No"}`
    );
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Doctor" username="Super Admin" />

      <div className="dashboard-container">
        <h2 className="page-title">Edit Doctor Details</h2>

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
              type="text"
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

          <div className="form-group">
            <label>Start Date:</label>
            <input
              type="month"
              name="startDate"
              value={doctor.startDate}
              onChange={handleStartDateChange}
            />
          </div>

          <div className="form-group">
            <label>Years of Experience:</label>
            <input
              type="text"
              value={`${doctor.experience.years} yrs`}
              readOnly
            />
          </div>

          <div className="form-group">
            <label className="checkbox-wrapper">
              <input
                type="checkbox"
                name="isSuperDoctor"
                checked={doctor.isSuperDoctor}
                onChange={handleChange}
                className="styled-checkbox"
              />
              <span className="checkbox-label">Mark as Super Doctor ⭐</span>
            </label>
          </div>

          <div className="form-button">
            <HashLink to="/super-admin/manage-doctors">
              <BackButton />
            </HashLink>
            <SaveButton onClick={handleSubmit} />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default EditDoctor;
