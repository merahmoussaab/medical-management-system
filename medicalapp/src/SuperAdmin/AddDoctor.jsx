import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function AddDoctor() {
  const [doctor, setDoctor] = useState({
    name: "",
    email: "",
    phone: "",
    specialization: "",
    startDate: "",
    experience: { years: 0, months: 0 },
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDoctor((prev) => ({ ...prev, [name]: value }));
  };

  const handleStartDateChange = (e) => {
    const startDate = e.target.value;
    setDoctor((prev) => {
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

  // VALIDATIONS
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone) => /^[0-9+\s-]{7,15}$/.test(phone);
  const validateFullName = (name) => /^[A-Za-z\s]+$/.test(name);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!doctor.name.trim()) {
      alert("Please enter the full name.");
      return;
    }

    if (!validateFullName(doctor.name)) {
      alert("Name cannot contain numbers or special characters.");
      return;
    }

    if (!doctor.email.trim() || !validateEmail(doctor.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!doctor.phone.trim() || !validatePhone(doctor.phone)) {
      alert("Please enter a valid phone number.");
      return;
    }

    if (!doctor.specialization.trim()) {
      alert("Please enter the specialization.");
      return;
    }

    if (!doctor.startDate) {
      alert("Please select a valid start date.");
      return;
    }

    if (!doctor.password.trim() || doctor.password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    console.log("Doctor data submitted:", doctor);
    alert("Doctor added successfully!");
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Add Doctor" username="Super Admin" />

      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Add Doctor</h2>

          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={doctor.name}
                onChange={handleChange}
                placeholder="Full Name"
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={doctor.email}
                onChange={handleChange}
                placeholder="Email Address"
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                value={doctor.phone}
                onChange={handleChange}
                placeholder="Phone Number"
              />
            </div>

            <div className="form-group">
              <label>Specialization</label>
              <input
                type="text"
                name="specialization"
                value={doctor.specialization}
                onChange={handleChange}
                placeholder="Specialization"
              />
            </div>

            <div className="form-group">
              <label>Start Date</label>
              <input
                type="month"
                name="startDate"
                value={doctor.startDate}
                onChange={handleStartDateChange}
              />
            </div>

            <div className="form-group">
              <label>Years of Experience</label>
              <input
                type="text"
                value={`${doctor.experience.years} yrs ${doctor.experience.months} mos`}
                readOnly
                placeholder="Calculated automatically"
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={doctor.password}
                onChange={handleChange}
                placeholder="Password"
              />
            </div>

            <div className="form-button">
              <HashLink to="/super-admin/manage-doctors">
                <BackButton />
              </HashLink>
              <SaveButton onClick={handleSubmit} />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddDoctor;
