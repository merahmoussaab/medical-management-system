import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { FaCalendarAlt, FaPhone, FaEnvelope, FaStethoscope } from "react-icons/fa";

function AppointmentCalendar() {

  const assignedDoctor = {
    id: 1,
    name: "Dr. Emily Carter",
    specialty: "Cardiology",
    phone: "123-456-789",
    email: "emily.carter@hospital.com",
    image: "https://cdn-icons-png.flaticon.com/512/387/387561.png",
  };

  const [patients] = useState([
    { id: 1, name: "John Doe" },
    { id: 2, name: "Amina Khan" },
    { id: 3, name: "Robert Smith" },
  ]);


  const timeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
  ];

  // Mock existing appointments (frontend-only). date format YYYY-MM-DD
  const [appointments, setAppointments] = useState([
    { id: 1, doctorId: 1, date: "2025-11-04", time: "09:00", patientId: 2, patientName: "Amina Khan" },
    { id: 2, doctorId: 1, date: "2025-11-04", time: "14:00", patientId: 3, patientName: "Robert Smith" },
  ]);

  // Selected UI state
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0]; // YYYY-MM-DD
  });
  const [selectedPatientId, setSelectedPatientId] = useState("");
  const [message, setMessage] = useState("");

  // Helpers
  const appointmentsForDoctorAndDate = appointments.filter(
    (a) => a.doctorId === assignedDoctor.id && a.date === selectedDate
  );

  const isSlotBooked = (time) =>
    appointmentsForDoctorAndDate.some((a) => a.time === time);

  function handleSlotClick(time) {
    // If slot is booked, show who booked it
    if (isSlotBooked(time)) {
      const apt = appointmentsForDoctorAndDate.find((a) => a.time === time);
      setMessage(`Slot ${time} is already booked by ${apt.patientName}.`);
      return;
    }

    if (!selectedPatientId) {
      setMessage("Please select a patient before booking a slot.");
      return;
    }

    // Simple front-end confirmation (no backend)
    const patient = patients.find((p) => p.id === Number(selectedPatientId));
    const confirmed = window.confirm(
      `Book ${time} on ${selectedDate} for ${patient.name}?`
    );
    if (!confirmed) return;

    // Create new appointment and add to state
    const newAppointment = {
      id: Date.now(),
      doctorId: assignedDoctor.id,
      date: selectedDate,
      time,
      patientId: patient.id,
      patientName: patient.name,
    };

    setAppointments((prev) => [...prev, newAppointment]);
    setMessage(`Booked ${time} on ${selectedDate} for ${patient.name}.`);
  }

  return (
    <Layout role="assistant">
      <Navbar title="Appointment Calendar" username="Assistant" />

      <div className="dashboard-container">
        <h2 className="page-title">Appointment Calendar</h2>

        {/* Doctor Info */}
        <div className="doctor-card">
          <div className="doctor-image">
            <img src={assignedDoctor.image} alt={assignedDoctor.name} />
          </div>
          <div className="doctor-info">
            <h3>{assignedDoctor.name}</h3>
            <p className="specialty">
              <FaStethoscope /> {assignedDoctor.specialty}
            </p>
            <p>
              <FaPhone /> {assignedDoctor.phone}
            </p>
            <p>
              <FaEnvelope /> {assignedDoctor.email}
            </p>
            <p style={{ marginTop: 8, fontSize: 13, color: "#666" }}>
              Select a date, choose a patient, then click a free time slot to
              create an appointment.
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="calendar-controls">
          <div className="control-item">
            <label>Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setMessage("");
              }}
            />
          </div>

          <div className="control-item">
            <label>Patient</label>
            <select
              value={selectedPatientId}
              onChange={(e) => {
                setSelectedPatientId(e.target.value);
                setMessage("");
              }}
            >
              <option value="">-- Select Patient --</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message */}
        {message && <div className="notice">{message}</div>}

        {/* Time slots */}
        <div className="slots-grid">
          {timeSlots.map((slot) => {
            const booked = isSlotBooked(slot);
            return (
              <button
                key={slot}
                className={`slot ${booked ? "booked" : "free"}`}
                onClick={() => handleSlotClick(slot)}
                title={booked ? "Booked" : "Click to book"}
              >
                <div className="slot-time">{slot}</div>
                <div className="slot-status">
                  {booked ? "Booked" : "Free"}
                </div>
                {booked && (
                  <div className="slot-by">
                    {appointmentsForDoctorAndDate.find((a) => a.time === slot)
                      .patientName}
                  </div>
                )}
              </button>
            );
          })}
        </div>


        <div className="today-appointments">
          <h3>Appointments on {selectedDate}</h3>
          {appointmentsForDoctorAndDate.length === 0 ? (
            <p className="no-data">No appointments for this date.</p>
          ) : (
            <ul className="apt-list">
              {appointmentsForDoctorAndDate.map((a) => (
                <li key={a.id}>
                  <strong>{a.time}</strong> — {a.patientName}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default AppointmentCalendar;
