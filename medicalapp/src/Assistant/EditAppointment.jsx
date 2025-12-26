import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { SaveButton, CancelButton } from "../components/buttons";
import axios from "axios";

function EditAppointment() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [appointment, setAppointment] = useState({ id: "", patient: "", selectedDoctor: "", date: "", timeSlot: "" });
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appRes, docRes] = await Promise.all([
          axios.get(`/Backend/Assistant/get_appointments.php?id=${id}`),
          axios.get('/Backend/Assistant/get_doctors.php')
        ]);
        if (appRes.data && !appRes.data.status) {
          setAppointment({
            id: appRes.data.appointment_id,
            patient: `${appRes.data.patient_name} ${appRes.data.patient_last_name}`,
            selectedDoctor: appRes.data.doctor_id,
            date: appRes.data.appointment_date,
            timeSlot: appRes.data.appointment_time.substring(0, 5)
          });
        }
        setDoctors(docRes.data);
      } catch (error) { console.error(error); } finally { setLoading(false); }
    };
    if (id) fetchData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/Backend/Assistant/update_appointment.php', {
        id: appointment.id,
        doctorId: appointment.selectedDoctor,
        date: appointment.date,
        timeSlot: appointment.timeSlot
      });
      if (res.data.status === 'success') { alert("Updated!"); navigate("/assistant/dashboard"); }
    } catch (e) { alert("Error updating"); }
  };

  if (loading) return <Layout role="assistant"><Navbar title="Edit" /></Layout>;

  return (
    <Layout role="assistant">
      <Navbar title="Modify Appointment" username="Assistant" />
      <div className="dashboard-container">
        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="form-group"><label>Patient</label><input type="text" value={appointment.patient} disabled /></div>
          <div className="form-group"><label>Doctor</label><select value={appointment.selectedDoctor} onChange={(e) => setAppointment({ ...appointment, selectedDoctor: e.target.value })}>{doctors.map(d => <option key={d.id} value={d.id}>{d.fullname}</option>)}</select></div>
          <div className="form-group"><label>Date</label><input type="date" value={appointment.date} onChange={(e) => setAppointment({ ...appointment, date: e.target.value })} /></div>
          <div className="form-button-center"><CancelButton onClick={() => navigate(-1)} /><SaveButton type="submit" text="Save" /></div>
        </form>
      </div>
    </Layout>
  );
}

export default EditAppointment;