import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import { FaEye, FaEyeSlash } from "react-icons/fa"; 
import "../main.css";
import "./superadmin.css";

function AddDoctor() {
  const navigate = useNavigate();
  const [cabinets, setCabinets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPassword, setShowPassword] = useState(false); 
  const [doctor, setDoctor] = useState({
    name: "",
    email: "",
    phone: "",
    specialty: "",
    startDate: "",
    experience: { years: 0, months: 0 },
    password: "",
    cabinet_id: "",
    isSuperDoctor: false
  });

  // Static specialties list
  const specialties = [
    "Cardiology",
    "Dermatology",
    "Endocrinology",
    "Gastroenterology",
    "Neurology",
    "Pediatrics",
    "Psychiatry",
    "Radiology",
    "Surgery"
  ];

  useEffect(() => {
    axios.get("http://localhost/Backend/SuperAdmin/add_doctor.php", { withCredentials: true })
      .then(res => {
        if (res.data.success) setCabinets(res.data.cabinets || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "cabinet_id" && value !== "") {
      const selected = cabinets.find(c => c.cabinet_id == value);
      if (selected && Number(selected.doctor_count) >= Number(selected.max_doctors)) {
        alert(`Cabinet ${selected.cabinet_name} is full (${selected.doctor_count}/${selected.max_doctors} doctors).`);
        return;
      }
    }

    setDoctor(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleStartDateChange = (e) => {
    const startDate = e.target.value;
    if (!startDate) return;

    const selectedDate = new Date(startDate + "-01");
    const today = new Date();

    // Prevent future dates
    if (selectedDate > today) {
      alert("Start date cannot be in the future.");
      return;
    }

    // Prevent dates older than 40 years
    const fortyYearsAgo = new Date();
    fortyYearsAgo.setFullYear(fortyYearsAgo.getFullYear() - 40);
    if (selectedDate < fortyYearsAgo) {
      alert("Start date cannot be more than 40 years ago.");
      return;
    }

    let years = today.getFullYear() - selectedDate.getFullYear();
    let months = today.getMonth() - selectedDate.getMonth();

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    setDoctor(prev => ({
      ...prev,
      startDate,
      experience: { years, months }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!doctor.cabinet_id) return alert("Please select a cabinet");

    try {
      const res = await axios.post("http://localhost/Backend/SuperAdmin/add_doctor.php", doctor, { withCredentials: true });
      if (res.data.success) {
        alert("Doctor added successfully!");
        navigate("/super-admin/manage-doctors");
      } else {
        alert(res.data.error);
      }
    } catch (err) {
      alert("Error saving doctor.");
    }
  };

  if (loading) return <Layout role="superadmin"><Navbar title="Add Doctor" /><div className="dashboard-container">Loading...</div></Layout>;

  return (
    <Layout role="superadmin">
      <Navbar title="Add Doctor" username="Super Admin" />
      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Add New Doctor</h2>
          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" name="name" value={doctor.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input type="email" name="email" value={doctor.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Phone *</label>
              <input type="tel" name="phone" value={doctor.phone} onChange={handleChange} required />
            </div>

            {/* Specialty dropdown */}
            <div className="form-group">
              <label>Specialty *</label>
              <select name="specialty" value={doctor.specialty} onChange={handleChange} required>
                <option value="">-- Select Specialty --</option>
                {specialties.map((spec, index) => (
                  <option key={index} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Start Date (to calculate experience) *</label>
              <input 
                type="month" 
                name="startDate" 
                value={doctor.startDate} 
                onChange={handleStartDateChange} 
                required 
                max={new Date().toISOString().slice(0,7)}
                min={new Date(new Date().setFullYear(new Date().getFullYear() - 40)).toISOString().slice(0,7)}
              />
            </div>

            {/* EXPERIENCE DISPLAY FIELD */}
            <div className="form-group">
              <label>Calculated Experience</label>
              <input
                type="text"
                readOnly
                className="readonly-input"
                value={doctor.startDate ? `${doctor.experience.years} Years, ${doctor.experience.months} Months` : "Select a start date"}
                style={{ backgroundColor: "#f0f2f5", color: "#555", fontWeight: "600", border: "1px dashed #ccc" }}
              />
            </div>

            <div className="form-group" style={{ position: 'relative' }}>
              <label>Password *</label>
              <div className="password-wrapper" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={doctor.password}
                  onChange={handleChange}
                  minLength="6"
                  required
                  style={{ width: '100%' }}
                />
                <span
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '15px', cursor: 'pointer', color: '#666' }}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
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

            <div className="form-group">
              <label>Assign to Cabinet *</label>
              <select
                name="cabinet_id"
                value={doctor.cabinet_id}
                onChange={handleChange}
                required
              >
                <option value="">-- Select Cabinet --</option>
                {cabinets.length > 0 ? (
                  cabinets.map((c) => (
                    <option key={c.cabinet_id} value={c.cabinet_id}>
                      {c.cabinet_name} ({c.doctor_count} / {c.max_doctors})
                    </option>
                  ))
                ) : (
                  <option disabled>No cabinets found</option>
                )}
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
