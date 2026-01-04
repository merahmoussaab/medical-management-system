import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { FaPhone, FaEnvelope, FaStethoscope } from "react-icons/fa";
import axios from "axios";

function AppointmentCalendar() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [selectedPatientId, setSelectedPatientId] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const baseUrl = 'http://localhost/Backend/Assistant';

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [patientsRes, doctorsRes, appointmentsRes] = await Promise.all([
        axios.get(`${baseUrl}/get_patients.php`, { withCredentials: true }),
        axios.get(`${baseUrl}/get_doctors.php`, { withCredentials: true }),
        axios.get(`${baseUrl}/get_appointments.php`, { withCredentials: true })
      ]);
      setPatients(patientsRes.data);
      setDoctors(doctorsRes.data);
      setAppointments(appointmentsRes.data);
      
      if (doctorsRes.data.length > 0 && !selectedDoctorId) {
        setSelectedDoctorId(doctorsRes.data[0].id.toString());
      }
    } catch (error) {
      console.error("Calendar Initialization Error:", error);
      setMessage("Error loading calendar data.");
    } finally {
      setLoading(false);
    }
  };

  const selectedDoctor = doctors.find(d => d.id.toString() === selectedDoctorId);
  const timeSlots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"];
  
  // Filtering appointments for the selected doctor and date
  const appointmentsForDoctorAndDate = appointments.filter(a => 
    a.doctorId.toString() === selectedDoctorId && a.date === selectedDate
  );
  
  const isSlotBooked = (time) => appointmentsForDoctorAndDate.some(a => a.time === time);

  async function handleSlotClick(time) {
    if (!selectedDoctorId) return setMessage("Please select a doctor first.");
    if (isSlotBooked(time)) return setMessage(`Slot ${time} is already booked.`);
    if (!selectedPatientId) return setMessage("Please select a patient first.");

    const patient = patients.find(p => p.id.toString() === selectedPatientId);
    if (!window.confirm(`Book ${time} for ${patient.name} ${patient.last_name}?`)) return;

    try {
      const res = await axios.post(`${baseUrl}/add_appointment.php`, {
        patientId: patient.id,
        doctorId: selectedDoctorId,
        date: selectedDate,
        timeSlot: time,
        cabinet: selectedDoctor.cabinet_id || 1
      }, { withCredentials: true });

      if (res.data.status === 'success') {
        alert("Booked successfully!");
        setMessage(`Booked successfully!`);
        fetchData(); // Refresh calendar to show the new appointment
      } else {
        alert("Booking Error: " + res.data.message);
      }
    } catch (error) {
      console.error("Booking Error:", error);
      alert("Error booking appointment");
    }
  }

  if (loading && doctors.length === 0) return <Layout role="assistant"><Navbar title="Calendar" /></Layout>;

  return (
    <Layout role="assistant">
      <Navbar title="Appointment Calendar" username="Assistant" />
      <div className="dashboard-container">
        <h2 className="page-title">Appointment Calendar</h2>
        
        {selectedDoctor && (
          <div className="doctor-card">
            <div className="doctor-info">
              <h3>{selectedDoctor.fullname}</h3>
              <p><FaStethoscope /> {selectedDoctor.specialty || 'General'}</p>
              <p><FaPhone /> {selectedDoctor.phone || "N/A"}</p>
              <p><FaEnvelope /> {selectedDoctor.email || "N/A"}</p>
            </div>
          </div>
        )}

        <div className="calendar-controls">
          <div className="control-item">
            <label>Doctor</label>
            <select value={selectedDoctorId} onChange={(e) => setSelectedDoctorId(e.target.value)}>
              {doctors.map(d => <option key={d.id} value={d.id}>{d.fullname}</option>)}
            </select>
          </div>
          <div className="control-item">
            <label>Date</label>
            <input 
              type="date" 
              value={selectedDate} 
              onChange={(e) => setSelectedDate(e.target.value)} 
              min={new Date().toISOString().split('T')[0]} 
            />
          </div>
          <div className="control-item">
            <label>Patient</label>
            <select value={selectedPatientId} onChange={(e) => setSelectedPatientId(e.target.value)}>
              <option value="">-- Select Patient --</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name} {p.last_name}</option>
              ))}
            </select>
          </div>
        </div>

        {message && <div className="notice">{message}</div>}

        <div className="slots-grid">
          {timeSlots.map(slot => (
            <button 
              key={slot} 
              className={`slot ${isSlotBooked(slot) ? "booked" : "free"}`} 
              onClick={() => handleSlotClick(slot)}
              disabled={isSlotBooked(slot)}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default AppointmentCalendar;