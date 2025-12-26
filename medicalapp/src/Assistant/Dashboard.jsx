import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./Dashboard.css";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler } from "chart.js";
import axios from "axios";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler);

function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ patients_count: 0, appointments_count: 0, doctors_count: 0, chart_data: { labels: [], data: [] } });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('/Backend/Assistant/dashboard_stats.php');
        setStats(response.data);
      } catch (error) { console.error(error); } finally { setLoading(false); }
    };
    fetchStats();
  }, []);

  const chartData = {
    labels: stats.chart_data?.labels?.length > 0 ? stats.chart_data.labels : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [{ label: "Registrations", data: stats.chart_data?.data || [0, 0, 0, 0, 0, 0, 0], fill: true, borderColor: "#0d9488", backgroundColor: "rgba(13, 148, 136, 0.1)", tension: 0.4 }],
  };

  if (loading) return <Layout role="assistant"><Navbar title="Dashboard" /></Layout>;

  return (
    <Layout role="assistant">
      <Navbar title="Assistant Dashboard" username="Assistant" />
      <div className="assistant-dashboard-container">
        <div className="assistant-stats-grid">
          <div className="assistant-stat-card"><div className="stat-value">{stats.patients_count}</div><div className="stat-label">Total Patients</div></div>
          <div className="assistant-stat-card"><div className="stat-value">{stats.appointments_count}</div><div className="stat-label">Total Appointments</div></div>
          <div className="assistant-stat-card"><div className="stat-value">{stats.doctors_count}</div><div className="stat-label">Total Doctors</div></div>
        </div>
        <div className="chart-section"><Line data={chartData} /></div>
      </div>
    </Layout>
  );
}

export default Dashboard;