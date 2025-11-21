import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton , SaveButton } from "../components/buttons";
import "../main.css";
import "../Doctor/managepatients.css";
import { HashLink } from "react-router-hash-link";
function Medicalrecord() {
 
  

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const file = form.file.files[0];
    const notes = form.notes.value.trim();
    
    if (!file || !notes) {
      alert("Please upload a file and add notes.");
    }else{
      alert("Patient data saved successfully!");
    }

  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Patient Medical Folder" username="Dr. Mohamed" />

      <div className="dashboard-container">
        <h2 className="page-title">Patient Medical Folder</h2>

        <form className="medical-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Upload Patient Report (PDF):</label>
            <input
              type="file"
              name="file"
              accept="application/pdf"
            
            />
            {file && <p className="file-name">Selected: {file.name}</p>}
          </div>

          <div className="form-group">
            <label>Add Notes or Diagnosis:</label>
            <textarea
              rows="5"
              placeholder="Write your notes here..."
              name="notes"
            ></textarea>
          </div>

          <div className="button-group">
            <HashLink to= "/SuperDoctor/Managepatients">
              <BackButton />
            </HashLink>
            <SaveButton type="submit" />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default Medicalrecord;