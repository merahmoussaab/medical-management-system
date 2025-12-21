import React, { useState } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./modifypatient.css";
import { HashLink } from "react-router-hash-link";
import { BackButton, SaveButton } from "../components/buttons";

function AddConsultation({ onAdded }) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const data = {
      patientname: form.patientname.value.trim(),
      date: form.date.value,
      diagnosis: form.diagnosis.value.trim(),
      prescription: form.prescription.value.trim(),
      notes: form.notes.value.trim(),
    };

    // ---------------- Validation ----------------
    if (!data.patientname) return alert("Please enter the patient name.");
    if (!/^[A-Za-z\s]+$/.test(data.patientname))
      return alert("Patient name should contain only letters.");

    if (!data.date) return alert("Please select a date.");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(data.date) < today)
      return alert("The selected date cannot be in the past.");

    if (!data.diagnosis) return alert("Please enter a diagnosis.");
    if (!data.prescription) return alert("Please enter a prescription.");
    // --------------------------------------------

    try {
      setLoading(true);
      console.log("Sending consultation:", data);

      const res = await axios.post(
        "http://localhost/Backend/Doctor/Addconsultation.php",
        data,
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("Server response:", res.data);

      if (res.data?.success) {
        alert(res.data.success);

        // Callback to update parent table dynamically
        if (onAdded) onAdded(res.data.consultation_id);

        const addAppointment = window.confirm(
          "Do you want to schedule an appointment for this patient?"
        );

        if (addAppointment) {
          window.location.href = "/Doctor/Addappointment";
        } else {
          window.location.href = "/Doctor/Consultations";
        }
      } else if (res.data?.error) {
        alert("Error: " + res.data.error);
      } else {
        alert("Unexpected server response.");
      }
    } catch (err) {
      console.error(err);
      alert("Server connection failed.");
    } finally {
      setLoading(false);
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
              <input
                type="text"
                name="patientname"
                placeholder="Enter patient name"
              />
            </div>

            <div id="grp">
              <label>Date *</label>
              <input type="date" name="date" />
            </div>

            <div id="grp">
              <label>Diagnosis *</label>
              <input
                type="text"
                name="diagnosis"
                placeholder="Enter diagnosis"
              />
            </div>

            <div id="grp">
              <label>Prescription *</label>
              <textarea
                name="prescription"
                placeholder="Enter prescribed medications..."
              />
            </div>

            <div id="grp">
              <label>Notes</label>
              <textarea name="notes" placeholder="Additional notes (optional)" />
            </div>

            <div id="btn">
              <HashLink to="/Doctor/Consultations">
                <BackButton />
              </HashLink>
              <SaveButton type="submit" disabled={loading} />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddConsultation;   