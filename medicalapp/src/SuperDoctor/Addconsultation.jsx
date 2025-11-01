import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton} from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../Doctor/modifypatient.css"; 
import "../main"

function AddConsultation() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Consultation added successfully!");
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
              <HashLink to="/SuperDoctor/Consultations">
                <BackButton />
              </HashLink>
              <button type="submit" className="save-btn">💾 Save</button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddConsultation;
