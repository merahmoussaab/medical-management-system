import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function EditDoctor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cabinets, setCabinets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [doctor, setDoctor] = useState({
    name: "",
    email: "",
    phone: "",
    specialty: "",
    startDate: "",
    experience: { years: 0, months: 0 },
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

  // Fetch doctor data on mount
  useEffect(() => {
    console.log("Fetching doctor data for ID:", id);
    axios
      .get(`http://localhost/Backend/SuperAdmin/edit_doctor.php?id=${id}`, { withCredentials: true })
      .then(res => {
        console.log("Response:", res.data);
        if (res.data.success) {
          setDoctor(res.data.doctor);
          setCabinets(res.data.cabinets || []);
        } else {
          alert("Failed to load doctor: " + res.data.error);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load doctor:", err.response || err);
        alert("Failed to load doctor data");
        setLoading(false);
      });
  }, [id]);

  // Input handlers
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDoctor(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleStartDateChange = (e) => {
    const startDate = e.target.value;
    if (!startDate) {
      setDoctor(prev => ({ ...prev, startDate: "", experience: { years: 0, months: 0 } }));
      return;
    }

    const [year, month] = startDate.split("-").map(Number);
    const today = new Date();

    const selectedDate = new Date(year, month - 1);
    const fortyYearsAgo = new Date();
    fortyYearsAgo.setFullYear(fortyYearsAgo.getFullYear() - 40);

    if (selectedDate > today) {
      alert("Start date cannot be in the future.");
      return;
    }

    if (selectedDate < fortyYearsAgo) {
      alert("Start date cannot be more than 40 years ago.");
      return;
    }

    let years = today.getFullYear() - year;
    let months = today.getMonth() + 1 - month;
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

  // Validations
  const validateEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = phone => /^[0-9+\s()-]{7,15}$/.test(phone);
  const validateFullName = name => /^[A-Za-z\s]+$/.test(name.trim());

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, phone, specialty, startDate, cabinet_id } = doctor;

    if (!name.trim() || !email.trim() || !phone.trim() || !specialty.trim()) {
      alert("Please fill in all required fields!");
      return;
    }
    if (!validateFullName(name)) {
      alert("Name cannot contain numbers or special characters");
      return;
    }
    if (!validateEmail(email)) {
      alert("Invalid email address");
      return;
    }
    if (!validatePhone(phone)) {
      alert("Invalid phone number (7-15 digits)");
      return;
    }
    if (!startDate) {
      alert("Please select start date");
      return;
    }
    if (!cabinet_id) {
      alert("Please assign the doctor to a cabinet");
      return;
    }

    try {
      const res = await axios.post(
        `http://localhost/Backend/SuperAdmin/edit_doctor.php?id=${id}`,
        doctor,
        { withCredentials: true }
      );

      if (res.data.success) {
        alert("Doctor updated successfully!");
        navigate("/super-admin/manage-doctors");
      } else {
        alert(res.data.error || "Failed to update doctor");
      }
    } catch (err) {
      console.error("Server error:", err);
      alert("Server error: " + (err.response?.data?.error || err.message));
    }
  };

  if (loading) {
    return (
      <Layout role="superadmin">
        <Navbar title="Edit Doctor" username="Super Admin" />
        <div className="dashboard-container">
          <p>Loading doctor data...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Doctor" username="Super Admin" />
      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Edit Doctor</h2>
          <form className="edit-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={doctor.name}
                onChange={handleChange}
                placeholder="e.g., Dr. John Smith"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={doctor.email}
                onChange={handleChange}
                placeholder="doctor@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={doctor.phone}
                onChange={handleChange}
                placeholder="+1234567890"
                required
              />
            </div>

            {/* Specialty as static select */}
            <div className="form-group">
              <label>Specialty *</label>
              <select
                name="specialty"
                value={doctor.specialty}
                onChange={handleChange}
                required
              >
                <option value="">-- Select Specialty --</option>
                {specialties.map((spec, index) => (
                  <option key={index} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Start Date *</label>
              <input
                type="month"
                name="startDate"
                value={doctor.startDate}
                onChange={handleStartDateChange}
                max={new Date().toISOString().slice(0, 7)}
                min={new Date(new Date().setFullYear(new Date().getFullYear() - 40)).toISOString().slice(0,7)}
                required
              />
            </div>

            <div className="form-group">
              <label>Years of Experience</label>
              <input
                type="text"
                value={`${doctor.experience.years} years, ${doctor.experience.months} months`}
                readOnly
                placeholder="Calculated automatically"
                style={{ backgroundColor: '#f0f0f0', cursor: 'not-allowed' }}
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
                  cabinets.map(c => (
                    <option key={c.cabinet_id} value={c.cabinet_id}>
                      {c.cabinet_name} ({c.doctor_count} / {c.max_doctors})
                    </option>
                  ))
                ) : (
                  <option value="" disabled>No cabinets available</option>
                )}
              </select>
            </div>

            <div className="form-button">
              <HashLink to="/super-admin/manage-doctors">
                <BackButton />
              </HashLink>
              <SaveButton type="submit" />
            </div>

          </form>
        </div>
      </div>
    </Layout>
  );
}

export default EditDoctor;
