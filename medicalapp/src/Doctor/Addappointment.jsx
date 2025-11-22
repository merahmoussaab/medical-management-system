import React from "react";
import { HashLink } from "react-router-hash-link";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import "./modifypatient.css";

function Addappointment() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const PatientName = form.patientname.value.trim();
    const DoctorName = form.doctorname.value.trim();
    const DateValue = form.date.value.trim();
    const TimeValue = form.time.value.trim();
    const Notes = form.notes.value.trim();

   
    if (!PatientName || !DoctorName || !DateValue || !TimeValue) {
      alert("Please fill in all required fields.");
      return;
    }

    alert("Appointment added successfully!");
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />

      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Add Appointment</h2>

          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>Patient Name *</label>
              <input
                type="text"
                name="patientname"
                placeholder="Enter patient name"
              />
            </div>

            <div id="grp">
              <label>Doctor *</label>
              <input
                type="text"
                name="doctorname"
                placeholder="Enter doctor name"
              />
            </div>

            <div id="grp">
              <label>Date *</label>
              <input type="date" name="date" />
            </div>

            <div id="grp">
              <label>Time *</label>
              <input type="time" name="time" />
            </div>

            <div id="grp">
              <label>Reason / Notes</label>
              <textarea
                name="notes"
                placeholder="Enter reason for appointment (optional)"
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

export default Addappointment;