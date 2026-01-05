import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "../SuperAdmin/superadmin.css";

function SDoctorEditDoctors() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [cabinets, setCabinets] = useState([]);
  const [loading, setLoading] = useState(true);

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

  const [doctor, setDoctor] = useState(location.state?.doctor || {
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
    const fetchPageData = async () => {
      try {
        const res = await axios.get(`http://localhost/Backend/SuperDoctor/edit_doctor.php?id=${id}`, {
          withCredentials: true
        });

        if (res.data.success) {
          setCabinets(res.data.cabinets || []);
          if (res.data.doctor) {
            setDoctor(res.data.doctor);
          }
        }
      } catch (err) {
        console.error("Fetch error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPageData();
  }, [id]);

  // Handle field changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDoctor(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // Handle start date change and calculate experience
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

    // Prevent more than 40 years of experience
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
        alert(res.data.error || "Update failed");
      }
    } catch (err) {
      alert("Server error during save");
    }
  };

  if (loading && !doctor.name && cabinets.length === 0) {
    return (
      <Layout role="superdoctor">
        <Navbar title="Edit Doctor" />
        <div className="dashboard-container">Loading...</div>
      </Layout>
    );
  }

  return (
    <Layout role="superdoctor">
      <Navbar title="Edit Doctor" username="Super Doctor" />
      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Edit Doctor Details</h2>
          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={doctor.name || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={doctor.email || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={doctor.phone || ""}
                onChange={handleChange}
                required
              />
            </div>

            {/* Specialty as select */}
            <div className="form-group">
              <label>Specialty *</label>
              <select
                name="specialty"
                value={doctor.specialty || ""}
                onChange={handleChange}
                required
              >
                <option value="">-- Select Specialty --</option>
                {specialties.map((spec, index) => (
                  <option key={index} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            {/* Start Date & Experience */}
            <div className="form-group">
              <label>Start Date (to calculate experience) *</label>
              <input
                type="month"
                name="startDate"
                value={doctor.startDate || ""}
                onChange={handleStartDateChange}
                required
                min={new Date(new Date().setFullYear(new Date().getFullYear() - 40))
                  .toISOString().slice(0,7)} // min 40 years ago
                max={new Date().toISOString().slice(0,7)} // max today
              />
            </div>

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

            <div className="form-group">
              <label>Assign to Cabinet *</label>
              <select
                name="cabinet_id"
                value={doctor.cabinet_id || ""}
                onChange={handleChange}
                required
              >
                <option value="">-- Select Cabinet --</option>
                {cabinets.length > 0 ? (
                  cabinets.map(c => (
                    <option key={c.cabinet_id} value={c.cabinet_id}>
                      {c.cabinet_name}
                    </option>
                  ))
                ) : (
                  <option disabled>No cabinets found</option>
                )}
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
