import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { SaveButton, CancelButton } from "../components/buttons";

function EditAppointment() {
  const navigate = useNavigate();
  // In a real app, this would be fetched based on the route parameter
  const [appointment, setAppointment] = useState({
    patient: "John Doe",
    selectedDoctor: "1",
    date: "2024-03-15",
    timeSlot: "10:00 AM",
  });

  const doctors = [
    { id: 1, name: "Dr. Emily Carter", specialty: "Cardiology" },
    { id: 2, name: "Dr. Ahmed Nour", specialty: "Neurology" },
    { id: 3, name: "Dr. Sofia Lee", specialty: "Pediatrics" },
  ];

  const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAppointment({ ...appointment, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    form = e.target;
    const selectedDoctor = form.selectedDoctor.value.trim();
    const date = form.date.value.trim();
    const timeSlot = form.timeSlot.value.trim();
    if (!selectedDoctor || !date || !timeSlot) {
      return alert("Please fill all required fields.");
    }
    alert("Appointment updated successfully!");
    navigate("/assistant/appointments");
  };

  const handleCancel = () => {
    navigate("/assistant/appointments");
  };

  return (
    <Layout role="assistant">
      <Navbar title="Modify Appointment" username="Assistant" />

      <div className="dashboard-container">
        <h2 className="page-title">Modify Appointment</h2>

        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Patient</label>
            <input
              type="text"
              value={appointment.patient}
              disabled
              className="disabled-input"
            />
          </div>

          <div className="form-group">
            <label>Select Doctor *</label>
            <select
              name="selectedDoctor"
              value={appointment.selectedDoctor}
              onChange={handleChange}
              required
            >
              <option value="">Choose a doctor...</option>
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialty}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Select Date *</label>
            <input
              type="date"
              name="date"
              value={appointment.date}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          <div className="form-group">
            <label>Select Time Slot *</label>
            <select
              name="timeSlot"
              value={appointment.timeSlot}
              onChange={handleChange}
              required
            >
              <option value="">Choose a time slot...</option>
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div className="form-button-center">
            <CancelButton onClick={handleCancel} />
            <SaveButton type="submit" text="Save" />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default EditAppointment;

