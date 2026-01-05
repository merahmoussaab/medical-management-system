import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import axios from "axios";
import "../main.css";
import "./assistant.css";
import { SaveButton, CancelButton } from "../components/buttons";

function AddAppointment() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // API Base URL - Connecting to your XAMPP Backend
  const baseUrl = 'http://localhost/Backend/Assistant';

  const patientIdFromUrl = searchParams.get("patientId");
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [cabinets, setCabinets] = useState([]);

  const [appointment, setAppointment] = useState({
    patientSearch: "",
    selectedPatient: "",
    selectedDoctor: "",
    date: "",
    timeSlot: "",
    cabinet: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [patientsRes, doctorsRes, cabinetsRes] = await Promise.all([
          axios.get(`${baseUrl}/get_patients.php`, { withCredentials: true }),
          axios.get(`${baseUrl}/get_doctors.php`, { withCredentials: true }),
          axios.get(`${baseUrl}/get_cabinets.php`, { withCredentials: true })
        ]);

        const patientsList = Array.isArray(patientsRes.data) ? patientsRes.data : [];
        setPatients(patientsList);
        setDoctors(Array.isArray(doctorsRes.data) ? doctorsRes.data : []);
        setCabinets(Array.isArray(cabinetsRes.data) ? cabinetsRes.data : []);

        if (patientIdFromUrl) {
          const found = patientsList.find(p => p.id.toString() === patientIdFromUrl);
          if (found) {
            setAppointment(prev => ({
              ...prev,
              selectedPatient: found.id.toString(),
              patientSearch: `${found.name} ${found.last_name}`
            }));
          }
        }
      } catch (error) {
        console.error("Database Access Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [patientIdFromUrl]);

  // Search Logic: Filters by Name OR Database ID
  const filteredPatients = patients.filter(p =>
    `${p.name} ${p.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.id.toString() === searchTerm
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!appointment.selectedPatient) return alert("Please select a patient.");

    try {
      const response = await axios.post(`${baseUrl}/add_appointment.php`, {
        patientId: appointment.selectedPatient,
        doctorId: appointment.selectedDoctor,
        date: appointment.date,
        timeSlot: appointment.timeSlot,
        cabinet: appointment.cabinet
      }, { withCredentials: true });

      if (response.data.status === 'success') {
        alert("Success! Appointment saved in BDD.");
        navigate("/assistant/dashboard");
      } else {
        alert("Database Error: " + response.data.message);
      }
    } catch (err) {
      alert("Connectivity Error: Verify your XAMPP is running.");
    }
  };

  if (loading) return <Layout role="assistant"><Navbar title="Connecting..." /></Layout>;

  return (
    <Layout role="assistant">
      <Navbar title="Add Appointment" username="Assistant" />
      <div className="dashboard-container">
        <h2 className="page-title">New Appointment Booking</h2>
        <form className="appointment-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Cabinet Location (From BDD) *</label>
            <select
              value={appointment.cabinet}
              onChange={(e) => setAppointment({ ...appointment, cabinet: e.target.value })}
              required
            >
              <option value="">-- Select Cabinet --</option>
              {cabinets.map((cab) => (
                <option key={cab.cabinet_id} value={cab.cabinet_id}>
                  {cab.cabinet_name}
                </option>
              ))}
            </select>
            {cabinets.length === 0 && <small style={{color: 'orange'}}>Note: Cabinet table is empty in BDD.</small>}
          </div>

          <div className="form-group">
            <label>Patient (Search by Name or ID) *</label>
            <input
              type="text"
              placeholder="Start typing name or ID..."
              value={appointment.patientSearch}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setAppointment({ ...appointment, patientSearch: e.target.value, selectedPatient: "" });
              }}
              autoComplete="off"
              required
            />
            {appointment.selectedPatient && <span className="selection-indicator">✓ Patient Linked</span>}
            {searchTerm && !appointment.selectedPatient && (
              <div className="patient-dropdown">
                {filteredPatients.map(p => (
                  <div key={p.id} className="patient-dropdown-item" onClick={() => {
                    setAppointment({
                      ...appointment,
                      selectedPatient: p.id.toString(),
                      patientSearch: `${p.name} ${p.last_name}`
                    });
                    setSearchTerm("");
                  }}>
                    ID #{p.id} - {p.name} {p.last_name}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Doctor (From BDD) *</label>
            <select
              value={appointment.selectedDoctor}
              onChange={(e) => setAppointment({ ...appointment, selectedDoctor: e.target.value })}
              required
            >
              <option value="">-- Choose Doctor --</option>
              {doctors.map(d => (
                <option key={d.id} value={d.id}>{d.fullname}</option>
              ))}
            </select>
            {doctors.length === 0 && <small style={{color: 'orange'}}>Note: Doctor table is empty in BDD.</small>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date</label>
              <input type="date" value={appointment.date} onChange={(e) => setAppointment({ ...appointment, date: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Time Slot</label>
              <select value={appointment.timeSlot} onChange={(e) => setAppointment({ ...appointment, timeSlot: e.target.value })} required>
                <option value="">Select Time</option>
                <option value="09:00 AM">09:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="03:00 PM">03:00 PM</option>
              </select>
            </div>
          </div>

          <div className="form-button-center">
            <HashLink to="/assistant/dashboard"><CancelButton /></HashLink>
            <SaveButton type="submit" text="Confirm Booking" />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default AddAppointment;