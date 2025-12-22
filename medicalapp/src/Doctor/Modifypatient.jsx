import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import axios from "axios";
import "./modifypatient.css";

function ModifyPatient() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState({
    name: "",
    last_name: "",
    email: "",
    pn: "",
    address: "",
    dob: ""
  });

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const res = await axios.get(`http://localhost/Backend/Doctor/Modifypatient.php?id=${id}`);
        setPatient(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch patient data");
      }
    };
    fetchPatient();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost/Backend/Doctor/Modifypatient.php", {
        id,
        ...patient
      });

      if (res.data.status === "success") {
        alert("Patient updated successfully");
        navigate("/Doctor/Managepatients");
      } else {
        alert("Update failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />
      <div className="modify-container">
        <div className="main">
          <h2>Modify Patient</h2>
          <form onSubmit={handleSubmit}>
            <input value={patient.name} onChange={e => setPatient({...patient, name: e.target.value})} placeholder="First Name *"/>
            <input value={patient.last_name} onChange={e => setPatient({...patient, last_name: e.target.value})} placeholder="Last Name *"/>
            <input value={patient.email} onChange={e => setPatient({...patient, email: e.target.value})} placeholder="Email *"/>
            <input value={patient.pn} onChange={e => setPatient({...patient, pn: e.target.value})} placeholder="Phone *"/>
            <input value={patient.address} onChange={e => setPatient({...patient, address: e.target.value})} placeholder="Address"/>
            <input value={patient.dob} onChange={e => setPatient({...patient, dob: e.target.value})} type="date"/>
            <div>
              <BackButton onClick={() => navigate("/Doctor/Managepatients")} />
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default ModifyPatient;
