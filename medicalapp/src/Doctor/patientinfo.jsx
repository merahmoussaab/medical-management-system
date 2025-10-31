import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "./patientlist.css";

const PatientInfo = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const patient = location.state?.patient;

  if (!patient) {
    return (
      <div className="container">
        <h1>🏥 medicalapp</h1>
        <fieldset>
          <legend>Patient Information</legend>
          <p>No patient data found.</p>
          <button className="secondary" onClick={() => navigate("/")}>
            ⬅ Back
          </button>
        </fieldset>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>🏥 medicalapp</h1>
      <fieldset className="patient-view">
        <legend>Patient Information</legend>

        <div className="patient-box">
          {/* Top section with avatar, name, and modify button */}
          <div className="patient-top">
            <div className="patient-avatar">👤</div>
            <span className="patient-name">{patient.name}</span>
            <button
              className="edit-btn"
              onClick={() =>
                navigate(`/modifypatient/${id}`, { state: { patient } })
              }
            >
              ✏️
            </button>
          </div>

          {/* Main menu buttons */}
          <div className="patient-menu">
            <button className="secondary">Appointments</button>
            <button className="secondary">Medical Record</button>
            <button className="secondary">Consultation</button>
          </div>

          {/* Back button */}
          <div className="patient-back">
            <button className="danger" onClick={() => navigate("/")}>
              Back
            </button>
          </div>
        </div>
      </fieldset>
    </div>
  );
};

export default PatientInfo;
