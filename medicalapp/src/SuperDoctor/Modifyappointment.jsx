import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import "../Doctor/managepatients.css";

function ModifyAppointmentSD() {
  const location = useLocation();
  const appointment = location.state || {
    type: "Current Appointment",
    date: "2025-11-01",
    time: "10:00",
    patient: "John Doe",
    status: "Active",
    notes: "Follow-up required next week",
  };

  const [formData, setFormData] = useState(appointment);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Appointment details saved successfully!");
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Super Doctor Dashboard" username="Dr.  Mohamed" />

      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Modify Appointment</h2>

          <form id="modifyform" onSubmit={handleSubmit}>

            <div id="grp">
              <label>Appointment Type *</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="Current Appointment">🩺 Current Appointment</option>
                <option value="Past Appointment">📅 Past Appointment</option>
                <option value="Follow-up Appointment">🔁 Follow-up Appointment</option>
              </select>
            </div>

     
            <div id="grp">
              <label>Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
              />
            </div>


            <div id="grp">
              <label>Time *</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
              />
            </div>

         
            <div id="grp">
              <label>Patient *</label>
              <input
                type="text"
                name="patient"
                value={formData.patient}
                onChange={handleChange}
              />
            </div>


            <div id="grp">
              <label>Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">🟢 Active</option>
                <option value="Completed">🔵 Completed</option>
                <option value="Cancelled">🔴 Cancelled</option>
                <option value="Rescheduled">🟠 Rescheduled</option>
              </select>
            </div>

            <div id="grp">
              <label>Notes</label>
              <textarea
                name="notes"
                rows="3"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Enter additional notes..."
              />
            </div>

            <div id="btn">
              <HashLink to="/SuperDoctor/Appointment">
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

export default ModifyAppointmentSD;
