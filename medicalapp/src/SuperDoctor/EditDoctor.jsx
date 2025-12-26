import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "../SuperAdmin/superadmin.css";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function SDoctorEditDoctors() {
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

  useEffect(() => {
    // Standardize URL to avoid 404/White screen
    axios
      .get(`http://localhost/Backend/SuperDoctor/edit_doctor.php?id=${id}`)
      .then(res => {
        if (res.data.success) {
          setDoctor(res.data.doctor);
          setCabinets(res.data.cabinets);
        } else {
          alert("Failed to load doctor: " + res.data.error);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load doctor:", err);
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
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

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    setDoctor(prev => ({
      ...prev,
      startDate,
      experience: { years: Math.max(0, years), months: Math.max(0, months) }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `http://localhost/Backend/SuperDoctor/edit_doctor.php?id=${id}`,
        doctor,
        { withCredentials: true }
      );

      if (res.data.success) {
        alert("✅ Doctor updated successfully!");
        navigate("/SuperDoctor/ManageDoctors");
      } else {
        alert(res.data.error || "Failed to update doctor");
      }
    } catch (err) {
      alert("Server error: " + (err.response?.data?.error || err.message));
    }
  };

  if (loading) return <Layout role="superdoctor"><Navbar title="Edit Doctor" /><div className="dashboard-container">Loading...</div></Layout>;

  return (
    <Layout role="superdoctor">
      <Navbar title="Edit Doctor" username="Super Doctor" />
      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Edit Doctor Details</h2>
          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" name="name" value={doctor.name} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input type="email" name="email" value={doctor.email} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input type="tel" name="phone" value={doctor.phone} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Specialty *</label>
              <input type="text" name="specialty" value={doctor.specialty} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Start Date *</label>
              <input type="month" name="startDate" value={doctor.startDate} onChange={handleStartDateChange} required />
            </div>

            <div className="form-group">
              <label>Experience</label>
              <input 
                type="text" 
                value={`${doctor.experience.years} yrs, ${doctor.experience.months} mos`} 
                readOnly 
                style={{ backgroundColor: '#f4f4f4' }} 
              />
            </div>

            <div className="form-group">
              <label className="checkbox-wrapper">
                <input type="checkbox" name="isSuperDoctor" checked={doctor.isSuperDoctor} onChange={handleChange} />
                <span className="checkbox-label">Mark as Super Doctor ⭐</span>
              </label>
            </div>

            <div className="form-group">
              <label>Assign to Cabinet *</label>
              <select name="cabinet_id" value={doctor.cabinet_id} onChange={handleChange} required>
                <option value="">-- Select Cabinet --</option>
                {cabinets.map(c => (
                  <option key={c.cabinet_id} value={c.cabinet_id}>{c.cabinet_name}</option>
                ))}
              </select>
            </div>

            <div className="form-button">
              <HashLink to="/SuperDoctor/ManageDoctors">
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

export default SDoctorEditDoctors;