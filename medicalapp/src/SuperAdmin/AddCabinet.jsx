import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./superadmin.css";
import { SaveButton, BackButton, UnlinkButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import MapPicker from "../components/mappicker"; 

function AddCabinet() {
  const daysOfWeek = [
    "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday", "Sunday"
  ];

  // Temporary static doctors list
  const allDoctors = [
    { id: 1, name: "Dr. Ahmed", specialty: "Dermatologist", avatar: "../assets/doc1.png" },
    { id: 2, name: "Dr. Sara", specialty: "Cardiologist", avatar: "../assets/doc3.png" },
    { id: 3, name: "Dr. Malik", specialty: "Dentist", avatar: "../assets/doc2.png" },
    { id: 4, name: "Dr. Lina", specialty: "Neurologist", avatar: "../assets/doc4.png" },
    { id: 5, name: "Dr. Youcef", specialty: "General Medicine", avatar: "../assets/image.png" },
  ];

  const [cabinet, setCabinet] = useState({
    name: "",
    location: "",
    doctors: [],
    workingHours: daysOfWeek.reduce((acc, day) => {
      acc[day] = { active: false, startTime: "", endTime: "" };
      return acc;
    }, {})
  });

  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [coordinates, setCoordinates] = useState({ lat: "", lng: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCabinet({ ...cabinet, [name]: value });
  };

  const handleDayToggle = (day) => {
    setCabinet({
      ...cabinet,
      workingHours: {
        ...cabinet.workingHours,
        [day]: {
          ...cabinet.workingHours[day],
          active: !cabinet.workingHours[day].active
        }
      }
    });
  };

  const handleTimeChange = (day, type, value) => {
    setCabinet({
      ...cabinet,
      workingHours: {
        ...cabinet.workingHours,
        [day]: { ...cabinet.workingHours[day], [type]: value }
      }
    });
  };

  const searchLocations = async (query) => {
    if (query.length < 3) {
      setSuggestions([]);
      return;
    }
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${query}`
    );
    const data = await res.json();
    setSuggestions(data);
  };

  const handleAddressSelect = (item) => {
    setCabinet({ ...cabinet, location: item.display_name });
    setCoordinates({ lat: item.lat, lng: item.lon });
    setSuggestions([]);
  };

  // Assign doctor
  const addDoctor = () => {
    if (!selectedDoctorId) return;

    if (cabinet.doctors.length >= 5) {
      alert("Maximum 5 doctors per cabinet.");
      return;
    }

    const doctor = allDoctors.find(d => d.id === Number(selectedDoctorId));
    if (!doctor) return;

    if (cabinet.doctors.some(d => d.id === doctor.id)) {
      alert("Doctor already assigned.");
      return;
    }

    setCabinet(prev => ({
      ...prev,
      doctors: [...prev.doctors, doctor]
    }));

    setSelectedDoctorId("");
  };

  const removeDoctor = (id) => {
    setCabinet(prev => ({
      ...prev,
      doctors: prev.doctors.filter(d => d.id !== id)
    }));
  };

  const addNewDoctor = () => {
    alert("Navigate to Add Doctor page"); // Replace with navigation logic if needed
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cabinet.name.trim() || !cabinet.location.trim()) {
      alert("Please enter both Cabinet Name and Location.");
      return;
    }

    const activeDays = daysOfWeek.filter(d => cabinet.workingHours[d].active);
    if (activeDays.length === 0) {
      alert("Please select at least one working day.");
      return;
    }

    for (let day of activeDays) {
      const { startTime, endTime } = cabinet.workingHours[day];
      if (!startTime || !endTime) {
        alert(`Please enter start and end time for ${day}.`);
        return;
      }
      if (startTime >= endTime) {
        alert(`End time must be after start time for ${day}.`);
        return;
      }
    }

    console.log("Submitting Cabinet:", cabinet, coordinates);
    alert("Cabinet added successfully!");
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Add Cabinet" username="Super Admin" />

      <div className="dashboard-container">

        {/* =======================
            ASSIGNED DOCTORS SECTION
        ======================== */}
        <div className="edit-profile-card">
          <h2 className="edit-title">Assign Doctors</h2>

          {/* Doctor List */}
          <div className="doctor-list">
            {cabinet.doctors.length === 0 ? (
              <p className="no-doctors-text">No doctors assigned yet.</p>
            ) : (
              cabinet.doctors.map(doc => (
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

          {/* Assign existing doctor */}
          <div className="doctor-select-row">
            <select
              value={selectedDoctorId}
              onChange={e => setSelectedDoctorId(e.target.value)}
            >
              <option value="">-- Select Doctor --</option>
              {allDoctors.map(doc => (
                <option key={doc.id} value={doc.id}>
                  {doc.name} ({doc.specialty})
                </option>
              ))}
            </select>
            <button className="assign-doctor-btn" onClick={addDoctor}>
              Assign Doctor
            </button>
          </div>

          {/* Add new doctor */}
          <button className="add-new-doctor-btn" onClick={addNewDoctor}>
            + Add New Doctor
          </button>
        </div>

        {/* =======================
            CABINET FORM SECTION
        ======================== */}
        <div className="edit-profile-card">
          <h2 className="edit-title">Add Cabinet Details</h2>

          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Cabinet Name</label>
              <input
                type="text"
                name="name"
                value={cabinet.name}
                onChange={handleChange}
                placeholder="Cabinet name"
              />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={cabinet.location}
                onChange={(e) => {
                  handleChange(e);
                  searchLocations(e.target.value);
                }}
                placeholder="Enter street, city, etc."
                autoComplete="off"
              />
              {suggestions.length > 0 && (
                <div className="autocomplete-box">
                  {suggestions.map(item => (
                    <div
                      key={item.place_id}
                      className="autocomplete-item"
                      onClick={() => handleAddressSelect(item)}
                    >
                      {item.display_name}
                    </div>
                  ))}
                </div>
              )}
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
              setAddress={addr => setCabinet({ ...cabinet, location: addr })}
            />

            <div className="form-group">
              <label>Working Days & Hours</label>
              <div className="working-days-container">
                {daysOfWeek.map(day => (
                  <div key={day} className="day-hour-card">
                    <label className="day-checkbox">
                      <input
                        type="checkbox"
                        checked={cabinet.workingHours[day].active}
                        onChange={() => handleDayToggle(day)}
                      />
                      {day}
                    </label>

                    {cabinet.workingHours[day].active && (
                      <div className="time-inputs">
                        <input
                          type="time"
                          value={cabinet.workingHours[day].startTime}
                          onChange={e => handleTimeChange(day, "startTime", e.target.value)}
                        />
                        <span>to</span>
                        <input
                          type="time"
                          value={cabinet.workingHours[day].endTime}
                          onChange={e => handleTimeChange(day, "endTime", e.target.value)}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="form-button">
              <HashLink to="/super-admin/cabinets">
                <BackButton />
              </HashLink>
              <SaveButton onClick={handleSubmit} />
            </div>
          </form>
        </div>

      </div>
    </Layout>
  );
}

export default AddCabinet;
