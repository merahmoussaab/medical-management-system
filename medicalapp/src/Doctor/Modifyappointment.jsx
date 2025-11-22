import React from "react";
import { useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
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

    const Type = form.type.value.trim();
    const DateVal = form.date.value.trim();
    const Time = form.time.value.trim();
    const Patient = form.patient.value.trim();
    const Status = form.status.value.trim();
    const Notes = form.notes.value.trim();

    
    if (!Type || !DateVal || !Time || !Patient || !Status) {
      alert("Please fill in all required fields.");
      return;
    }

    alert("Appointment details saved successfully!");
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
              <input
                type="date"
                name="date"
                defaultValue={appointment.date}
              />
            </div>

            <div id="grp">
              <label>Time *</label>
              <input
                type="time"
                name="time"
                defaultValue={appointment.time}
              />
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
              <HashLink to="/Doctor/Appointment">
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

export default ModifyAppointment;
