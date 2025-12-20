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
      cabinet: form.cabinet.value,
      patientname: form.patientname.value.trim(),
      doctorname: form.doctorname.value.trim(),
      date: form.date.value,
      time: form.time.value,
      notes: form.notes.value.trim(),
    };

    // Validation
    if (!data.cabinet) return alert("Select a cabinet");
    if (!data.patientname) return alert("Patient name required");
    if (!data.doctorname) return alert("Doctor name required");
    if (!data.date) return alert("Date required");
    if (!data.time) return alert("Time required");

    try {
      console.log("Sending data:", data);

      const res = await axios.post(
        "http://localhost/Backend/Doctor/Addappoin.php",
        data,
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("Server response:", res.data);

      if (res.data && res.data.success) {
        alert(res.data.success);
        window.location.href = "/Doctor/Appointment";
      } else if (res.data && res.data.error) {
        alert("Error: " + res.data.error);
      } else {
        alert("Unexpected response from server:\n" + JSON.stringify(res.data));
      }
    } catch (err) {
      console.error(err);
      alert("Server connection failed. See console for details.");
    }
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />
      <div className="modify-container">
        <div className="main">
          <h2>Add Appointment</h2>
          <form onSubmit={handleSubmit}>
            <label>Cabinet *</label>
            <select name="cabinet">
              <option value="">-- Select --</option>
              <option value="1">Cardiology</option>
              <option value="2">Pediatrics</option>
              <option value="3">Dermatology</option>
              <option value="4">Neurology</option>
            </select>

            <label>Patient Name *</label>
            <input name="patientname" placeholder="Full name" />

            <label>Doctor Name *</label>
            <input name="doctorname" placeholder="Full name" />

            <label>Date *</label>
            <input type="date" name="date" />

            <label>Time *</label>
            <input type="time" name="time" />

            <label>Notes</label>
            <textarea name="notes" placeholder="Reason for appointment" />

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
