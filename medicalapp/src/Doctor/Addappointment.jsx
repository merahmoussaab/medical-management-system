import React from "react";
import axios from "axios";
import { HashLink } from "react-router-hash-link";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import "./modifypatient.css";

function Addappointment() {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const PatientName = form.patientname.value.trim();
    const DoctorName = form.doctorname.value.trim();
    const DateValue = form.date.value.trim();
    const TimeValue = form.time.value.trim();
    const Notes = form.notes.value.trim();
    const Cabinet = form.cabinet.value.trim();

  
    if (!Cabinet) {
      alert("Please select a cabinet.");
      return;
    }

    if (!PatientName) {
      alert("Please enter the patient name.");
      return;
    }

    if (!/^[A-Za-z\s]+$/.test(PatientName)) {
      alert("Patient name should contain only letters.");
      return;
    }

    if (!DoctorName) {
      alert("Please enter the doctor name.");
      return;
    }

    if (!/^[A-Za-z\s]+$/.test(DoctorName)) {
      alert("Doctor name should contain only letters.");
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

    if (!TimeValue) {
      alert("Please select a time.");
      return;
    }
      try {
      const response = await axios.post(
        "http://localhost/add_appointment.php", // Change to your PHP endpoint URL
        new URLSearchParams(data),              // Send as URL-encoded form
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      if (response.data.success) {
        alert(response.data.success);
        window.location.href = "/Doctor/Appointment"; // Redirect after success
      } else {
        alert(response.data.error || "Failed to add appointment.");
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to the server.");
    }
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />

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
              <input type="text" name="patientname" placeholder="Enter patient name" />
            </div>

            <div id="grp">
              <label>Doctor *</label>
              <input type="text" name="doctorname" placeholder="Enter doctor name" />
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
              <textarea name="notes" placeholder="Enter reason for appointment (optional)" />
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
