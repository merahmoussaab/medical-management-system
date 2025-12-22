import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { BackButton, SaveButton } from "../components/buttons";
import { useNavigate, useParams } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import axios from "axios";

function EditDoctor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctorId = id;

  const [doctor, setDoctor] = useState({
    name: "",
    phone: "",
    email: "",
    specialty: "",
    startDate: "",
    experience: { years: 0, months: 0 },
    isSuperDoctor: false,
  });

  useEffect(() => {
    // fetch doctor data from backend
    axios.get(`http://localhost/medicalapp/Backend/SuperAdmin/edit_doctor.php?id=${doctorId}`, { withCredentials: true })
      .then(res => {
        const data = res.data;
        // Make sure we use 'name' if backend returns 'name' or 'fullname'
        const mappedData = {
          ...data,
          name: data.name || data.fullname || ""
        };

        if (mappedData.startDate) {
          const [year, month] = mappedData.startDate.split("-").map(Number);
          const today = new Date();
          let years = today.getFullYear() - year;
          let months = today.getMonth() + 1 - month;
          if (months < 0) { years -= 1; months += 12; }
          mappedData.experience = { years, months };
        }
        setDoctor(mappedData);
      })
      .catch(err => alert("Failed to fetch doctor data"));
  }, [doctorId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDoctor(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleStartDateChange = (e) => {
    const startDate = e.target.value;
    const [year, month] = startDate.split("-").map(Number);
    const today = new Date();
    let years = today.getFullYear() - year;
    let months = today.getMonth() + 1 - month;
    if (months < 0) { years -= 1; months += 12; }
    setDoctor(prev => ({ ...prev, startDate, experience: { years, months } }));
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validateName = (name) => /^[A-Za-z\s]+$/.test(name);
  const validatePhone = (num) => /^[0-9+\s-]{6,}$/.test(num);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!doctor.name || !doctor.name.trim() || !validateName(doctor.name)) { alert("Invalid name"); return; }
    if (!doctor.phone || !doctor.phone.trim() || !validatePhone(doctor.phone)) { alert("Invalid phone"); return; }
    if (!doctor.email || !doctor.email.trim() || !validateEmail(doctor.email)) { alert("Invalid email"); return; }
    if (!doctor.specialty || !doctor.specialty.trim()) { alert("Please enter specialty"); return; }
    if (!doctor.startDate) { alert("Please select start date"); return; }

    try {
      const res = await axios.post(`http://localhost/medicalapp/Backend/SuperAdmin/edit_doctor.php?id=${doctorId}`, doctor, { withCredentials: true });
      if (res.data.success) {
        alert("Doctor updated successfully!");
        navigate("/super-admin/manage-doctors");
      } else {
        alert(res.data.error || "Failed to update doctor");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Doctor" username="Super Admin" />

      <div className="dashboard-container">
        <h2 className="page-title">Edit Doctor Details</h2>

        <form className="edit-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name:</label>
            <input type="text" name="name" value={doctor.name} onChange={handleChange} placeholder="Enter Full Name" />
          </div>

          <div className="form-group">
            <label>Phone Number:</label>
            <input type="text" name="phone" value={doctor.phone} onChange={handleChange} placeholder="Enter Phone Number" />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input type="text" name="email" value={doctor.email} onChange={handleChange} placeholder="Enter Email" />
          </div>

          <div className="form-group">
            <label>Specialty:</label>
            <input type="text" name="specialty" value={doctor.specialty} onChange={handleChange} placeholder="Enter Specialty" />
          </div>

          <div className="form-group">
            <label>Start Date:</label>
            <input type="month" name="startDate" value={doctor.startDate} onChange={handleStartDateChange} />
          </div>

          <div className="form-group">
            <label>Years of Experience:</label>
            <input type="text" value={`${doctor.experience.years} yrs ${doctor.experience.months} mos`} readOnly />
          </div>

          <div className="form-group">
            <label className="checkbox-wrapper">
              <input type="checkbox" name="isSuperDoctor" checked={doctor.isSuperDoctor} onChange={handleChange} className="styled-checkbox" />
              <span className="checkbox-label">Mark as Super Doctor ⭐</span>
            </label>
          </div>

          <div className="form-button">
            <HashLink to="/super-admin/manage-doctors"><BackButton /></HashLink>
            <SaveButton type="submit" />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default EditDoctor;
