import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { BackButton, SaveButton } from "../components/buttons";
import "./modifypatient.css";

function AddConsultation() {
  const { patientId } = useParams(); // get ID from URL
  const [loading, setLoading] = useState(false);
  const [patientName, setPatientName] = useState("");

  useEffect(() => {
    if (!patientId) return;

    axios
      .get(`http://localhost/Backend/Doctor/GetPatient.php?patient_id=${patientId}`)
      .then((res) => {
        if (res.data.name && res.data.last_name) {
          setPatientName(`${res.data.name} ${res.data.last_name}`);
        } else {
          setPatientName("Unknown patient");
        }
      })
      .catch((err) => {
        console.error("Failed to fetch patient:", err);
        setPatientName("Unknown patient");
      });
  }, [patientId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const data = {
      patient_id: Number(patientId),
      date: form.date.value,
      diagnosis: form.diagnosis.value.trim(),
      prescription: form.prescription.value.trim(),
      notes: form.notes.value.trim(),
    };

    // Validate required fields
    const missing = [];
    if (!data.patient_id) missing.push("patient_id");
    if (!data.date) missing.push("date");
    if (!data.diagnosis) missing.push("diagnosis");
    if (!data.prescription) missing.push("prescription");

    if (missing.length > 0) {
      return alert("Please fill required fields: " + missing.join(", "));
    }

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost/Backend/Doctor/AddConsultation.php",
        data,
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data.success) {
        alert(res.data.success);
        window.location.href = `/Doctor/Consultations/${patientId}`;
      } else if (res.data.error) {
        alert("Error: " + res.data.error);
      }
    } catch (err) {
      if (err.response) {
        console.error("Server error:", err.response.data);
        alert("Server error: " + JSON.stringify(err.response.data));
      } else {
        console.error(err);
        alert("Network error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />
      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Add Consultation</h2>

          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>Patient ID</label>
              <input type="text" value={patientId || ''} disabled />
            </div>

            <div id="grp">
              <label>Patient Name</label>
              <input type="text" value={patientName} disabled />
            </div>

            <div id="grp">
              <label>Date *</label>
              <input type="date" name="date" />
            </div>

            <div id="grp">
              <label>Diagnosis *</label>
              <input type="text" name="diagnosis" placeholder="Enter diagnosis" />
            </div>

            <div id="grp">
              <label>Prescription *</label>
              <textarea name="prescription" placeholder="Enter prescription" />
            </div>

            <div id="grp">
              <label>Notes</label>
              <textarea name="notes" placeholder="Optional notes" />
            </div>

            <div id="btn">
              <HashLink to={`/Doctor/Consultations/${patientId}`}>
                <BackButton />
              </HashLink>
              <SaveButton type="submit" disabled={loading} />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddConsultation;
