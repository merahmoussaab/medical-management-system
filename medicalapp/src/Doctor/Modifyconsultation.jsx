import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { BackButton, SaveButton } from "../components/buttons";
import axios from "axios";
import "./managepatients.css";

function ModifyConsultation() {
  const { id } = useParams();
  const [consultation, setConsultation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConsultation = async () => {
      try {
        const res = await axios.get("http://localhost/Backend/Doctor/Consultation.php");
        const c = (res.data || []).find((c) => c.id.toString() === id.toString());
        setConsultation(c);
      } catch (err) {
        console.error(err);
        alert("Failed to load consultation");
      } finally {
        setLoading(false);
      }
    };
    fetchConsultation();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!consultation) return;

    const form = e.target;
    const data = {
      consultation_id: consultation.id,
      diagnosis: form.diagnosis.value.trim(),
      prescription: form.prescription.value.trim(),
      notes: form.notes.value.trim()
    };

    if (!data.diagnosis || !data.prescription) return alert("Please fill in all required fields.");

    try {
      const res = await axios.post(
        "http://localhost/Backend/Doctor/Modifyconsultation.php",
        data,
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data?.success) {
        alert(res.data.success);
        window.location.href = "/Doctor/Consultations";
      } else if (res.data?.error) {
        alert(res.data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Server connection failed.");
    }
  };

  if (loading) return <p>Loading consultation...</p>;
  if (!consultation) return <p>Consultation not found.</p>;

  return (
    <Layout role="doctor">
      <Navbar title="Modify Consultation" username="Dr. Rayan" />
      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Modify Consultation — {consultation.id}</h2>

          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>Diagnosis *</label>
              <input type="text" name="diagnosis" defaultValue={consultation.diagnosis} />
            </div>
            <div id="grp">
              <label>Prescription *</label>
              <textarea name="prescription" defaultValue={consultation.prescription} />
            </div>
            <div id="grp">
              <label>Notes</label>
              <textarea name="notes" defaultValue={consultation.notes} />
            </div>
            <div id="btn">
              <HashLink to="/Doctor/Consultations"><BackButton /></HashLink>
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default ModifyConsultation;
