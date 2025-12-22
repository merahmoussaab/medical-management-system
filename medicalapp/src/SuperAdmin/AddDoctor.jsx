import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function AddDoctor() {
  const [cabinets, setCabinets] = useState([]);
  const [doctor, setDoctor] = useState({
    name: "",
    email: "",
    phone: "",
    specialty: "",
    startDate: "",
    experience: { years: 0, months: 0 },
    password: "",
    cabinet_id: ""
  });

  // fetch cabinets
  useEffect(() => {
    axios.get("http://localhost/medicalapp/Backend/SuperAdmin/add_doctor.php", { withCredentials: true })
      .then(res => setCabinets(res.data.cabinets))
      .catch(() => alert("Failed to load cabinets"));
  }, []);

  // input handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDoctor(prev => ({ ...prev, [name]: value }));
  };

  const handleStartDateChange = (e) => {
    const startDate = e.target.value;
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

  // validations
  const validateEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = phone => /^[0-9+\s-]{7,15}$/.test(phone);
  const validateFullName = name => /^[A-Za-z\s]+$/.test(name);

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, phone, specialty, startDate, password, cabinet_id } = doctor;

    if (!name || !email || !phone || !specialty || !startDate || !password || !cabinet_id) {
      alert("Please fill in all fields!");
      return;
    }
    if (!validateFullName(name)) { alert("Name cannot contain numbers or special characters"); return; }
    if (!validateEmail(email)) { alert("Invalid email address"); return; }
    if (!validatePhone(phone)) { alert("Invalid phone number"); return; }
    if (password.length < 6) { alert("Password must be at least 6 characters"); return; }

    try {
      const res = await axios.post(
        "http://localhost/medicalapp/Backend/SuperAdmin/add_doctor.php",
        doctor,
        { withCredentials: true }
      );

      if (res.data.success) {
        alert("Doctor added successfully!");
        setDoctor({
          name: "", email: "", phone: "", specialization: "",
          startDate: "", experience: { years: 0, months: 0 },
          password: "", cabinet_id: ""
        });
      } else {
        alert(res.data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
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
              <input type="text" name="name" value={doctor.name} onChange={handleChange} placeholder="Full Name" />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" value={doctor.email} onChange={handleChange} placeholder="Email Address" />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" name="phone" value={doctor.phone} onChange={handleChange} placeholder="Phone Number" />
            </div>

            <div className="form-group">
              <label>Specialty</label>
              <input type="text" name="specialty" value={doctor.specialty} onChange={handleChange} placeholder="Specialty" />
            </div>

            <div className="form-group">
              <label>Start Date</label>
              <input type="month" name="startDate" value={doctor.startDate} onChange={handleStartDateChange} />
            </div>

            <div className="form-group">
              <label>Years of Experience</label>
              <input type="text" value={`${doctor.experience.years} yrs ${doctor.experience.months} mos`} readOnly placeholder="Calculated automatically" />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" value={doctor.password} onChange={handleChange} placeholder="Password" />
            </div>

            <div className="form-group">
              <label className="checkbox-wrapper">
                <input type="checkbox" name="isSuperDoctor" checked={doctor.isSuperDoctor || false} onChange={(e) => setDoctor(prev => ({ ...prev, isSuperDoctor: e.target.checked }))} className="styled-checkbox" />
                <span className="checkbox-label">Mark as Super Doctor ⭐</span>
              </label>
            </div>

            <div className="form-group">
              <label>Assign to Cabinet</label>
              <select name="cabinet_id" value={doctor.cabinet_id} onChange={handleChange}>
                <option value="">-- Select Cabinet --</option>
                {cabinets.map(c => (
                  <option key={c.cabinet_id} value={c.cabinet_id}>{c.cabinet_name}</option>
                ))}
              </select>
            </div>

            <div className="form-button">
              <HashLink to="/super-admin/manage-doctors"><BackButton /></HashLink>
              <SaveButton type="submit" />
            </div>

          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddDoctor;
