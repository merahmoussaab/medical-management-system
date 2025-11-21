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

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const type = form.type.value.trim();
    const date = form.date.value.trim();
    const time = form.time.value.trim();
    const patient = form.patient.value.trim();
    const status = form.status.value.trim();
    if (!type || !date || !time || !patient || !status) {
      alert("Please fill in all required fields.");
    }else{
    alert("✅ Appointment details saved successfully!");
    }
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
              />
            </div>


            <div id="grp">
              <label>Time *</label>
              <input
                type="time"
                name="time"
              />
            </div>

         
            <div id="grp">
              <label>Patient *</label>
              <input
                type="text"
                name="patient"
              />
            </div>


            <div id="grp">
              <label>Status *</label>
              <select
                name="status"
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
                placeholder="Enter additional notes..."
              />
            </div>

            <div id="btn">
              <HashLink to="/SuperDoctor/Appointment">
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

export default ModifyAppointmentSD;
