import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./Dashboard.css";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

function Dashboard() {

  const data = {
    labels: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    datasets: [
      {
        label: "Patients",
        data: [5, 8, 6, 10, 7, 4, 9],
        fill: true,
        borderColor: "#0d9488",
        backgroundColor: "rgba(13, 148, 136, 0.1)",
        pointBackgroundColor: "#0d9488",
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: true, position: "top" },
      tooltip: {
        backgroundColor: "#0d9488",
        titleColor: "#fff",
        bodyColor: "#fff",
      },
    },
    scales: {
      x: {
        grid: { display: true , color: "rgba(0,0,0,0.05)" },
        ticks: { color: "#000000ff" },
      },
      y: {
        beginAtZero: true,
        ticks: { color: "#333", stepSize: 2 },
        grid: { display: true , color: "rgba(0,0,0,0.05)" },
      },
    },
  };

  return (
    <Layout role="assistant">
      <Navbar title="Assistant Dashboard" username="Assistant" />

      <div className="assistant-dashboard-container">
        <h2 className="assistant-dashboard-header">Welcome, Assistant</h2>

        <div className="chart-section">
          <h3>Weekly Patient Overview</h3>
          <div className="chart-container">
            <Line data={data} options={options} />
          </div>
        </div>

        <div className="assistant-actions-grid">
          <div className="assistant-action-card">
            <h3>Patients List</h3>
            <p>View and manage patients</p>
          </div>

          <div className="assistant-action-card">
            <h3>Add Appointment</h3>
            <p>Schedule new appointments</p>
          </div>

          <div className="assistant-action-card">
            <h3>Appointment Calendar</h3>
            <p>View doctors' schedules and appointments</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
