import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./Appointement.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Appointement() {
  const [appointments, setAppointments] = useState({ upcoming: [], past: [] });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        // Ensure the URL is exactly where your PHP file is located
        const res = await axios.get(
          "http://localhost/Backend/patient/GetAppointments.php",
          {
            withCredentials: true,
            headers: {
              'Cache-Control': 'no-cache',
              'Pragma': 'no-cache',
              'Expires': '0',
            }
          }
        );

        if (res.data && res.data.success) {
          setAppointments(res.data);
        } else {
          // If the PHP script sends success: false, it means the session is dead
          console.warn("Backend session invalid:", res.data.error);
          navigate("/Access/Login");
        }
      } catch (err) {
        // We only navigate to login if the server specifically says 401 (Unauthorized)
        if (err.response && err.response.status === 401) {
          console.error("Unauthorized: Redirecting to login");
          navigate("/Access/Login");
        } else {
          // Log other errors (like 500 or Network Error) without kicking the user out
          console.error("Server or Network Error:", err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [navigate]);

  // Filtering for the Search bar
  const filteredPast = (appointments.past || []).filter(appt =>
    appt.doctor_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout role="patient">
      <Navbar title="Appointments" username="Patient" />
      <div className="appointmentcontainer">
        <h2 className="page-title">My Appointments</h2>
        <div className="search">
          <input
            type="text"
            placeholder="Search by doctor name..."
            className="search-input"
            autoComplete="off" // Resolves the DOM warning for autocomplete
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p style={{ textAlign: "center", padding: "20px" }}>Loading appointments...</p>
        ) : (
          <>
            <div className="appointments-section">
              <h3>Upcoming Appointments</h3>
              {appointments.upcoming && appointments.upcoming.length > 0 ? (
                appointments.upcoming.map((appt) => (
                  <div key={appt.appointment_id} className="appointment-card current">
                    <p><strong>Doctor:</strong> Dr. {appt.doctor_name}</p>
                    <p><strong>Date:</strong> {appt.date}</p>
                    <p><strong>Time:</strong> {appt.time}</p>
                    <button className="cancel-btn">Cancel</button>
                  </div>
                ))
              ) : (
                <p className="no-data">No upcoming appointments found.</p>
              )}
            </div>

            <div className="appointments-section">
              <h3>Past History</h3>
              {filteredPast.length > 0 ? (
                filteredPast.map((appt) => (
                  <div key={appt.appointment_id} className="appointment-card past">
                    <p><strong>Doctor:</strong> Dr. {appt.doctor_name}</p>
                    <p><strong>Date:</strong> {appt.date}</p>
                    <p><strong>Status:</strong> <span className="status-tag">{appt.status}</span></p>
                  </div>
                ))
              ) : (
                <p className="no-data">No past records found.</p>
              )}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}

export default Appointement;