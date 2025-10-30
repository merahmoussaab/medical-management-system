import React, { useState } from "react";
import "./dashboard.css";

export default function DoctorDashboard({ onLogout }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="dashboard-page">
      <h2>Doctor Dashboard</h2>

      <div className="dashboard-buttons">
        <button className="btn">Manage Patients</button>
        <button className="btn">Appointment Calendar</button>
        <button className="btn">Availability</button>
      </div>

      {!confirming ? (
        <button className="btn logout" onClick={() => setConfirming(true)}>
          Log out
        </button>
      ) : (
        <div>
          <p>Confirm logout?</p>
          <button className="btn confirm" onClick={onLogout}>
            Confirm
          </button>
          <button className="btn cancel" onClick={() => setConfirming(false)}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}