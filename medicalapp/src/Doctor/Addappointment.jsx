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

    const data = {
      patientname: form.patientname.value.trim(),
      doctorname: form.doctorname.value.trim(),
      date: form.date.value.trim(),
      time: form.time.value.trim(),
      notes: form.notes.value.trim(),
      cabinet: form.cabinet.value.trim(),
    };

    // Validation
    if (!data.cabinet) return alert("Please select a cabinet.");
    if (!data.patientname) return alert("Please enter the patient name.");
    if (!/^[A-Za-z\s]+$/.test(data.patientname)) return alert("Patient name should contain only letters.");
    if (!data.doctorname) return alert("Please enter the doctor name.");
    if (!/^[A-Za-z\s]+$/.test(data.doctorname)) return alert("Doctor name should contain only letters.");
    if (!data.date) return alert("Please select a date.");

    const today = new Date();
    const selectedDate = new Date(data.date);
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) return alert("The selected date cannot be in the past.");

    if (!data.time) return alert("Please select a time.");

    try {
      // Send data to PHP backend
      const response = await axios.post(
        "http://localhost/add_appointment.php",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data?.success) {
        alert(response.data.success);
        window.location.href = "/Doctor/Appointment";
      } else {
        alert(response.data?.error || "Failed to add appointment.");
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
