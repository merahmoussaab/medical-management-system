import React, { useState, useRef } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "../Doctor/managepatients.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function Medicalrecord() {
  const [records, setRecords] = useState([]);
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedFileUrl, setSelectedFileUrl] = useState(""); 

  const navigate = useNavigate();
  const fileInputRef = useRef(null); 

  const fetchRecords = async () => {
    try {
      const res = await axios.get("http://localhost/Backend/Patient/GetMedicalRecords.php");
      if (res.data.success) {
        setRecords(res.data.records);
      }
    } catch (err) {
      console.error(err);
      alert("Erreur lors du chargement du dossier médical");
    } finally {
      setLoading(false);
    }
  };

  
  React.useEffect(() => {
    fetchRecords();
  }, []);


  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSelectChange = (e) => {
    setSelectedFileUrl(e.target.value);
  }

  const handleDownloadSelected = () => {
    if (!selectedFileUrl) {
      alert("Please select a file to download");
      return;
    }
    
    window.open("http://localhost/Backend/" + selectedFileUrl, "_blank");
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!notes.trim() && !file) {
      alert("Veuillez ajouter une note ou un fichier.");
      return;
    }

    setSubmitting(true);

    const formData = new FormData();
    formData.append("notes", notes);
    if (file) {
      formData.append("file", file);
    }

    try {
      const res = await axios.post(
        "http://localhost/Backend/Patient/UploadsMedicalRecords.php",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      

      
      fetchRecords();

      setNotes("");
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setSelectedFileUrl(""); 
    } catch (err) {
      alert("Erreur : " + (err.response?.data?.error || "Échec de l'ajout"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout role="patient">
      <Navbar title="Patient Medical Folder" username="Walid" />

      <div className="dashboard-container">
        <h2 className="page-title">Your Medical Folder</h2>

        <form className="medical-form" onSubmit={handleSubmit}>

          
          {loading && <p>Loading records...</p>}

          <div className="form-group">
            <label htmlFor="existing-files">Available records (Notes & Files):</label>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <select
                id="existing-files"
                className="file-select"
                value={selectedFileUrl}
                onChange={handleSelectChange}
              >
                <option value="">Select a record...</option>
                {records.map((rec) => (
                  <option key={rec.record_id} value={rec.record_file || ""}>
                   
                    #{rec.record_id} {rec.record_notes ? `- ${rec.record_notes.substring(0, 30)}...` : ""} {rec.record_file ? "(File)" : "(No File)"}
                  </option>
                ))}
              </select>
              <button type="button" className="download-file-btn" onClick={handleDownloadSelected} disabled={!selectedFileUrl}>
                Download File
              </button>
            </div>
            
            {selectedFileUrl === "" && records.length === 0 && !loading && <small>No records found.</small>}
          </div>

          <div className="form-group">
            <label>Add New Note:</label>
            <textarea
              className="form-control"
              rows="3"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Enter medical notes..."
            ></textarea>
          </div>

          <div className="form-group">
            <label>Upload File:</label>
            <input
              type="file"
              className="form-control"
              onChange={handleFileChange}
              ref={fileInputRef}
            />
          </div>

          <div className="button-group" style={{ marginTop: "20px" }}>
            <button type="submit" className="save-btn" disabled={submitting}>
              {submitting ? "Saving..." : "Save Record"}
            </button>

            <HashLink to="/Patient/Dashboard">
              <BackButton />
            </HashLink>
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default Medicalrecord;