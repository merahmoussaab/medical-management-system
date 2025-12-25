import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import "./modifypatient.css";

function Addappointment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [availability, setAvailability] = useState([]);
  const [cabinetData, setCabinetData] = useState({ id: null, name: "Loading..." });
  const [patientName, setPatientName] = useState("Loading...");
  const [formData, setFormData] = useState({ date: "", time: "", reason: "" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost/Backend/Doctor/GetDoctorCabinet.php?patient_id=${id}`, { withCredentials: true });
        if (res.data.success) {
          // Setting both the ID and the name from the merged PHP
          setCabinetData({ id: res.data.cabinet_id, name: res.data.cabinet_name });
          setPatientName(res.data.patient_name);
          setAvailability(res.data.availability || []);
        }
      } catch (err) { console.error("Error fetching data:", err); }
    };
    fetchData();
  }, [id]);

  const calculateDate = (weekStr, dayName) => {
    if (!weekStr || !dayName) return "";
    const parts = weekStr.split("-W");
    if (parts.length < 2) return ""; // Safety check
    const [year, weekNum] = parts;
    const dayMap = { "Monday": 1, "Tuesday": 2, "Wednesday": 3, "Thursday": 4, "Friday": 5, "Saturday": 6, "Sunday": 0 };

    if (dayMap[dayName] === undefined) return "";

    const targetDate = new Date(year, 0, 1 + (parseInt(weekNum) - 1) * 7);
    let safety = 0;
    while (targetDate.getDay() !== dayMap[dayName] && safety < 8) {
      targetDate.setDate(targetDate.getDate() + 1);
      safety++;
    }
    return targetDate.toISOString().split('T')[0];
  };

  const formatTimeTo24 = (timeStr) => {
    if (!timeStr) return "";
    const parts = timeStr.trim().split(' ');
    const time = parts[0];
    const modifier = parts.length > 1 ? parts[1] : null;

    let [hours, minutes] = time.split(':');
    if (hours === '12') hours = '00';
    if (modifier === 'PM') hours = (parseInt(hours, 10) + 12).toString();
    return `${hours.padStart(2, '0')}:${minutes}`;
  };

  const handleCardClick = (slot) => {
    setFormData({
      ...formData,
      date: calculateDate(slot.week, slot.day),
      time: formatTimeTo24(slot.from_time)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Verification: Ensures the cabinet ID is loaded before submitting
    if (!cabinetData.id) {
      alert("Wait for cabinet data to load...");
      return;
    }

    try {
      const res = await axios.post("http://localhost/Backend/Doctor/Addappoin.php", {
        ...formData,
        patient_id: id,
        cabinet_id: cabinetData.id
      }, { withCredentials: true });

      if (res.data.success) {
        alert("Appointment created successfully!");
        navigate("/Doctor/Dashboard");
      } else {
        alert("Error: " + res.data.error);
      }
    } catch (err) { alert("Network Error: Could not save appointment."); }
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" />
      <div className="modify-container" style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="main" style={{ width: '100%', maxWidth: '600px', textAlign: 'center' }}>
          <h2 id="modifytitle">Schedule for: {patientName}</h2>

          <div className="availability-section">
            <p className="availability-header">Select a slot:</p>
            {/* Centered row-wrapped small cards */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
              {availability.map((slot, index) => {
                const displayDate = calculateDate(slot.week, slot.day);
                const isSelected = formData.date === displayDate;
                return (
                  <div key={index} onClick={() => handleCardClick(slot)}
                    style={{
                      flex: '0 1 auto', minWidth: '130px', padding: '10px',
                      border: isSelected ? '2px solid #2ecc71' : '1px solid #ddd',
                      borderRadius: '8px', cursor: 'pointer',
                      backgroundColor: isSelected ? '#f0fff4' : '#fff', fontSize: '0.85rem'
                    }}>
                    <div style={{ fontWeight: 'bold' }}>{slot.day}</div>
                    <div style={{ color: '#3182ce', fontSize: '0.75rem' }}>{displayDate}</div>
                    <div style={{ marginTop: '4px', fontWeight: '600' }}>{slot.from_time} - {slot.to_time}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <form id="modifyform" onSubmit={handleSubmit} style={{ marginTop: '20px', textAlign: 'left' }}>
            <div id="grp">
              <label>Date</label>
              <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
            </div>
            <div id="grp">
              <label>Time</label>
              <input type="time" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} required />
            </div>
            <div id="grp">
              <label>Reason</label>
              <textarea value={formData.reason} onChange={(e) => setFormData({ ...formData, reason: e.target.value })} required />
            </div>
            <div id="btn" style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '15px' }}>
              <BackButton onClick={() => navigate(-1)} />
              <SaveButton type="submit" text="Save Changes" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default Addappointment;