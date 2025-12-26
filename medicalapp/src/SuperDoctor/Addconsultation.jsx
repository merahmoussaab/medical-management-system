import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import { useNavigate, useLocation } from "react-router-dom";
import "../Doctor/modifypatient.css";

function AddConsultation() {
  const navigate = useNavigate();
  const location = useLocation();
  const patient_id = location.state?.patient_id;
  const patient_name = location.state?.patient_name || "";

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!patient_id) {
      alert("Patient not selected");
      navigate("/SuperDoctor/Managepatients");
    }
  }, [patient_id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;

    const data = {
      patient_id: form.patient_id.value,
      consultation_date: form.date.value,
      diagnosis: form.diagnosis.value,
      prescription: form.prescription.value,
      notes: form.notes.value,
 
    };

    if (!data.patient_id || !data.consultation_date || !data.diagnosis || !data.prescription) {
      alert("Please fill all required fields.");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost/Backend/SuperDoctor/AddConsultation.php",
        data,
        { 
          headers: { "Content-Type": "application/json" },
          withCredentials: true 
        }
      );

      if (res.data.success) {
        alert("✅ Consultation added successfully!");
        navigate(`/SuperDoctor/Consultations/${data.patient_id}`);
      } else {
        alert(res.data.error || "Failed to add consultation");
      }
    } catch (err) {
      console.error(err);
      
      const errorMsg = err.response?.data?.error || "Server error";
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="SuperDoctor Dashboard" username="Dr. Rayan" />

      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Add Consultation</h2>

          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>Patient</label>
              <input type="text" value={patient_name} disabled />
              <input type="hidden" name="patient_id" value={patient_id} />
            </div>

            <div id="grp">
              <label>Date *</label>
              <input type="date" name="date" required />
            </div>

            <div id="grp">
              <label>Diagnosis *</label>
              <input type="text" name="diagnosis" placeholder="Enter diagnosis" required />
            </div>

            <div id="grp">
              <label>Prescription *</label>
              <textarea name="prescription" placeholder="Enter prescribed medications..." required />
            </div>

            <div id="grp">
              <label>Notes</label>
              <textarea name="notes" placeholder="Additional notes (optional)" />
            </div>

            <div id="btn">
              <BackButton onClick={() => navigate(-1)} />
              <SaveButton type="submit" disabled={loading} />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddConsultation;