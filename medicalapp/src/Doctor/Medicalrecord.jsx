import React, { useState } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "./managepatients.css";

function Medicalrecord() {
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) return alert("Please upload a PDF file");
    if (!notes.trim()) return alert("Please add notes");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("notes", notes);

    try {
      const res = await axios.post(
        "http://localhost/Backend/Doctor/MedicalRecord.php",
        formData
      );

      if (res.data?.success) {
        alert(res.data.success);
        window.location.href = "/Doctor/Managepatients";
      } else if (res.data?.error) {
        alert("Error: " + res.data.error);
      } else {
        alert("Unexpected server response");
      }
    } catch (err) {
      console.error(err);
      alert("Server connection failed");
    }
  };

  return (
    <Layout role="doctor">
      <Navbar title="Patient Medical Folder" username="Dr. Rayan" />

      <div className="dashboard-container">
        <h2 className="page-title">Patient Medical Folder</h2>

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
            />
          </div>

          <div className="button-group">
            <HashLink to="/Doctor/Managepatients">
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
