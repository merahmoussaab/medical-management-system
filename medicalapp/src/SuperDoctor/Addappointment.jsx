import React from "react";
import { HashLink } from "react-router-hash-link";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import "../Doctor/modifypatient.css";
import "../main";

function Addappointment() {
  const validateName = (name) => /^[A-Za-z\s'-]+$/.test(name); 

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const patientName = form.patientName.value.trim();
    const doctorName = form.doctorName.value.trim();
    const date = form.date.value.trim();
    const time = form.time.value.trim();
    const cabinet = form.cabinet.value.trim();

    if (!patientName || !doctorName || !date || !time || !cabinet) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!validateName(patientName) || !validateName(doctorName)) {
      alert("Names can only contain letters");
      return;
    }

    alert("Appointment added successfully!");
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Super Doctor Dashboard" username="Dr. Mohamed" />

      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Add Appointment</h2>

          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>Cabinet *</label>
              <select name="cabinet">
                <option value="">-- Select a Cabinet --</option>
                <option value="1">Cardiology Cabinet — Algiers</option>
                <option value="2">Pediatrics Cabinet — Oran</option>
                <option value="3">Dermatology Cabinet — Constantine</option>
                <option value="4">Neurology Cabinet — Setif</option>
              </select>
            </div>

            <div id="grp">
              <label>Patient Name *</label>
              <input type="text" placeholder="Enter patient name" name="patientName" />
            </div>

            <div id="grp">
              <label>Doctor *</label>
              <input type="text" placeholder="Enter doctor name" name="doctorName" />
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
              <textarea placeholder="Enter reason for appointment (optional)" />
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

export default Addappointment;
