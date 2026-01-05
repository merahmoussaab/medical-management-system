import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "../Doctor/managepatients.css";
import axios from "axios";

function Medicalrecord() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFileUrl, setSelectedFileUrl] = useState("");

  const fetchRecords = async () => {
    try {
      const storedUser = localStorage.getItem("user");
      const user = storedUser ? JSON.parse(storedUser) : null;
      const patientId = user?.user_id || user?.id || 1;

      const res = await axios.get(`http://localhost/Backend/Patient/GetMedicalRecords.php?patient_id=${patientId}`);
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

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleSelectChange = (e) => {
    setSelectedFileUrl(e.target.value);
  };

  const handleDownloadSelected = () => {
    if (!selectedFileUrl) {
      alert("Please select a file to download");
      return;
    }
    // Ouvre le fichier dans un nouvel onglet
    window.open("http://localhost/Backend/" + selectedFileUrl, "_blank");
  };

  return (
    <Layout role="patient">
      <Navbar title="Patient Medical Folder" username="Walid" />

      <div className="dashboard-container">
        <h2 className="page-title">Your Medical Folder</h2>

        <div className="medical-form">
          {loading && <p>Loading records...</p>}

          <div className="form-group">
            <label htmlFor="existing-files">Available records (Notes & Files):</label>
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: "10px" }}>
              <select
                id="existing-files"
                className="file-select"
                value={selectedFileUrl}
                onChange={handleSelectChange}
                style={{ flex: 1 }}
              >
                <option value="">Select a record...</option>
                {records.map((rec) => (
                  <option key={rec.record_id} value={rec.record_file || ""}>
                    #{rec.record_id} {rec.record_notes ? `- ${rec.record_notes.substring(0, 40)}...` : ""}
                    {rec.record_file ? " (📎 File available)" : " (No File)"}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className="download-file-btn"
                onClick={handleDownloadSelected}
                disabled={!selectedFileUrl}
              >
                Download File
              </button>
            </div>

            {!loading && records.length === 0 && (
              <p style={{ marginTop: "10px", color: "#666" }}>No records found.</p>
            )}
          </div>

          <div className="button-group" style={{ marginTop: "30px", borderTop: "1px solid #eee", paddingTop: "20px" }}>
            <HashLink to="/Patient/Dashboard">
              <BackButton />
            </HashLink>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Medicalrecord;