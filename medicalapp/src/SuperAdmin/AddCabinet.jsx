import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./superadmin.css";
import { SaveButton, BackButton, UnlinkButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import { useNavigate } from "react-router-dom";
import MapPicker from "../components/mappicker";

function AddCabinet() {
  const [doctors, setDoctors] = useState([]);
  const [superDoctors, setSuperDoctors] = useState([]);
  const [cabinet, setCabinet] = useState({
    name: "",
    location: "",
    doctors: [],
    superDoctorId: "",
    workingDays: {
      sunday: { active: false, from: "", to: "" },
      monday: { active: false, from: "", to: "" },
      tuesday: { active: false, from: "", to: "" },
      wednesday: { active: false, from: "", to: "" },
      thursday: { active: false, from: "", to: "" },
      friday: { active: false, from: "", to: "" },
      saturday: { active: false, from: "", to: "" },
    },
  });
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [coordinates, setCoordinates] = useState({ lat: "", lng: "" });
  const [limit, setLimit] = useState(10);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost/medicalapp/Backend/SuperAdmin/add_cabinet.php", { withCredentials: true })
      .then(res => {
        setDoctors(res.data.doctors || []);
        setSuperDoctors(res.data.superDoctors || []);
        setLimit(res.data.limit || 10);
      })
      .catch(() => alert("Failed to fetch doctors"));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCabinet(prev => ({ ...prev, [name]: value }));
  };

  const handleDayChange = (day, field, value) => {
    setCabinet(prev => ({
      ...prev,
      workingDays: { ...prev.workingDays, [day]: { ...prev.workingDays[day], [field]: value } },
    }));
  };

  const addDoctor = () => {
    if (!selectedDoctorId) return;
    if (cabinet.doctors.length >= limit) {
      alert(`Maximum ${limit} doctors allowed`);
      return;
    }
    if (cabinet.doctors.some(d => d.id === Number(selectedDoctorId))) {
      alert("Doctor already assigned.");
      return;
    }
    const doctor = doctors.find(d => d.id === Number(selectedDoctorId));
    if (!doctor) return;
    setCabinet(prev => ({ ...prev, doctors: [...prev.doctors, doctor] }));
    setSelectedDoctorId("");
  };

  const removeDoctor = (id) => {
    setCabinet(prev => ({ ...prev, doctors: prev.doctors.filter(d => d.id !== id) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cabinet.name.trim() || !cabinet.location.trim()) {
      alert("Please fill cabinet name and location");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost/medicalapp/Backend/SuperAdmin/add_cabinet.php",
        { ...cabinet, coordinates },
        { withCredentials: true }
      );
      if (res.data.success) {
        alert("Cabinet added successfully!");
        navigate("/super-admin/cabinets");
      } else {
        alert(res.data.error || "Add failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Add Cabinet" username="Super Admin" />
      <div className="dashboard-container">
        {/* Assign Doctors */}
        <div className="edit-profile-card">
          <h2 className="edit-title">Assign Doctors</h2>
          <div className="doctor-list">
            {cabinet.doctors.length === 0 ? <p>No doctors assigned.</p> :
              cabinet.doctors.map(doc => (
                <div className="doctor-item" key={doc.id}>
                  <div className="doctor-info">
                    <span>{doc.fullname}</span>
                    <span>{doc.specialty}</span>
                  </div>
                  <UnlinkButton onClick={() => removeDoctor(doc.id)} />
                </div>
              ))
            }
          </div>
          <div className="doctor-select-row">
            <select value={selectedDoctorId} onChange={e => setSelectedDoctorId(e.target.value)}>
              <option value="">-- Select Doctor --</option>
              {doctors.map(d => <option key={d.id} value={d.id}>{d.fullname} ({d.specialty})</option>)}
            </select>
            <button type="button" onClick={addDoctor} className="assign-doctor-btn">Assign Doctor</button>
          </div>
          <select name="superDoctorId" value={cabinet.superDoctorId} onChange={handleChange}>
            <option value="">-- Select Super Doctor --</option>
            {superDoctors.map(sd => <option key={sd.id} value={sd.id}>{sd.specialty}</option>)}
          </select>
        </div>

        {/* Cabinet Details */}
        <div className="edit-profile-card">
          <h2 className="edit-title">Cabinet Details & Working Days</h2>
          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Cabinet Name</label>
              <input type="text" name="name" value={cabinet.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input type="text" name="location" value={cabinet.location} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Latitude</label>
              <input type="text" value={coordinates.lat} disabled />
            </div>
            <div className="form-group">
              <label>Longitude</label>
              <input type="text" value={coordinates.lng} disabled />
            </div>
            <MapPicker coordinates={coordinates} setCoordinates={setCoordinates} setAddress={addr => setCabinet(prev => ({ ...prev, location: addr }))} />

            <div className="working-days-container">
              {Object.entries(cabinet.workingDays).map(([day, info]) => (
                <div key={day} className="day-card">
                  <label>
                    <input type="checkbox" checked={info.active} onChange={e => handleDayChange(day, 'active', e.target.checked)} />
                    {day}
                  </label>
                  {info.active && (
                    <>
                      <input type="time" value={info.from} onChange={e => handleDayChange(day, 'from', e.target.value)} />
                      <input type="time" value={info.to} onChange={e => handleDayChange(day, 'to', e.target.value)} />
                    </>
                  )}
                </div>
              ))}
            </div>

            <div className="form-button">
              <HashLink to="/super-admin/cabinets"><BackButton /></HashLink>
              <SaveButton onClick={handleSubmit} />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddCabinet;
