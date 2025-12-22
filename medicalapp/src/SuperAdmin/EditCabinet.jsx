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
  const { id } = useParams();
  const navigate = useNavigate();

  const weekDays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

  const [cabinet, setCabinet] = useState({
    name: "",
    location: "",
    doctors: [],
    workingDays: weekDays.reduce((acc, day) => ({ ...acc, [day]: { active: false, from: "09:00", to: "17:00" } }), {}),
    lat: "",
    lng: "",
    superDoctorId: "",
  });

  const [allDoctors, setAllDoctors] = useState([]);
  const [superDoctors, setSuperDoctors] = useState([]);
  const [limits, setLimits] = useState({ doctor: 5 });
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch cabinet data
  useEffect(() => {
    axios.get(`http://localhost/medicalapp/Backend/SuperAdmin/edit_cabinet.php?id=${id}`, { withCredentials: true })
      .then(res => {
        const data = res.data;
        const workingDays = { ...cabinet.workingDays, ...(data.cabinet?.workingDays || {}) };
        setCabinet({
          name: data.cabinet?.name || "",
          location: data.cabinet?.location || "",
          doctors: data.cabinet?.doctors || [],
          workingDays: workingDays,
          lat: data.cabinet?.lat || "",
          lng: data.cabinet?.lng || "",
          superDoctorId: data.cabinet?.superDoctorId || "",
        });
        setAllDoctors(data.allDoctors || []);
        setSuperDoctors(data.superDoctors || []);
        setLimits({ doctor: data.limit || 5 });
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        alert("Failed to load cabinet data");
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCabinet(prev => ({ ...prev, [name]: value }));
  };

  const handleDayChange = (day, field, value) => {
    setCabinet(prev => ({
      ...prev,
      workingDays: { ...prev.workingDays, [day]: { ...prev.workingDays[day], [field]: value } }
    }));
  };

  const addDoctor = () => {
    if (!selectedDoctorId) return;
    if (cabinet.doctors.length >= limits.doctor) return alert(`Maximum ${limits.doctor} doctors allowed.`);
    const doctor = allDoctors.find(d => d.id === Number(selectedDoctorId));
    if (!doctor) return;
    if (cabinet.doctors.some(d => d.id === doctor.id)) return alert("This doctor is already assigned.");
    setCabinet(prev => ({ ...prev, doctors: [...prev.doctors, doctor] }));
    setSelectedDoctorId("");
  };

  const removeDoctor = (id) => {
    setCabinet(prev => ({ ...prev, doctors: prev.doctors.filter(d => d.id !== id) }));
  };

  const updateLocationFromMap = async (lat, lng) => {
    setCabinet(prev => ({ ...prev, lat: lat || "", lng: lng || "" }));
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
      const data = await res.json();
      setCabinet(prev => ({ ...prev, location: data.display_name || prev.location }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `http://localhost/medicalapp/Backend/SuperAdmin/edit_cabinet.php?id=${id}`,
        {
          ...cabinet,
          workingDays: cabinet.workingDays,
          doctors: cabinet.doctors.map(d => ({ id: d.id })), // Send array of objects with ID, or just IDs? Backend expects objects with 'id'?
          // Wait, add_cabinet.php expects object with 'id'. edit_cabinet.php line 161 loops and uses $doc['id'].
          // So we should send array of objects like [{id: 1}, {id: 2}].
          // cabinet.doctors has full objects. sending them is fine.
          // Let's send cabinet.doctors directly for safety if it matches add logic.
          // BUT sending massive objects is wasteful. Let's send lightweight objects.
        },
        { withCredentials: true }
      );
      if (res.data.success) {
        alert("Cabinet updated successfully!");
        navigate("/super-admin/cabinets");
      } else {
        alert(res.data.error || "Update failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  if (loading) return <Layout role="superadmin"><Navbar title="Edit Cabinet" username="Super Admin" /><p>Loading...</p></Layout>;

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Cabinet" username="Super Admin" />
      <div className="dashboard-container">

        <div className="edit-profile-card">
          <h2>Assigned Doctors</h2>
          {cabinet.doctors.map(d => (
            <div key={d.id} className="doctor-item">
              <div className="doctor-left">
                <img src={d.avatar} alt={d.name} className="doctor-avatar" />
                <div>{d.name} ({d.specialty})</div>
              </div>
              <UnlinkButton onClick={() => removeDoctor(d.id)} />
            </div>
          ))}
          <div className="doctor-select-row">
            <select value={selectedDoctorId} onChange={e => setSelectedDoctorId(e.target.value)}>
              <option value="">-- Select Doctor --</option>
              {allDoctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>)}
            </select>
            <button type="button" className="assign-doctor-btn" onClick={addDoctor}>Assign</button>
          </div>
          <div className="form-group" style={{ marginTop: "20px" }}>
            <label>Super Doctor (Assign to Cabinet)</label>
            <select name="superDoctorId" value={cabinet.superDoctorId} onChange={handleChange}>
              <option value="">-- Select Super Doctor --</option>
              {superDoctors.map(sd => <option key={sd.id} value={sd.id}>{sd.specialty}</option>)}
            </select>
          </div>
        </div>

        <div className="edit-profile-card">
          <h2>Edit Cabinet Details</h2>
          <form onSubmit={handleSubmit}>
            <input name="name" value={cabinet.name} onChange={handleChange} placeholder="Cabinet Name" />
            <input name="location" value={cabinet.location} onChange={handleChange} placeholder="Location" />
            <input value={cabinet.lat} disabled placeholder="Latitude" />
            <input value={cabinet.lng} disabled placeholder="Longitude" />
            <MapPicker coordinates={{ lat: Number(cabinet.lat) || 0, lng: Number(cabinet.lng) || 0 }}
              setCoordinates={coords => updateLocationFromMap(coords.lat, coords.lng)}
              setAddress={addr => setCabinet(prev => ({ ...prev, location: addr }))} />

            <h3>Working Days</h3>
            {weekDays.map(day => (
              <div key={day}>
                <label>
                  <input type="checkbox" checked={cabinet.workingDays[day].active}
                    onChange={e => handleDayChange(day, 'active', e.target.checked)} />
                  {day}
                </label>
                {cabinet.workingDays[day].active && <>
                  <input type="time" value={cabinet.workingDays[day].from}
                    onChange={e => handleDayChange(day, 'from', e.target.value)} />
                  to
                  <input type="time" value={cabinet.workingDays[day].to}
                    onChange={e => handleDayChange(day, 'to', e.target.value)} />
                </>}
              </div>
            ))}

            <div>
              <HashLink to="/super-admin/cabinets"><BackButton /></HashLink>
              <SaveButton type="submit" />
            </div>
          </form>
        </div>

      </div>
    </Layout>
  );
}

export default EditCabinet;
