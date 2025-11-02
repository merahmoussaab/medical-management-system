import React from "react";
import { HashLink } from "react-router-hash-link";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./modifypatient.css";

function Addappointment() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Appointment added successfully!");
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
              <input type="text" placeholder="Enter patient name" required />
            </div>

            <div id="grp">
              <label>Doctor *</label>
              <input type="text" placeholder="Enter doctor name" required />
            </div>

            <div id="grp">
              <label>Date *</label>
              <input type="date" required />
            </div>

            <div id="grp">
              <label>Time *</label>
              <input type="time" required />
            </div>

            <div id="grp">
              <label>Reason / Notes</label>
              <textarea placeholder="Enter reason for appointment (optional)" />
            </div>

            <div id="btn">
              <HashLink to="/Doctor/Appointment">
                <button type="button" className="cancel-btn">
                  🔙 Back
                </button>
              </HashLink>
              <button type="submit" className="save-btn">
                💾 Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default Addappointment;
