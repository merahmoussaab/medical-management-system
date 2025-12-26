import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { SaveButton, CancelButton } from "../components/buttons";
import axios from "axios";

function EditPatient() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [patient, setPatient] = useState({ id: "", name: "", lastName: "", email: "", phoneNumber: "", address: "", birthdate: "" });

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const res = await axios.get(`/Backend/Assistant/get_patients.php?id=${id}`);
        if (res.data) {
          setPatient({
            id: res.data.id,
            name: res.data.name,
            lastName: res.data.last_name,
            email: res.data.email,
            phoneNumber: res.data.pn,
            address: res.data.address,
            birthdate: res.data.dob
          });
        }
      } catch (e) { console.error(e); } finally { setLoading(false); }
    };
    if (id) fetchPatient();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/Backend/Assistant/update_patient.php', patient);
      if (res.data.status === 'success') { alert("Updated!"); navigate("/assistant/patients"); }
    } catch (e) { alert("Error updating"); }
  };

  if (loading) return <Layout role="assistant"><Navbar title="Edit" /></Layout>;

  return (
    <Layout role="assistant">
      <Navbar title="Modify Patient" username="Assistant" />
      <div className="dashboard-container">
        <form className="patient-form" onSubmit={handleSubmit}>
          <div className="form-group"><label>First Name</label><input type="text" value={patient.name} onChange={(e) => setPatient({ ...patient, name: e.target.value })} /></div>
          <div className="form-group"><label>Last Name</label><input type="text" value={patient.lastName} onChange={(e) => setPatient({ ...patient, lastName: e.target.value })} /></div>
          <div className="form-group"><label>Email</label><input type="email" value={patient.email} onChange={(e) => setPatient({ ...patient, email: e.target.value })} /></div>
          <div className="form-button-center"><CancelButton onClick={() => navigate(-1)} /><SaveButton type="submit" text="Save" /></div>
        </form>
      </div>
    </Layout>
  );
}

export default EditPatient;