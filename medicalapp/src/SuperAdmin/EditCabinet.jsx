import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { SaveButton, BackButton, UnlinkButton } from "../components/buttons";
import { useNavigate, useParams } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import MapPicker from "../components/mappicker";
import axios from "axios";

function EditCabinet() {
  const { id } = useParams(); // cabinet id from URL
  const navigate = useNavigate();

  const [cabinet, setCabinet] = useState({
    name: "",
    location: "",
    doctors: [],
    workingDays: {},
    lat: "",
    lng: "",
  });

  const [allDoctors, setAllDoctors] = useState([]);
  const [limits, setLimits] = useState({ doctor: 5 });
  const [selectedDoctorId, setSelectedDoctorId] = useState("");

  // FETCH CABINET AND DOCTORS
  useEffect(() => {
    axios.get(`http://localhost/medicalapp/Backend/SuperAdmin/edit_cabinet.php?id=${id}`, { withCredentials: true })
      .then(res => {
        setCabinet(res.data.cabinet);
        setAllDoctors(res.data.allDoctors);
        setLimits({ doctor: res.data.limit });
      })
      .catch(() => alert("Failed to load cabinet data"));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCabinet({ ...cabinet, [name]: value });
  };

  const handleDayChange = (day, field, value) => {
    setCabinet((prev) => ({
      ...prev,
      workingDays: {
        ...prev.workingDays,
        [day]: { ...prev.workingDays[day], [field]: value },
      },
    }));
  };

  const addDoctor = () => {
    if (!selectedDoctorId) return;

    if (cabinet.doctors.length >= limits.doctor) {
      alert(`Maximum ${limits.doctor} doctors allowed.`);
      return;
    }

    const doctor = allDoctors.find((d) => d.id === Number(selectedDoctorId));

    if (!doctor) return;

    if (cabinet.doctors.some((d) => d.id === doctor.id)) {
      alert("This doctor is already assigned.");
      return;
    }

    setCabinet((prev) => ({
      ...prev,
      doctors: [...prev.doctors, doctor],
    }));

    setSelectedDoctorId("");
  };

  const removeDoctor = (id) => {
    setCabinet((prev) => ({
      ...prev,
      doctors: prev.doctors.filter((d) => d.id !== id),
    }));
  };

  const addNewDoctor = () => {
    navigate("/super-admin/add-doctor", { state: { assignToCabinet: true, cabinetId: id } });
  };

  const updateLocationFromMap = async (lat, lng) => {
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
      const data = await res.json();
      setCabinet((prev) => ({ ...prev, lat, lng, location: data.display_name || prev.location }));
    } catch (err) {
      console.log("Reverse geocode error:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cabinet.name.trim() || !isNaN(cabinet.name.trim())) {
      alert("Cabinet name cannot be empty or a number.");
      return;
    }
    if (!cabinet.location.trim()) {
      alert("Please enter a valid location.");
      return;
    }

    for (const [day, info] of Object.entries(cabinet.workingDays)) {
      if (info.active && (!info.from || !info.to || info.from >= info.to)) {
        alert(`Invalid working hours for ${day}`);
        return;
      }
    }

    try {
      const res = await axios.post(`http://localhost/medicalapp/Backend/SuperAdmin/edit_cabinet.php?id=${id}`, cabinet, { withCredentials: true });
      if (res.data.success) {
        alert("Cabinet updated successfully!");
        navigate("/super-admin/cabinets");
      } else {
        alert(res.data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Cabinet" username="Super Admin" />

      <div className="dashboard-container">
        {/* Assigned Doctors */}
        <div className="edit-profile-card">
          <h2 className="edit-title">Assigned Doctors</h2>

          <div className="doctor-list">
            {cabinet.doctors.length === 0 ? (
              <p className="no-doctors-text">No doctors assigned.</p>
            ) : (
              cabinet.doctors.map((doc) => (
                <div className="doctor-item" key={doc.id}>
                  <div className="doctor-left">
                    <img className="doctor-avatar" src={doc.avatar} alt={doc.name} />
                    <div className="doctor-info">
                      <span className="doctor-name">{doc.name}</span>
                      <span className="doctor-spec">{doc.specialty}</span>
                    </div>
                  </div>
                  <UnlinkButton onClick={() => removeDoctor(doc.id)} />
                </div>
              ))
            )}
          </div>

          <div className="doctor-select-row">
            <select value={selectedDoctorId} onChange={(e) => setSelectedDoctorId(e.target.value)}>
              <option value="">-- Select Doctor --</option>
              {allDoctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.name} ({doc.specialty})
                </option>
              ))}
            </select>
            <button type="button" className="assign-doctor-btn" onClick={addDoctor}>
              Assign
            </button>
          </div>

          <button type="button" className="add-new-doctor-btn" onClick={addNewDoctor}>
            + Add New Doctor
          </button>
        </div>

        {/* Cabinet Details */}
        <div className="edit-profile-card">
          <h2 className="edit-title">Edit Cabinet Details</h2>
          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Cabinet Name</label>
              <input type="text" name="name" value={cabinet.name} onChange={handleChange} placeholder="Cabinet name" />
            </div>

            <div className="form-group">
              <label>Location (text)</label>
              <input type="text" name="location" value={cabinet.location} onChange={handleChange} placeholder="Street, city..." />
            </div>

            <div className="form-group">
              <label>Latitude</label>
              <input type="text" value={cabinet.lat} disabled />
            </div>

            <div className="form-group">
              <label>Longitude</label>
              <input type="text" value={cabinet.lng} disabled />
            </div>

            <MapPicker coordinates={{ lat: cabinet.lat, lng: cabinet.lng }} setCoordinates={(coords) => updateLocationFromMap(coords.lat, coords.lng)} setAddress={(addr) => setCabinet((prev) => ({ ...prev, location: addr }))} />

            <div className="form-group">
              <label>Working Days & Hours</label>
              <div className="working-days-container">
                {Object.entries(cabinet.workingDays).map(([day, info]) => (
                  <div key={day} className="day-hour-card">
                    <label className="day-checkbox">
                      <input type="checkbox" checked={info.active} onChange={(e) => handleDayChange(day, "active", e.target.checked)} />
                      {day}
                    </label>
                    {info.active && (
                      <div className="time-inputs">
                        <input type="time" value={info.from} onChange={(e) => handleDayChange(day, "from", e.target.value)} />
                        <span>to</span>
                        <input type="time" value={info.to} onChange={(e) => handleDayChange(day, "to", e.target.value)} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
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

export default EditCabinet;
