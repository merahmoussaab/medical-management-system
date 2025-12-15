import React, { useState } from "react";
import Sidebar from "../components/sidebar";
import Navbar from "../components/navbar";
import "./AddAppointement.css";
import "../main.css";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import { useNavigate } from "react-router-dom";

function Addappointement() {
  const [formData, setFormData] = useState({
    cabinet: "",
    doctor: "",
    date: "",
    time: "",
    reason: "",
  });

   const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
 

 const navigate = useNavigate();
  const handleSubmit = (e) => {
      e.preventDefault();
      const form = e.target;
      const cabinet = form.cabinet.value.trim();
      const doctor = form.doctor.value.trim();
      const date = form.date.value.trim();
      const time = form.time.value.trim();
      const reason = form.reason.value.trim();
      if (!doctor || !cabinet || !date || !time || !reason) {
        alert("Please fill in all fields before saving.");
        return;
      }
      alert("Your appointment request was saved successfully!");
      navigate("/Patient/Appointement");
    };
  return (
    <div className="patient-layout">
      <Sidebar role="patient" />
      <div className="main-content">
        <Navbar title="Add Appointment" username="Walid" />

        <div className="appointment-container">
          <h2 className="page-title">Request a New Appointment</h2>
          <p className="page-subtitle">
            Fill in the details below to request an appointment with one of our doctors.
          </p>

          <form className="appointment-form" onSubmit={handleSubmit}>
          
            <div className="form-group">
              <label htmlFor="cabinet">Choose Cabinet</label>
              <select
                name="cabinet"
                id="cabinet"
                value={formData.cabinet}
                onChange={handleChange}
                required
                >
                <option value="">Select a cabinet</option>
                <option value="Cardiology Cabinet">Cardiology Cabinet </option>
                <option value="Pediatrics Cabinet">Pediatrics Cabinet</option>
                <option value="Dermatology Cabinet">Dermatology Cabinet</option>
                <option value="Neurology Cabinet">Neurology Cabinet</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="doctor">Choose Doctor</label>
              <select
                name="doctor"
                id="doctor"
                value={formData.doctor}
                onChange={handleChange}
                required
              >
                <option value="">Select a doctor</option>
                <option value="Dr. Ahmed - Cardiologist">
                  Dr. Ahmed — Cardiologist
                </option>
                <option value="Dr. Leila - Neurologist">
                  Dr. Leila — Neurologist
                </option>
                <option value="Dr. Karim - Orthopedic">
                  Dr. Karim — Orthopedic
                </option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="time">Time</label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reason">Reason for Appointment</label>
              <textarea
                id="reason"
                name="reason"
                rows="4"
                placeholder="Describe your symptoms or reason..."
                value={formData.reason}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div id="btns" >
              <HashLink to="/Patient/Appointement">
                <BackButton />
              </HashLink>
              <button type="submit" className="submit-btn">
                Request Appointment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Addappointement;
