import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton , SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "../Doctor/managepatients.css";
import { useNavigate } from "react-router-dom";


function Medicalrecord() {
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const file = form.file.files[0];
    const notes = form.notes.value.trim();
    if (!file || !notes) {
      alert("Please upload before saving.");
      return;
    }
    alert("Your data saved successfully!");
    navigate("/Patient/Dashboard");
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
              name="file"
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
              name="notes"
            ></textarea>
          </div>

          <div className="button-group">
            <HashLink to= "/Patient/Dashboard">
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