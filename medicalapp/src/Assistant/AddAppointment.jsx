import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "./assistant.css";
import { SaveButton, CancelButton } from "../components/buttons";

function AddAppointment() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");

  const patientIdFromUrl = searchParams.get("patientId");
  const patientNameFromUrl = searchParams.get("patientName");
  const dateFromUrl = searchParams.get("date");
  const timeSlotFromUrl = searchParams.get("timeSlot");
  const doctorIdFromUrl = searchParams.get("doctorId");

  const patients = [
    { id: 1, name: "John Doe", email: "john.doe@email.com" },
    { id: 2, name: "Jane Smith", email: "jane.smith@email.com" },
    { id: 3, name: "Robert Johnson", email: "robert.j@email.com" },
  ];

  const preSelectedPatient = patientIdFromUrl 
    ? patients.find(p => p.id.toString() === patientIdFromUrl)
    : null;

  const [appointment, setAppointment] = useState({
    patientSearch: preSelectedPatient ? preSelectedPatient.name : patientNameFromUrl || "",
    selectedPatient: preSelectedPatient ? preSelectedPatient.id.toString() : "",
    selectedDoctor: doctorIdFromUrl || "",
    date: dateFromUrl || "",
    timeSlot: timeSlotFromUrl || "",
    cabinet: "",
  });

  useEffect(() => {
    if (preSelectedPatient) {
      setAppointment(prev => ({
        ...prev,
        patientSearch: preSelectedPatient.name,
        selectedPatient: preSelectedPatient.id.toString(),
      }));
    } else if (patientNameFromUrl) {
      setAppointment(prev => ({
        ...prev,
        patientSearch: patientNameFromUrl,
      }));
    }
    if (dateFromUrl) {
      setAppointment(prev => ({
        ...prev,
        date: dateFromUrl,
      }));
    }
    if (timeSlotFromUrl) {
      setAppointment(prev => ({
        ...prev,
        timeSlot: timeSlotFromUrl,
      }));
    }
    if (doctorIdFromUrl) {
      setAppointment(prev => ({
        ...prev,
        selectedDoctor: doctorIdFromUrl,
      }));
    }
  }, [preSelectedPatient, patientNameFromUrl, dateFromUrl, timeSlotFromUrl, doctorIdFromUrl]);

  const doctors = [
    { id: 1, name: "Dr. Emily Carter", specialty: "Cardiology" },
    { id: 2, name: "Dr. Ahmed Nour", specialty: "Neurology" },
    { id: 3, name: "Dr. Sofia Lee", specialty: "Pediatrics" },
  ];

  const timeSlots = [
    "09:00 AM","09:30 AM","10:00 AM","10:30 AM",
    "11:00 AM","11:30 AM","02:00 PM","02:30 PM",
    "03:00 PM","03:30 PM","04:00 PM","04:30 PM",
  ];

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAppointment({ ...appointment, [name]: value });
    if (name === "patientSearch") {
      setSearchTerm(value);
    }
  };

  const handlePatientSelect = (patientId, patientName) => {
    setAppointment({ ...appointment, selectedPatient: patientId.toString(), patientSearch: patientName });
    setSearchTerm("");
  };

  const validateName = (name) => {
    const regex = /^[A-Za-z\s]+$/;
    return regex.test(name);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { patientSearch, selectedPatient, selectedDoctor, date, timeSlot, cabinet } = appointment;

    const patientId = selectedPatient || patientSearch;

    if (!patientSearch || !patientId || !selectedDoctor || !date || !timeSlot || !cabinet) {
      return alert("Please fill all required fields.");
    }

    if (!validateName(patientSearch)) {
      return alert("Patient name can only contain letters and spaces!");
    }

    const today = new Date();
    const selectedDate = new Date(date);
    if (selectedDate < today.setHours(0,0,0,0)) {
      return alert("Appointment date cannot be in the past!");
    }

    if (!timeSlots.includes(timeSlot)) {
      return alert("Please select a valid time slot!");
    }

    alert("Appointment added successfully!");
    console.log("New Appointment:", { patientId, patientSearch, selectedDoctor, date, timeSlot, cabinet });
    navigate("/assistant/dashboard");
  };

  return (
    <Layout role="assistant">
      <Navbar title="Add Appointment" username="Assistant" />
      <div className="dashboard-container">
        <h2 className="page-title">Add New Appointment</h2>
        <form className="appointment-form" onSubmit={handleSubmit}>
          <div id="grp">
            <label>Cabinet *</label>
            <select name="cabinet" value={appointment.cabinet} onChange={handleChange} >
              <option value="">-- Select a Cabinet --</option>
              <option value="1">Cardiology Cabinet — Algiers</option>
              <option value="2">Pediatrics Cabinet — Oran</option>
              <option value="3">Dermatology Cabinet — Constantine</option>
              <option value="4">Neurology Cabinet — Setif</option>
            </select>
          </div>

          <div className="form-group" style={{ position: "relative" }}>
            <label>Search Patient *</label>
            <input
              type="text"
              name="patientSearch"
              value={appointment.patientSearch}
              onChange={handleChange}
              placeholder="Type to search patient by name or email..."
              disabled={!!appointment.selectedPatient && !!preSelectedPatient}
              className={appointment.selectedPatient && preSelectedPatient ? "disabled-input" : ""}
            />
            {preSelectedPatient && (
              <p style={{ marginTop: "5px", color: "#27ae60", fontSize: "0.9rem" }}>
                ✓ Patient pre-selected
              </p>
            )}
            {searchTerm && !appointment.selectedPatient && filteredPatients.length > 0 && (
              <div className="patient-dropdown">
                {filteredPatients.map((patient) => (
                  <div
                    key={patient.id}
                    className="patient-dropdown-item"
                    onClick={() => handlePatientSelect(patient.id, patient.name)}
                  >
                    {patient.name} - {patient.email}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Select Doctor *</label>
            <select
              name="selectedDoctor"
              value={appointment.selectedDoctor}
              onChange={handleChange}
              disabled={!!doctorIdFromUrl}
              className={doctorIdFromUrl ? "disabled-input" : ""}
            >
              <option value="">Choose a doctor...</option>
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialty}
                </option>
              ))}
            </select>
            {doctorIdFromUrl && (
              <p style={{ marginTop: "5px", color: "#27ae60", fontSize: "0.9rem" }}>
                ✓ Doctor pre-selected from calendar
              </p>
            )}
          </div>

          <div className="form-group">
            <label>Select Date *</label>
            <input
              type="date"
              name="date"
              value={appointment.date}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className="form-group">
            <label>Select Time Slot *</label>
            <select
              name="timeSlot"
              value={appointment.timeSlot}
              onChange={handleChange}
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
            <HashLink to="/assistant/patients"><CancelButton /></HashLink>
            <SaveButton type="submit" text="Save" />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default AddAppointment;
