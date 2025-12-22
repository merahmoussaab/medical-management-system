import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import axios from "axios";
import "./modifypatient.css";

function AddConsultation({ onAdded }) {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const patientName = form.patientname.value.trim();
    const date = form.date.value;
    const diagnosis = form.diagnosis.value.trim();
    const prescription = form.prescription.value.trim();
    const notes = form.notes.value.trim();

    // ---------------- Validation ----------------
    if (!patientName) return alert("Please enter the patient name.");
    if (!/^[A-Za-z\s]+$/.test(patientName))
      return alert("Patient name should contain only letters.");

    if (!date) return alert("Please select a date.");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(date) < today)
      return alert("The selected date cannot be in the past.");

    if (!diagnosis) return alert("Please enter a diagnosis.");
    if (!prescription) return alert("Please enter a prescription.");
    // --------------------------------------------

    try {
      const res = await axios.post(
        "http://localhost/Backend/Doctor/Addconsultation.php",
        {
          patientname: patientName,
          date,
          diagnosis,
          prescription,
          notes,
        }
      );

      if (res.data.success) {
        alert(res.data.success);

        // Callback to update parent table dynamically
        if (onAdded) onAdded(res.data.consultation_id);

        const addAppointment = window.confirm(
          "Do you want to schedule an appointment for this patient?"
        );

        if (addAppointment) {
          navigate("/Doctor/Addappointment");
        } else {
          navigate("/Doctor/Consultations");
        }
      } else if (res.data.error) {
        alert("Error: " + res.data.error);
      } else {
        alert("Unexpected server response.");
      }
    } catch (err) {
      console.error(err);
      alert("Server error. Check console.");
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
              <BackButton onClick={() => navigate("/Doctor/Consultations")} />
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddConsultation;
