import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "../Assistant/assistant.css";
import { FaPhone, FaEnvelope, FaStethoscope } from "react-icons/fa";

function AppointmentcalendarD() {
  const [assignedDoctor, setAssignedDoctor] = useState({
    id: null,
    fullname: "Loading...", // PHP uses 'fullname'
    specialty: "",
    phone: "",
    email: "",
    image: "https://cdn-icons-png.flaticon.com/512/387/387561.png",
  });

  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [selectedDate, setSelectedDate] = useState(() => {
    // Force local date string to YYYY-MM-DD to avoid timezone shifts
    const now = new Date();
    const offset = now.getTimezoneOffset();
    const localDate = new Date(now.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().split("T")[0];
  });
  const [selectedPatientId, setSelectedPatientId] = useState("");
  const [message, setMessage] = useState("");

  // --- Dynamic Time Slots Generation ---
  const generateTimeSlots = () => {
    const dateObj = new Date(selectedDate);
    const dayName = dateObj.toLocaleDateString("en-US", { weekday: "long" }).toLowerCase();

    // Find the schedule for this specific day
    const schedule = availability.find(a => a.day_name.toLowerCase() === dayName);

    // If no schedule is found in DB, return a default range
    if (!schedule) {
      return ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"];
    }

    const slots = [];

    // Convert "HH:MM:SS" to total minutes for easier calculation
    const parseTimeToMinutes = (timeStr) => {
      const [h, m] = timeStr.split(':').map(Number);
      return h * 60 + m;
    };

    const startMinutes = parseTimeToMinutes(schedule.day_start); // e.g., 09:00 -> 540
    const endMinutes = parseTimeToMinutes(schedule.day_end);     // e.g., 17:00 -> 1020

    // Loop from start to end in 30-minute increments
    for (let current = startMinutes; current < endMinutes; current += 30) {
      const h = Math.floor(current / 60);
      const m = current % 60;
      const timeLabel = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
      slots.push(timeLabel);
    }

    return slots;
  };

  const timeSlots = generateTimeSlots();

  useEffect(() => {
    axios.get("http://localhost/Backend/Doctor/Appcalendar.php?action=init", { withCredentials: true })
      .then(res => {
        if (res.data.success) {
          // Map PHP data correctly to state
          setAssignedDoctor(prev => ({ ...prev, ...res.data.doctor }));
          setPatients(res.data.patients);
          setAvailability(res.data.availability || []);
        }
      });
  }, []);

  useEffect(() => {
    axios.get(`http://localhost/Backend/Doctor/Appcalendar.php?action=fetch_appointments&date=${selectedDate}`, { withCredentials: true })
      .then(res => {
        if (res.data.success) {
          setAppointments(res.data.appointments);
        }
      });
  }, [selectedDate]);

  const appointmentsForDoctorAndDate = appointments.filter(
    (a) => Number(a.doctorId) === Number(assignedDoctor.id) && a.date === selectedDate
  );

  // --- Fixed Availability Logic for Today ---
  const isAvailable = () => {
    // If we see appointments in the DB, it is 100% a working day
    if (appointmentsForDoctorAndDate.length > 0) return true;

    // If the date is Today and we haven't loaded availability yet, show the slots to be safe
    const today = new Date().toISOString().split("T")[0];
    if (selectedDate === today && availability.length === 0) return true;

    const dateObj = new Date(selectedDate);
    const dayName = dateObj.toLocaleDateString("en-US", { weekday: "long" }).toLowerCase();

    return availability.some(a => a.day_name.toLowerCase() === dayName);
  };

  const isSlotBooked = (time) => appointmentsForDoctorAndDate.some((a) => a.time === time);

  async function handleSlotClick(time) {
    const existingApt = appointmentsForDoctorAndDate.find((a) => a.time === time);
    if (existingApt) {
      alert(`This slot is already booked by ${existingApt.patientName}.`);
      return;
    }

    if (!selectedPatientId) {
      alert("Please select a patient before booking a new slot.");
      return;
    }

    const patient = patients.find((p) => Number(p.id) === Number(selectedPatientId));
    if (!window.confirm(`Book ${time} for ${patient.name}?`)) return;

    try {
      const res = await axios.post("http://localhost/Backend/Doctor/Appcalendar.php", {
        date: selectedDate,
        time: time,
        patientId: patient.id
      }, { withCredentials: true });

      if (res.data.success) {
        setAppointments(prev => [...prev, {
          id: res.data.id,
          doctorId: assignedDoctor.id,
          date: selectedDate,
          time,
          patientId: patient.id,
          patientName: patient.name,
        }]);
        setMessage(`Successfully booked ${time} for ${patient.name}.`);
      }
    } catch (err) { setMessage("Error booking appointment."); }
  }

  return (
    <Layout role="doctor">
      <Navbar title="Appointment Calendar" username="Doctor" />
      <div className="dashboard-container">
        <h2 className="page-title">Appointment Calendar</h2>

        <div className="doctor-card">
          <div className="doctor-image"><img src={assignedDoctor.image} alt="doc" /></div>
          <div className="doctor-info">
            {/* Fix: Use 'fullname' from your PHP SQL result */}
            <h3>{assignedDoctor.fullname || "Doctor Name"}</h3>
            <p><FaStethoscope /> {assignedDoctor.specialty}</p>
            <p><FaPhone /> {assignedDoctor.phone}</p>
            <p><FaEnvelope /> {assignedDoctor.email}</p>
          </div>
        </div>

        <div className="calendar-controls">
          <div className="control-item">
            <label>Date</label>
            <input type="date" value={selectedDate} onChange={(e) => { setSelectedDate(e.target.value); setMessage(""); }} />
          </div>
          <div className="control-item">
            <label>Patient</label>
            <select value={selectedPatientId} onChange={(e) => { setSelectedPatientId(e.target.value); setMessage(""); }}>
              <option value="">-- Select Patient --</option>
              {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
        </div>

        {message && <div className="notice">{message}</div>}

        {!isAvailable() ? (
          <div className="notice" style={{ color: "red", borderLeft: "4px solid red", backgroundColor: "#fff5f5" }}>
            Not Available: According to the database, the doctor does not work on this day.
          </div>
        ) : (
          <div className="slots-grid">
            {timeSlots.map((slot) => {
              const booked = isSlotBooked(slot);
              const apt = appointmentsForDoctorAndDate.find((a) => a.time === slot);
              return (
                <button
                  key={slot}
                  className={`slot ${booked ? "booked" : "free"}`}
                  onClick={() => handleSlotClick(slot)}
                >
                  <div className="slot-time">{slot}</div>
                  <div className="slot-status">{booked ? "Booked" : "Free"}</div>
                  {booked && <div className="slot-by">{apt?.patientName}</div>}
                </button>
              );
            })}
          </div>
        )}

        <div className="today-appointments">
          <h3>Appointments on {selectedDate}</h3>
          {appointmentsForDoctorAndDate.length === 0 ? (
            <p className="no-data">No appointments for this date.</p>
          ) : (
            <ul className="apt-list">
              {appointmentsForDoctorAndDate.map((a) => (
                <li key={a.id}><strong>{a.time}</strong> — {a.patientName}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default AppointmentcalendarD;