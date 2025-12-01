import React from "react";
import { HashLink } from "react-router-hash-link";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import "../Doctor/modifypatient.css"; 
import "../main";

function AddConsultation() {
  const validateName = (name) => /^[A-Za-z\s'-]+$/.test(name); 

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value.trim();
    const date = form.date.value.trim();
    const diagnosis = form.diagnosis.value.trim();
    const prescription = form.prescription.value.trim();

    if (!name || !date || !diagnosis || !prescription) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!validateName(name)) {
      alert("Patient name can only contain letters, spaces, hyphens, or apostrophes.");
      return;
    }

    alert("Consultation added successfully!");

    const addAppointment = window.confirm("Do you want to schedule an appointment for this patient?");
    if (addAppointment) {
      window.location.href = `/SuperDoctor/Addappointment`;
    } else {
      window.location.href = "/SuperDoctor/Consultations";
    }
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Super Doctor Dashboard" username="Dr. Mohamed" />

      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Add Consultation</h2>

          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>Patient Name *</label>
              <input type="text" name="name" placeholder="Enter patient name" />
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
              <textarea placeholder="Additional notes (optional)" />
            </div>

            <div id="btn">
              <HashLink to="/SuperDoctor/Consultations">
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
