import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";

const name="Dr. Ryan";
function DoctorDashboard() {
  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username={name} />

      <div className="doctor-dashboard-container">
        <h2 className="doctor-dashboard-header">Welcome, {name}</h2>

      </div>
    </Layout>
  );
}

export default DoctorDashboard;
