import React, { useState } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import { useParams, useNavigate } from "react-router-dom";
import "../main.css";
import "./managepatients.css";

function Medicalrecord() {
  const { id } = useParams(); // Patient ID from URL
  const navigate = useNavigate();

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
    formData.append("patient_id", id); // Pass patient ID to backend

    try {
      const res = await axios.post(
        "http://localhost/Backend/Doctor/MedicalRecord.php",
        formData
      );

      if (res.data?.success) {
        alert(res.data.success);
        navigate("/Doctor/Managepatients"); // Redirect after success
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
      <Navbar title="Add Patient Medical Record" username="Dr. Rayan" />

      <div className="dashboard-container">
        <h2 className="page-title">Add Medical Record</h2>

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
            <BackButton onClick={() => navigate("/Doctor/Managepatients")} />
            <SaveButton type="submit" />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default Medicalrecord;
