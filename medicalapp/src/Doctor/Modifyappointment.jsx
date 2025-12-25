import React, { useEffect, useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import axios from "axios";
import "./modifypatient.css";

function ModifyAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState(null);

  // Fetch existing data when page loads
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await axios.get(`http://localhost/Backend/Doctor/GetAppointmentDetails.php?id=${id}`, { withCredentials: true });
        if (res.data.success) {
          const d = res.data.data;
          setAppointment({
            date: d.appointment_date,
            time: d.appointment_time,
            patient: `${d.name} ${d.last_name}`,
            status: d.appointment_status,
            notes: d.appointment_reason,
          });
        }
      } catch (err) { console.error(err); }
    };
    fetchDetails();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const data = {
      id: id,
      date: form.date.value,
      time: form.time.value,
      status: form.status.value,
      notes: form.notes.value,
    };

    try {
      const res = await axios.post("http://localhost/Backend/Doctor/UpdateAppointment.php", data, { withCredentials: true });
      if (res.data.success) {
        alert("✅ Appointment details saved successfully!");
        navigate(-1);
      }
    } catch (err) {
      alert("Error saving data");
    }
  };

  if (!appointment) return <Layout role="doctor"><Navbar title="Loading..." /></Layout>;

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />
      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Modify Appointment</h2>
          <form id="modifyform" onSubmit={handleSubmit}>
            {/* Kept your EXACT structure below */}
            <div id="grp">
              <label>Appointment Type *</label>
              <select name="type" defaultValue="Current Appointment">
                <option value="Current Appointment">🩺 Current Appointment</option>
                <option value="Past Appointment">📅 Past Appointment</option>
                <option value="Follow-up Appointment">🔁 Follow-up Appointment</option>
              </select>
            </div>
            <div id="grp">
              <label>Date *</label>
              <input type="date" name="date" defaultValue={appointment.date} />
            </div>
            <div id="grp">
              <label>Time *</label>
              <input type="time" name="time" defaultValue={appointment.time} />
            </div>
            <div id="grp">
              <label>Patient *</label>
              <input type="text" name="patient" defaultValue={appointment.patient} readOnly />
            </div>
            <div id="grp">
              <label>Status *</label>
              <select name="status" defaultValue={appointment.status}>
                <option value="Pending">🟡 Pending</option>
                <option value="Active">🟢 Active</option>
                <option value="Completed">🔵 Completed</option>
                <option value="Cancelled">🔴 Cancelled</option>
              </select>
            </div>
            <div id="grp">
              <label>Notes</label>
              <textarea name="notes" rows="3" defaultValue={appointment.notes} />
            </div>
            <div id="btn">
              <BackButton onClick={() => navigate(-1)} />
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default ModifyAppointment;