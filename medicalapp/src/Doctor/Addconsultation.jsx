import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./modifypatient.css"; 

function AddConsultation() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Consultation added successfully!");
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
              <input type="text" placeholder="Enter patient name" />
            </div>

            <div id="grp">
              <label>Date *</label>
              <input type="date" />
            </div>

            <div id="grp">
              <label>Diagnosis *</label>
              <input type="text" placeholder="Enter diagnosis" />
            </div>

            <div id="grp">
              <label>Prescription *</label>
              <textarea placeholder="Enter prescribed medications..." />
            </div>

            <div id="grp">
              <label>Notes</label>
              <textarea placeholder="Additional notes (optional)" />
            </div>

            <div id="btn">
              <Link to="/Doctor/Consultations">
                <button type="button" className="cancel-btn">🔙 Back</button>
              </Link>
              <button type="submit" className="save-btn">💾 Save</button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddConsultation;
