import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./Appointement.css";
import "../main.css"
import { useState, useEffect } from "react";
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
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user || !user.user_id) {
          alert("User not logged in");
          navigate("/Access/Login");
          return;
        }

        const res = await axios.get(`http://localhost/Backend/patient/GetAppointments.php?patient_id=${user.user_id}`);
        if (res.data.success) {
          setAppointments(res.data);
        } else {
          console.error(res.data.error);
        }
      } catch (err) {
        alert("Erreur de chargement des rendez-vous");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  const filteredPast = appointments.past.filter(appt =>
    appt.doctor_name.toLowerCase().includes(search.toLowerCase()) ||
    appt.cabinet_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout role="patient">
      <Navbar title="Appointments" username="Patient" />



      <div className="appointmentcontainer">
        <h2 className="page-title">My Appointments</h2>
        <div className="search">
          <input
            type="text"
            placeholder="Search Appointments by ID, name, or email..."
            className="search-input"
          />
        </div>

        <div className="appointments-section">
          <h3>Upcoming Appointments</h3>
          {appointments.upcoming && appointments.upcoming.length > 0 ? (
            appointments.upcoming.map((appt) => (
              <div key={appt.appointment_id} className="appointment-card current">
                <p><strong>Doctor:</strong> {appt.doctor_name}</p>
                <p><strong>Cabinet:</strong> {appt.cabinet_name}</p>
                <p><strong>Date:</strong> {appt.date}</p>
                <p><strong>Time:</strong> {appt.time}</p>
                <button className="cancel-btn">Cancel</button>
              </div>
            ))
          ) : (
            <p>No upcoming appointments.</p>
          )}
        </div>

        <div className="appointments-section">
          <h3>Past Appointments</h3>
          {filteredPast && filteredPast.length > 0 ? (
            filteredPast.map((appt) => (
              <div key={appt.appointment_id} className="appointment-card past">
                <p><strong>Doctor:</strong> {appt.doctor_name}</p>
                <p><strong>Cabinet:</strong> {appt.cabinet_name}</p>
                <p><strong>Date:</strong> {appt.date}</p>
                <p><strong>Status:</strong> {appt.status}</p>
              </div>
            ))
          ) : (
            <p>No past appointments found.</p>
          )}
        </div>

        <div className="add-appointment">
          <p>Need a new appointment?</p>
          <button
            className="add-btn"
            onClick={() => (window.location.href = "/Patient/Addappointement")}
          >
            Request New Appointment
          </button>
        </div>
      </div>
    </Layout>
  );
}

export default Appointement;
