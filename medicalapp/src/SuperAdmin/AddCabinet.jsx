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
  const navigate = useNavigate();
  const weekDays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

  const [availableDocs, setAvailableDocs] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [coordinates, setCoordinates] = useState({ lat: "", lng: "" });
  const [limit, setLimit] = useState(10);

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
    axios.get("http://localhost/Backend/SuperAdmin/add_cabinet.php", { withCredentials: true })
      .then(res => {
        if (res.data.success) {
          setAvailableDocs(res.data.doctors || []);
          setLimit(res.data.limit || 10);
        }
      })
      .catch(err => console.error("Error fetching unassigned doctors:", err));
  }, []);

  const handleDayChange = (day, field, value) => {
    setCabinet(prev => ({
      ...prev,
      workingDays: { ...prev.workingDays, [day]: { ...prev.workingDays[day], [field]: value } },
    }));
  };

  const addDoctorToList = () => {
    if (!selectedDoctorId) return;
    const docId = Number(selectedDoctorId);

    if (cabinet.doctors.length >= limit) return alert(`Limit is ${limit}`);
    if (cabinet.doctors.some(d => d.id === docId)) return alert("Already in list");

    const doctor = availableDocs.find(d => d.id === docId);
    setCabinet(prev => ({ ...prev, doctors: [...prev.doctors, doctor] }));
    setSelectedDoctorId("");
  };

  // --- MODIFICATION START: UNLINK ALERT ---
  const removeDoctorFromList = (id, name) => {
    const confirmUnlink = window.confirm(`Are you sure you want to remove Dr. ${name} from this cabinet?`);

    if (confirmUnlink) {
      setCabinet(prev => ({
        ...prev,
        doctors: prev.doctors.filter(d => d.id !== id),
        // If the unlinked doctor was the manager, reset the manager field
        superDoctorId: prev.superDoctorId == id ? "" : prev.superDoctorId
      }));
    }
  };
  // --- MODIFICATION END ---

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cabinet.name.trim() || !coordinates.lat || !coordinates.lng) {
      alert("Please enter a cabinet name and select a location on the map.");
      return;
    }

    try {
      const res = await axios.post("http://localhost/Backend/SuperAdmin/add_cabinet.php",
        { ...cabinet, coordinates }, { withCredentials: true });
      if (res.data.success) {
        alert("Cabinet Created Successfully!");
        navigate("/super-admin/cabinets");
      } else {
        alert(res.data.error);
      }
    } catch (err) { alert("Server Error while saving cabinet"); }
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Add New Cabinet" username="Super Admin" />
      <div className="dashboard-container">

        <div className="edit-profile-card">
          <h2 className="edit-title">Assign Doctors & Manager</h2>

          <div className="doctor-list">
            {cabinet.doctors.length === 0 ? <p className="empty-msg">No doctors added yet.</p> :
              cabinet.doctors.map(doc => (
                <div className="doctor-item" key={doc.id}>
                  <span>{doc.fullname} ({doc.specialty})</span>
                  {/* Pass the name to the alert function */}
                  <UnlinkButton onClick={() => removeDoctorFromList(doc.id, doc.fullname)} />
                </div>
              ))
            }
          </div>

          <div className="doctor-select-row">
            <select value={selectedDoctorId} onChange={e => setSelectedDoctorId(e.target.value)}>
              <option value="">-- Select Unassigned Doctor --</option>
              {availableDocs.filter(ad => !cabinet.doctors.some(cd => cd.id === ad.id)).map(d => (
                <option key={d.id} value={d.id}>{d.fullname}</option>
              ))}
            </select>
            <button type="button" onClick={addDoctorToList} className="assign-doctor-btn">Add to Cabinet</button>
          </div>

          <div className="form-group" style={{ marginTop: "20px" }}>
            <label>Cabinet Manager (Super Doctor)</label>
            <select
              value={cabinet.superDoctorId}
              onChange={e => setCabinet({ ...cabinet, superDoctorId: e.target.value })}
            >
              <option value="">-- No Manager Assigned --</option>
              {cabinet.doctors.map(d => (
                <option key={d.id} value={d.id}>{d.fullname}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="edit-profile-card">
          <h2 className="edit-title">Cabinet Details</h2>
          <form onSubmit={handleSubmit} className="edit-form">
            <div className="form-group">
              <label>Cabinet Name *</label>
              <input type="text" placeholder="Enter cabinet name" value={cabinet.name} onChange={e => setCabinet({ ...cabinet, name: e.target.value })} required />
            </div>

            <div className="form-group">
              <label>Location Address</label>
              <input type="text" value={cabinet.location} readOnly placeholder="Select a point on the map..." />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Latitude</label>
                <input type="text" value={coordinates.lat} disabled placeholder="0.000000" />
              </div>
              <div className="form-group">
                <label>Longitude</label>
                <input type="text" value={coordinates.lng} disabled placeholder="0.000000" />
              </div>
            </div>

            <div className="form-group">
              <label>Pick Location on Map *</label>
              <MapPicker coordinates={coordinates} setCoordinates={setCoordinates} setAddress={addr => setCabinet(prev => ({ ...prev, location: addr }))} />
            </div>

            <h3 className="section-title">Schedule / Working Days</h3>
            <div className="working-days-container">
              {weekDays.map(day => (
                <div key={day} className="day-card">
                  <label className="day-label">
                    <input type="checkbox" checked={cabinet.workingDays[day].active} onChange={e => handleDayChange(day, 'active', e.target.checked)} />
                    <span>{day}</span>
                  </label>
                  {cabinet.workingDays[day].active && (
                    <div className="time-inputs">
                      <input type="time" value={cabinet.workingDays[day].from} onChange={e => handleDayChange(day, 'from', e.target.value)} />
                      <span>to</span>
                      <input type="time" value={cabinet.workingDays[day].to} onChange={e => handleDayChange(day, 'to', e.target.value)} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="form-button">
              <HashLink to="/super-admin/cabinets"><BackButton /></HashLink>
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddCabinet;