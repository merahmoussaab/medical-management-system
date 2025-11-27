import React from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./managepatients.css";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function ModifyConsultation() {
  const { id } = useParams();

  const consultations = [
    { id: "C001", name: "John Doe", date: "2025-10-31", diagnosis: "Flu", prescription: "Paracetamol", notes: "Patient needs rest" },
    { id: "C002", name: "Jane Smith", date: "2025-10-29", diagnosis: "Headache", prescription: "Ibuprofen", notes: "Monitor blood pressure" },
    { id: "C003", name: "Robert Johnson", date: "2025-10-25", diagnosis: "Back Pain", prescription: "Muscle Relaxant", notes: "Follow-up in 1 week" },
  ];

  const consultation = consultations.find((c) => c.id === id);

  if (!consultation) return <p>Consultation not found.</p>;

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const diagnosis = form.diagnosis.value.trim();
    const prescription = form.prescription.value.trim();
    const notes = form.notes.value.trim();

    if (!diagnosis || !prescription) {
      alert("Please fill in all required fields.");
      return;
    }

    const textRegex = /^[A-Za-z0-9\s.,()-]+$/;

    if (!textRegex.test(diagnosis)) {
      alert("Diagnosis can only contain letters and numbers");
      return;
    }

    if (!textRegex.test(prescription)) {
      alert("Prescription can only contain letters and numbers");
      return;
    }

    alert("Consultation updated successfully!");
  };

  return (
    <Layout role="doctor">
      <Navbar title="Modify Consultation" username="Dr. Rayan" />

      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Modify Consultation — {consultation.id}</h2>

          <form id="modifyform" onSubmit={handleSubmit}>

            <div id="grp">
              <label>Diagnosis *</label>
              <input
                type="text"
                name="diagnosis"
                defaultValue={consultation.diagnosis}
                placeholder="Enter diagnosis"
              />
            </div>

            <div id="grp">
              <label>Prescription *</label>
              <input
                type="text"
                name="prescription"
                defaultValue={consultation.prescription}
                placeholder="Enter prescription"
              />
            </div>

            <div id="grp">
              <label>Notes</label>
              <textarea
                name="notes"
                rows="3"
                defaultValue={consultation.notes}
                placeholder="Enter notes (optional)"
              ></textarea>
            </div>

            <div id="btn">
              <HashLink to="/Doctor/Consultations">
                <BackButton />
              </HashLink>

              <SaveButton type="submit" />
            </div>

          </form>
        </div>
      </div>
    </Layout>
  );
}

export default ModifyConsultation;
