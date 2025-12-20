import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./modifypatient.css";
import { HashLink } from "react-router-hash-link";
import { BackButton, SaveButton } from "../components/buttons";

function AddConsultation() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const PatientName = form.patientname.value.trim();
    const DateValue = form.date.value.trim();
    const Diagnosis = form.diagnosis.value.trim();
    const Prescription = form.prescription.value.trim();
    const Notes = form.notes.value.trim();

   
    if (!PatientName) {
      alert("Please enter the patient name.");
      return;
    }

    if (!/^[A-Za-z\s]+$/.test(PatientName)) {
      alert("Patient name should contain only letters.");
      return;
    }

   
    if (!DateValue) {
      alert("Please select a date.");
      return;
    }

    const today = new Date();
    const selectedDate = new Date(DateValue);
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      alert("The selected date cannot be in the past.");
      return;
    }

   
    if (!Diagnosis) {
      alert("Please enter a diagnosis.");
      return;
    }

   
    if (!Prescription) {
      alert("Please enter a prescription.");
      return;
    }

    alert("Consultation added successfully!");

    const addAppointment = window.confirm(
      "Do you want to schedule an appointment for this patient?"
    );

    if (addAppointment) {
      window.location.href = `/Doctor/Addappointment`;
    } else {
      window.location.href = "/Doctor/Consultations";
    }
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />

      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Add Consultation</h2>

          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>Patient Name *</label>
              <input type="text" name="patientname" placeholder="Enter patient name" />
            </div>

            <div id="grp">
              <label>Date *</label>
              <input type="date" name="date" />
            </div>

            <div id="grp">
              <label>Diagnosis *</label>
              <input type="text" name="diagnosis" placeholder="Enter diagnosis" />
            </div>

            <div id="grp">
              <label>Prescription *</label>
              <textarea name="prescription" placeholder="Enter prescribed medications..." />
            </div>

            <div id="grp">
              <label>Notes</label>
              <textarea name="notes" placeholder="Additional notes (optional)" />
            </div>

            <div id="btn">
              <HashLink to="/Doctor/Consultations">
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

export default AddConsultation;
