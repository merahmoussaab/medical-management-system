import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { Line } from "react-chartjs-2";
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend,
  Filler 
} from "chart.js";
import { FaUserInjured, FaCalendarCheck, FaUserMd, FaChartLine, FaArrowUp } from "react-icons/fa";
import axios from "axios";
import "../main.css";
import "./assistant.css";

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

function Dashboard() {
  const [stats, setStats] = useState({
    patients_count: 0,
    appointments_count: 0,
    doctors_count: 0,
    chart_data: { labels: [], data: [] }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('http://localhost/Backend/Assistant/dashboard_stats.php', {
          withCredentials: true
        });
        setStats(response.data);
      } catch (error) {
        console.error("Dashboard Stats Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const chartDataConfig = {
    labels: stats.chart_data.labels,
    datasets: [
      {
        label: "Daily Appointments",
        data: stats.chart_data.data,
        borderColor: "#3498db",
        backgroundColor: "rgba(52, 152, 219, 0.1)",
        tension: 0.4,
        fill: true,
        pointRadius: 6,
        pointBackgroundColor: "#3498db",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { 
        backgroundColor: '#1e293b',
        padding: 12,
        titleFont: { size: 14 },
        bodyFont: { size: 13 },
        cornerRadius: 8
      }
    },
    scales: {
      y: { 
        beginAtZero: true, 
        grid: { color: "rgba(226, 232, 240, 0.6)", drawBorder: false },
        ticks: { color: "#64748b", font: { weight: '500' }, stepSize: 1 }
      },
      x: { 
        grid: { display: false },
        ticks: { color: "#64748b", font: { weight: '500' } }
      }
    }
  };

  if (loading) return <Layout role="assistant"><Navbar title="Loading Dashboard..." /></Layout>;

  return (
    <Layout role="assistant">
      <Navbar title="Assistant Dashboard" username="Assistant" />
      <div className="dashboard-container">
        
        {/* Premium Stat Cards */}
        <div className="stats-grid-premium">
          <div className="stat-card-formal card-blue">
            <div className="stat-icon-wrapper"><FaUserInjured /></div>
            <div className="stat-content">
              <p className="stat-subtitle">Total Patients</p>
              <h2 className="stat-number">{stats.patients_count}</h2>
              <div className="stat-status"><FaArrowUp /> <span>Live BDD Data</span></div>
            </div>
          </div>

          <div className="stat-card-formal card-green">
            <div className="stat-icon-wrapper"><FaCalendarCheck /></div>
            <div className="stat-content">
              <p className="stat-subtitle">Appointments</p>
              <h2 className="stat-number">{stats.appointments_count}</h2>
              <div className="stat-status"><span>Today's Total</span></div>
            </div>
          </div>

          <div className="stat-card-formal card-purple">
            <div className="stat-icon-wrapper"><FaUserMd /></div>
            <div className="stat-content">
              <p className="stat-subtitle">Total Doctors</p>
              <h2 className="stat-number">{stats.doctors_count}</h2>
              <div className="stat-status"><span>Active Staff</span></div>
            </div>
          </div>
        </div>

        {/* Professional Chart Section */}
        <div className="formal-chart-container">
          <div className="chart-header">
            <h3><FaChartLine /> Weekly Appointment Activity</h3>
            <span className="chart-badge">Last 7 Days</span>
          </div>
          <div className="chart-content">
            <Line data={chartDataConfig} options={chartOptions} />
          </div>
        </div>

      </div>
    </Layout>
  );
}

export default Dashboard;