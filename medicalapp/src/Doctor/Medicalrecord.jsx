import React, { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";

function Medicalrecord() {
  const { id } = useParams(); // This catches '16' from your URL
  const navigate = useNavigate();
  
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a PDF file.");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("notes", notes);
    formData.append("patient_id", id); // Matches PHP $_POST['patient_id']

    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost/Backend/Doctor/MedicalRecord.php", 
        formData, 
        { withCredentials: true }
      );

      if (res.data.success) {
        alert("✅ Record Uploaded!");
        navigate("/Doctor/Managepatients");
      } else {
        alert("❌ Error: " + res.data.error);
      }
    } catch (err) {
      alert("Server error during upload.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout role="doctor">
      <Navbar title="Patient Record" username="Dr. Rayan" />
      <div className="dashboard-container">
        <h2 style={{marginTop: "20px"}}>Upload Record for Patient #{id}</h2>
        <form onSubmit={handleSubmit} style={{display: "flex", flexDirection: "column", gap: "15px", maxWidth: "500px"}}>
          <div>
            <label>Select PDF Report:</label>
            <input 
              type="file" 
              accept="application/pdf" 
              onChange={(e) => setFile(e.target.files[0])} 
              required 
            />
          </div>
          <div>
            <label>Notes / Diagnosis:</label>
            <textarea 
              rows="4"
              style={{width: "100%"}}
              value={notes} 
              onChange={(e) => setNotes(e.target.value)} 
              required
            />
          </div>
          <div className="button-group">
            <BackButton onClick={() => navigate(-1)} />
            <SaveButton type="submit" disabled={loading} />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default Medicalrecord;