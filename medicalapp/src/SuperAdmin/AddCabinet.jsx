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
  const [cabinet, setCabinet] = useState({
    name: "",
    location: "",
    doctors: [],
  });
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [coordinates, setCoordinates] = useState({ lat: "", lng: "" });
  const navigate = useNavigate();

  /* ================= FETCH DOCTORS ================= */
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    axios
      .get("http://localhost/medicalapp/Backend/SuperAdmin/add_cabinet.php", { withCredentials: true })
      .then(res => {
        setDoctors(res.data.doctors);
        setLimit(res.data.limit || 10);
      })
      .catch(() => alert("Failed to fetch doctors"));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCabinet({ ...cabinet, [name]: value });
  };

  const addDoctor = () => {
    if (!selectedDoctorId) return;

    if (cabinet.doctors.length >= limit) {
      alert(`Maximum ${limit} doctors allowed per cabinet.`);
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
    setCabinet(prev => ({
      ...prev,
      doctors: prev.doctors.filter(d => d.id !== id)
    }));
  };

  const addNewDoctor = () => {
    navigate("/super-admin/add-doctor");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cabinet.name.trim() || !cabinet.location.trim()) {
      alert("Please fill cabinet name and location.");
      return;
    }
    try {
      const res = await axios.post(
        "http://localhost/medicalapp/Backend/SuperAdmin/add_cabinet.php",
        { name: cabinet.name, location: cabinet.location, coordinates, doctors: cabinet.doctors },
        { withCredentials: true }
      );
      if (res.data.success) {
        alert("Cabinet added successfully!");
        setCabinet({ name: "", location: "", doctors: [] });
        setCoordinates({ lat: "", lng: "" });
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
      <Navbar title="Add Cabinet" username="Super Admin" />
      <div className="dashboard-container">

        <div className="edit-profile-card">
          <h2 className="edit-title">Assign Doctors</h2>
          <div className="doctor-list">
            {cabinet.doctors.length === 0 ? (
              <p className="no-doctors-text">No doctors assigned yet.</p>
            ) : (
              cabinet.doctors.map(doc => (
                <div className="doctor-item" key={doc.id}>
                  <div className="doctor-left">
                    <div className="doctor-info">
                      <span className="doctor-name">{doc.fullname}</span>
                      <span className="doctor-spec">{doc.specialty}</span>
                    </div>
                  </div>
                  <UnlinkButton onClick={() => removeDoctor(doc.id)} />
                </div>
              ))
            )}
          </div>
          <div className="doctor-select-row">
            <select value={selectedDoctorId} onChange={e => setSelectedDoctorId(e.target.value)}>
              <option value="">-- Select Doctor --</option>
              {doctors.map(doc => (
                <option key={doc.id} value={doc.id}>
                  {doc.fullname} ({doc.specialty})
                </option>
              ))}
            </select>
            <button type="button" onClick={addDoctor} className="assign-doctor-btn">Assign Doctor</button>
          </div>
          <button type="button" onClick={addNewDoctor} className="add-new-doctor-btn">+ Add New Doctor</button>
        </div>

        <div className="edit-profile-card">
          <h2 className="edit-title">Add Cabinet Details</h2>
          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Cabinet Name</label>
              <input type="text" name="name" value={cabinet.name} onChange={handleChange} placeholder="Cabinet name" />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input type="text" name="location" value={cabinet.location} onChange={handleChange} placeholder="Enter street, city…" />
            </div>
            <div className="form-group">
              <label>Latitude</label>
              <input type="text" value={coordinates.lat} disabled />
            </div>
            <div className="form-group">
              <label>Longitude</label>
              <input type="text" value={coordinates.lng} disabled />
            </div>
            <MapPicker
              coordinates={coordinates}
              setCoordinates={setCoordinates}
              setAddress={addr => setCabinet(prev => ({ ...prev, location: addr }))}
            />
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
