import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton, BackButton, UnlinkButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import MapPicker from "../components/mappicker";
import "../main.css";
import "./superadmin.css";

function EditCabinet() {
  const { id } = useParams();
  const navigate = useNavigate();
  const weekDays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

  const [doctors, setDoctors] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [loading, setLoading] = useState(true);
  const [coordinates, setCoordinates] = useState({ lat: "", lng: "" });

  const [cabinet, setCabinet] = useState({
    name: "",
    location: "",
    doctors: [],
    superDoctorId: "",
    workingDays: weekDays.reduce((acc, day) => ({
      ...acc,
      [day]: { active: false, from: "09:00", to: "17:00" }
    }), {}),
  });

  useEffect(() => {
    axios.get(`http://localhost/Backend/SuperAdmin/edit_cabinet.php?id=${id}`, { withCredentials: true })
      .then(res => {
        if (res.data.success) {
          setCabinet({ ...res.data.cabinet, superDoctorId: res.data.cabinet.superDoctorId || "" });
          setCoordinates({ lat: res.data.cabinet.lat, lng: res.data.cabinet.lng });
          setDoctors(res.data.allDoctors || []);
        }
        setLoading(false);
      });
  }, [id]);

  const handleDayChange = (day, field, value) => {
    setCabinet(prev => ({
      ...prev,
      workingDays: { ...prev.workingDays, [day]: { ...prev.workingDays[day], [field]: value } },
    }));
  };

  const addDoctor = () => {
    if (!selectedDoctorId) return;
    const docIdNum = Number(selectedDoctorId);
    if (cabinet.doctors.some(d => d.id === docIdNum)) return alert("Already assigned");
    const doc = doctors.find(d => d.id === docIdNum);
    setCabinet(prev => ({ ...prev, doctors: [...prev.doctors, doc] }));
    setSelectedDoctorId("");
  };

  const removeDoctor = (docId) => {
    if (window.confirm("Unlink this doctor? Their star status will be removed.")) {
      setCabinet(prev => {
        const isManager = Number(prev.superDoctorId) === docId;
        return {
          ...prev,
          doctors: prev.doctors.filter(d => d.id !== docId),
          superDoctorId: isManager ? "" : prev.superDoctorId
        };
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`http://localhost/Backend/SuperAdmin/edit_cabinet.php?id=${id}`,
        { ...cabinet, lat: coordinates.lat, lng: coordinates.lng }, { withCredentials: true });
      if (res.data.success) { alert("Cabinet Updated Successfully!"); navigate("/super-admin/cabinets"); }
    } catch (err) { alert("Error saving changes"); }
  };

  if (loading) return <Layout role="superadmin"><Navbar title="Edit Cabinet" /><div className="dashboard-container">Loading...</div></Layout>;

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Cabinet" username="Super Admin" />
      <div className="dashboard-container">

        <div className="edit-profile-card">
          <h2 className="edit-title">Manage Doctors</h2>
          <div className="doctor-list">
            {cabinet.doctors.length === 0 ? <p>No doctors assigned.</p> :
              cabinet.doctors.map(doc => (
                <div className="doctor-item" key={doc.id}>
                  <span>{doc.name} - {doc.specialty}</span>
                  <UnlinkButton onClick={() => removeDoctor(doc.id)} />
                </div>
              ))
            }
          </div>
          <div className="doctor-select-row">
            <select value={selectedDoctorId} onChange={e => setSelectedDoctorId(e.target.value)}>
              <option value="">-- Select Doctor to Add --</option>
              {doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
            <button type="button" onClick={addDoctor} className="assign-doctor-btn">Assign</button>
          </div>
          <div className="form-group" style={{ marginTop: '20px' }}>
            <label>Cabinet Manager (Super Doctor)</label>
            <select name="superDoctorId" value={cabinet.superDoctorId} onChange={e => setCabinet({ ...cabinet, superDoctorId: e.target.value })}>
              <option value="">-- No Manager Assigned --</option>
              {cabinet.doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
        </div>

        <div className="edit-profile-card">
          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Cabinet Name *</label>
              <input type="text" value={cabinet.name} onChange={e => setCabinet({ ...cabinet, name: e.target.value })} required />
            </div>
            <div className="form-group"><label>Location</label><input type="text" value={cabinet.location} readOnly /></div>
            <div className="form-row">
              <div className="form-group"><label>Latitude</label><input type="text" value={coordinates.lat} disabled /></div>
              <div className="form-group"><label>Longitude</label><input type="text" value={coordinates.lng} disabled /></div>
            </div>
            <MapPicker coordinates={coordinates} setCoordinates={setCoordinates} setAddress={addr => setCabinet(prev => ({ ...prev, location: addr }))} />

            <h3 className="section-title">Working Days</h3>
            <div className="working-days-container">
              {weekDays.map(day => (
                <div key={day} className="day-card">
                  <label><input type="checkbox" checked={cabinet.workingDays[day].active} onChange={e => handleDayChange(day, 'active', e.target.checked)} /> {day}</label>
                  {cabinet.workingDays[day].active && (
                    <div className="time-inputs">
                      <input type="time" value={cabinet.workingDays[day].from} onChange={e => handleDayChange(day, 'from', e.target.value)} />
                      <input type="time" value={cabinet.workingDays[day].to} onChange={e => handleDayChange(day, 'to', e.target.value)} />
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="form-button"><HashLink to="/super-admin/cabinets"><BackButton /></HashLink><SaveButton type="submit" /></div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default EditCabinet;