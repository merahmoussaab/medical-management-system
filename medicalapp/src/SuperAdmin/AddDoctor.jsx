import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "./superadmin.css";

function AddDoctor() {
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
    password: "",
    cabinet_id: "",
    isSuperDoctor: false
  });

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

    // Check doctor limit when selecting a cabinet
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
    const [year, month] = startDate.split("-").map(Number);
    const today = new Date();
    let years = today.getFullYear() - year;
    let months = (today.getMonth() + 1) - month;
    if (months < 0) { years -= 1; months += 12; }
    setDoctor(prev => ({ ...prev, startDate, experience: { years, months } }));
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
            <div className="form-group">
              <label>Specialty *</label>
              <input type="text" name="specialty" value={doctor.specialty} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Start Date (to calculate experience) *</label>
              <input type="month" name="startDate" value={doctor.startDate} onChange={handleStartDateChange} required />
            </div>
            <div className="form-group">
              <label>Password *</label>
              <input type="password" name="password" value={doctor.password} onChange={handleChange} minLength="6" required />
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
              <select name="cabinet_id" value={doctor.cabinet_id} onChange={handleChange} required>
                <option value="">-- Select Cabinet --</option>
                {cabinets.map(c => (
                  <option key={c.cabinet_id} value={c.cabinet_id}>
                    {c.cabinet_name} ({c.doctor_count}/{c.max_doctors})
                  </option>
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