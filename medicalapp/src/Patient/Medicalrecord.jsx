import React, { useState, useRef } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "../Doctor/managepatients.css";
import { useNavigate } from "react-router-dom";


function Medicalrecord() {
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState(null);
  const [filesList] = useState([
    {
      id: "r1",
      name: "gastrology documents.pdf",
      url: "/files/gastrology documents.pdf",
    },
    { id: "r2", name: "neurology documents.pdf", url: "/files/neurology documents.pdf" },
    { id: "r3", name: "dermatology documents.pdf", url: "/files/dermatology documents.pdf" },
  ]);
  const [selectedFileUrl, setSelectedFileUrl] = useState("");
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSelectChange = (e) => {
    setSelectedFileUrl(e.target.value);
  };

  const handleDownloadSelected = () => {
    if (!selectedFileUrl) {
      alert("Please select a file to download.");
      return;
    }
    const link = document.createElement("a");
    link.href = selectedFileUrl;
    
    const parts = selectedFileUrl.split("/");
    link.download = parts[parts.length - 1] || "download";
    document.body.appendChild(link);
    link.click();
    link.remove();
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
            <label htmlFor="existing-files">Available files:</label>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <select
                id="existing-files"
                className="file-select"
                value={selectedFileUrl}
                onChange={handleSelectChange}
              >
                <option value="">Select file</option>
                {filesList.map((f) => (
                  <option key={f.id} value={f.url}>
                    {f.name}
                  </option>
                ))}
              </select>
              <button type="button" className="download-file-btn" onClick={handleDownloadSelected}>
                Download
              </button>
            </div>
          </div>

          


          <div className="button-group">
            <HashLink to= "/Patient/Dashboard">
              <BackButton />
            </HashLink>
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default Medicalrecord;