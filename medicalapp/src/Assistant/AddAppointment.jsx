import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "./assistant.css";
import { SaveButton, CancelButton } from "../components/buttons";
import api from "../api";

function AddAppointment() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const patientIdFromUrl = searchParams.get("patientId");
  const patientNameFromUrl = searchParams.get("patientName");
  const dateFromUrl = searchParams.get("date");
  const timeSlotFromUrl = searchParams.get("timeSlot");
  const doctorIdFromUrl = searchParams.get("doctorId");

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
          api.get('/Backend/Assistant/get_patients.php'),
          api.get('/Backend/Assistant/get_doctors.php'),
          api.get('/Backend/Assistant/get_cabinets.php')
        ]);
        setPatients(patientsRes.data);
        setDoctors(doctorsRes.data);
        setCabinets(cabinetsRes.data);

        // Handle pre-selected data
        const preSelectedPatient = patientIdFromUrl
          ? patientsRes.data.find(p => p.id.toString() === patientIdFromUrl)
          : null;

        setAppointment(prev => ({
          ...prev,
          patientSearch: preSelectedPatient ? `${preSelectedPatient.name} ${preSelectedPatient.last_name}` : patientNameFromUrl || "",
          selectedPatient: preSelectedPatient ? preSelectedPatient.id.toString() : patientIdFromUrl || "",
          selectedDoctor: doctorIdFromUrl || "",
          date: dateFromUrl || "",
          timeSlot: timeSlotFromUrl || "",
        }));

      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [patientIdFromUrl, patientNameFromUrl, dateFromUrl, timeSlotFromUrl, doctorIdFromUrl]);

  const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
  ];

  const filteredPatients = patients.filter(patient =>
    (patient.name && patient.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (patient.last_name && patient.last_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (patient.email && patient.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAppointment({ ...appointment, [name]: value });
    if (name === "patientSearch") {
      setSearchTerm(value);
      if (appointment.selectedPatient && !patientIdFromUrl) {
        setAppointment(prev => ({ ...prev, selectedPatient: "" }));
      }
    }
  };

  const handlePatientSelect = (patient) => {
    setAppointment({ 
      ...appointment, 
      selectedPatient: patient.id.toString(), 
      patientSearch: `${patient.name} ${patient.last_name}` 
    });
    setSearchTerm("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { selectedPatient, selectedDoctor, date, timeSlot, cabinet } = appointment;

    if (!selectedPatient) return alert("Please select a patient from the list.");
    if (!selectedDoctor || !date || !timeSlot || !cabinet) return alert("Please fill all required fields.");

    try {
      const response = await api.post('/Backend/Assistant/add_appointment.php', {
        patientId: selectedPatient,
        doctorId: selectedDoctor,
        date: date,
        timeSlot: timeSlot,
        cabinet: cabinet
      });

      if (response.data.status === 'success') {
        alert("Appointment added successfully!");
        navigate("/assistant/dashboard");
      } else {
        alert("Failed to add appointment: " + response.data.message);
      }
    } catch (error) {
      alert("Error adding appointment");
    }
  };

  if (loading) return <Layout role="assistant"><Navbar title="Add Appointment" /></Layout>;

  return (
    <Layout role="assistant">
      <Navbar title="Add Appointment" username="Assistant" />
      <div className="dashboard-container">
        <h2 className="page-title">Add New Appointment</h2>
        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Cabinet *</label>
            <select name="cabinet" value={appointment.cabinet} onChange={handleChange} required>
              <option value="">-- Select a Cabinet --</option>
              {cabinets.map((cab) => (
                <option key={cab.cabinet_id} value={cab.cabinet_id}>
                  {cab.cabinet_name} — {cab.cabinet_location}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ position: "relative" }}>
            <label>Search Patient *</label>
            <input
              type="text"
              name="patientSearch"
              value={appointment.patientSearch}
              onChange={handleChange}
              placeholder="Type to search patient..."
              autoComplete="off"
            />
            {appointment.selectedPatient && <p style={{ color: '#27ae60', marginTop: '5px' }}>✓ Patient selected</p>}
            {searchTerm && !appointment.selectedPatient && filteredPatients.length > 0 && (
              <div className="patient-dropdown">
                {filteredPatients.map((p) => (
                  <div key={p.id} className="patient-dropdown-item" onClick={() => handlePatientSelect(p)}>
                    {p.name} {p.last_name} - {p.email}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Select Doctor *</label>
            <select name="selectedDoctor" value={appointment.selectedDoctor} onChange={handleChange} required>
              <option value="">Choose a doctor...</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>{d.fullname} - {d.specialty}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Select Date *</label>
            <input type="date" name="date" value={appointment.date} onChange={handleChange} min={new Date().toISOString().split('T')[0]} required />
          </div>

          <div className="form-group">
            <label>Select Time Slot *</label>
            <select name="timeSlot" value={appointment.timeSlot} onChange={handleChange} required>
              <option value="">Choose a time slot...</option>
              {timeSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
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