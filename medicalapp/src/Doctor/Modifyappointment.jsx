import React from "react";
import { useLocation } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import "./modifypatient.css";

function ModifyAppointment() {
  const location = useLocation();

  const appointment = location.state || {
    type: "Current Appointment",
    date: "2025-11-01",
    time: "10:00",
    patient: "John Doe",
    status: "Active",
    notes: "Follow-up required next week",
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const type = form.type.value.trim();
    const dateVal = form.date.value.trim();
    const time = form.time.value.trim();
    const patient = form.patient.value.trim();
    const status = form.status.value.trim();
    const notes = form.notes.value.trim();

    if (!type || !dateVal || !time || !patient || !status) {
      alert("Please fill in all required fields.");
      return;
    }

    const today = new Date();
    const selectedDate = new Date(dateVal + " " + time);
    if (selectedDate < today) {
      alert("Date and time cannot be in the past.");
      return;
    }

    const patientRegex = /^[A-Za-z\s]+$/;
    if (!patientRegex.test(patient)) {
      alert("Patient name can only contain letters and spaces.");
      return;
    }

    alert("✅ Appointment details saved successfully!");
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />

      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Modify Appointment</h2>

          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>Appointment Type *</label>
              <select name="type" defaultValue={appointment.type}>
                <option value="Current Appointment">🩺 Current Appointment</option>
                <option value="Past Appointment">📅 Past Appointment</option>
                <option value="Follow-up Appointment">🔁 Follow-up Appointment</option>
              </select>
            </div>

            <div id="grp">
              <label>Date *</label>
              <input type="date" name="date" defaultValue={appointment.date} />
            </div>

            <div id="grp">
              <label>Time *</label>
              <input type="time" name="time" defaultValue={appointment.time} />
            </div>

            <div id="grp">
              <label>Patient *</label>
              <input
                type="text"
                name="patient"
                defaultValue={appointment.patient}
                placeholder="Enter patient name"
              />
            </div>

            <div id="grp">
              <label>Status *</label>
              <select name="status" defaultValue={appointment.status}>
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
                defaultValue={appointment.notes}
                placeholder="Enter additional notes..."
              />
            </div>

            <div id="btn">
              <BackButton onClick={() => window.location.href = "/Doctor/Appointment"} />
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default ModifyAppointment;
