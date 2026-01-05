import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./Appointement.css";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

axios.defaults.withCredentials = true;

function Appointement() {
  const [appointments, setAppointments] = useState({ upcoming: [], past: [] });
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppointments = async () => {
      const storedUser = localStorage.getItem("user");
      const user = storedUser ? JSON.parse(storedUser) : null;
      const userId = user?.id || user?.user_id;

      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`http://localhost/Backend/patient/GetAppointments.php?id=${userId}`);
        if (res.data && res.data.success) {
          setAppointments({
            upcoming: Array.isArray(res.data.upcoming) ? res.data.upcoming : [],
            past: Array.isArray(res.data.past) ? res.data.past : []
          });
          setUserName(res.data.username);
        }
      } catch (err) {
        console.error("Erreur API :", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  const filteredUpcoming = (appointments.upcoming || []).filter(appt =>
    appt.doctor_name?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredPast = (appointments.past || []).filter(appt =>
    appt.doctor_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout role="patient">
      <Navbar title="Appointments" username={userName || "Patient"} />

      <div className="appointmentcontainer">
        <div className="appointment-header">
          <h2 className="page-title">My Appointments</h2>
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Search by doctor name..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="loading-text">Loading data from database...</p>
        ) : (
          <>
            <div className="appointments-section">
              <h3>Upcoming Appointments</h3>
              {filteredUpcoming.length > 0 ? (
                filteredUpcoming.map((appt) => (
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
            
            {/* ACTION EN BAS DE PAGE */}
            <div className="bottom-actions" style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
               <button className="back-btn-gray" onClick={() => navigate(-1)}>
                 <span className="arrow">←</span> Back
               </button>

               <Link to="/Patient/AddAppointement" className="request-appointment-btn">
                Request Appointment
              </Link>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}

export default Appointement;