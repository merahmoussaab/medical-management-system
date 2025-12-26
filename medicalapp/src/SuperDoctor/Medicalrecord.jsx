import React, { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";


function MedicalrecordD() {
  const { id } = useParams();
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
    formData.append("patient_id", id);

    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost/Backend/SuperDoctor/MedicalRecord.php",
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


  const handleDownloadPreview = () => {
    if (!file) return alert("No file selected to download.");
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Preview_Patient_${id}_Record.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Patient Record" username="Dr. Mohamed" />
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>Upload Record for Patient #{id}</h2>
          <hr style={styles.divider} />
          
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Select PDF Report:</label>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setFile(e.target.files[0])}
                style={styles.fileInput}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Notes / Diagnosis:</label>
              <textarea
                rows="5"
                placeholder="Enter clinical notes here..."
                style={styles.textarea}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                required
              />
            </div>

            <div style={styles.buttonGroup}>
              <BackButton onClick={() => navigate(-1)} />
              
       
              <button 
                type="button" 
                onClick={handleDownloadPreview} 
                style={file ? styles.downloadBtn : styles.disabledBtn}
                disabled={!file}
              >
                📥 Download Preview
              </button>

              <SaveButton type="submit" disabled={loading} />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}


const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px 20px",
    backgroundColor: "#f4f7f6",
    minHeight: "100vh",
  },
  card: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    width: "100%",
    maxWidth: "600px",
  },
  title: {
    fontSize: "24px",
    color: "#333",
    marginBottom: "10px",
  },
  divider: {
    border: "0",
    borderTop: "1px solid #eee",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontWeight: "600",
    color: "#555",
    fontSize: "14px",
  },
  fileInput: {
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    backgroundColor: "#fafafa",
  },
  textarea: {
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "16px",
    resize: "vertical",
    outline: "none",
    transition: "border 0.3s",
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "10px",
    gap: "10px"
  },
  downloadBtn: {
    padding: "10px 15px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
  },
  disabledBtn: {
    padding: "10px 15px",
    backgroundColor: "#ccc",
    color: "#666",
    border: "none",
    borderRadius: "6px",
    cursor: "not-allowed",
    fontSize: "14px",
  }
};

export default MedicalrecordD;