import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton , SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "../Doctor/managepatients.css";

function Medicalrecord() {
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your data saved successfully!");
  };

  return (
    <Layout role="patient">
      <Navbar title="Patient Medical Folder" username="Walid" />

      <div className="dashboard-container">
        <h2 className="page-title">Your Medical Folder</h2>

        <form className="medical-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Upload Patient Report (PDF):</label>
            <input
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
            />
            {file && <p className="file-name">Selected: {file.name}</p>}
          </div>

          <div className="form-group">
            <label>Add Notes or Diagnosis:</label>
            <textarea
              rows="5"
              placeholder="Write your notes here..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>
          </div>

          <div className="button-group">
            <HashLink to= "/Patient/Dashboard">
              <BackButton />
            </HashLink>
            <SaveButton onClick={handleSubmit} />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default Medicalrecord;