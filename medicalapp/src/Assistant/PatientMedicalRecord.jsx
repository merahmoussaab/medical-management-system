import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { BackButton } from "../components/buttons";
import axios from "axios";

function PatientMedicalRecord() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({ patient: {}, record: {}, consultations: [] });

  useEffect(() => {
    const fetchRecord = async () => {
      try {
        const res = await axios.get(`/Backend/Assistant/get_medical_record.php?patient_id=${id}`);
        if (res.data) setData(res.data);
      } catch (e) { console.error(e); } finally { setLoading(false); }
    };
    if (id) fetchRecord();
  }, [id]);

  if (loading) return <Layout role="assistant"><Navbar title="Record" /></Layout>;

  return (
    <Layout role="assistant">
      <Navbar title="Medical Record" username="Assistant" />
      <div className="dashboard-container">
        <div className="page-header"><BackButton onClick={() => navigate(-1)} /><h2>{data.patient.name}'s Record</h2></div>
        <div className="card"><h3>Notes</h3><p>{data.record?.record_notes || "No notes."}</p></div>
        <div className="consultations-section">
          <h3>History</h3>
          <table className="patients-table">
            <thead><tr><th>Date</th><th>Doctor</th><th>Diagnosis</th></tr></thead>
            <tbody>{data.consultations.map(c => <tr key={c.consultation_id}><td>{c.consultation_date}</td><td>{c.doctor_name}</td><td>{c.consultation_diagnosis}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}

export default PatientMedicalRecord;