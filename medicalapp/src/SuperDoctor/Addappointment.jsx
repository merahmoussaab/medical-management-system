import React from "react";
import { HashLink } from "react-router-hash-link";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton } from "../components/buttons";
import "../Doctor/modifypatient.css";
import "../main"
function Addappointment() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Appointment added successfully!");
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Super Doctor Dashboard" username="Dr. Mohamed" />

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
              <HashLink to="/SuperDoctor/Appointment">
                <BackButton />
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
