import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { BackButton } from "../components/buttons";
import axios from "axios";

function AppointmentInfo() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const response = await axios.get(`/Backend/Assistant/get_appointments.php?id=${id}`);
        if (response.data && !response.data.status) {
          const data = response.data;
          setAppointment({
            id: data.appointment_id,
            patient: `${data.patient_name} ${data.patient_last_name}`,
            patientEmail: data.patient_email,
            patientPhone: data.patient_phone,
            doctor: data.doctor_name,
            doctorSpecialty: data.doctor_specialty,
            date: data.appointment_date,
            time: data.appointment_time.substring(0, 5),
            status: data.status || "Scheduled",
            notes: data.notes || "No notes available.",
          });
        } else {
          alert("Appointment not found");
          navigate("/assistant/dashboard");
        }
      } catch (error) {
        console.error("Error fetching appointment:", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchAppointment();
  }, [id, navigate]);

  if (loading) return <Layout role="assistant"><Navbar title="Info" /></Layout>;
  if (!appointment) return null;

  return (
    <Layout role="assistant">
      <Navbar title="Appointment Information" username="Assistant" />
      <div className="dashboard-container">
        <div className="page-header"><BackButton onClick={() => navigate(-1)} /><h2 className="page-title">Appointment Details</h2></div>
        <div className="appointment-info-grid">
          <div className="info-card"><h3>Patient</h3><p>{appointment.patient}</p><p>{appointment.patientEmail}</p></div>
          <div className="info-card"><h3>Doctor</h3><p>{appointment.doctor}</p><p>{appointment.doctorSpecialty}</p></div>
          <div className="info-card"><h3>Schedule</h3><p>{appointment.date} at {appointment.time}</p><p>Status: {appointment.status}</p></div>
        </div>
      </div>
    </Layout>
  );
}

export default AppointmentInfo;