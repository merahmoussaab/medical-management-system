import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { SaveButton, BackButton, UnlinkButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import { useLocation, useNavigate } from "react-router-dom";
import MapPicker from "../components/mappicker";

function EditCabinet() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedCabinet = location.state?.cabinet || {};

  const allDoctors = [
    { id: 1, name: "Dr. Ahmed", specialty: "Dermatologist", avatar: "../assets/doc1.png" },
    { id: 2, name: "Dr. Sara", specialty: "Cardiologist", avatar: "../assets/doc3.png" },
    { id: 3, name: "Dr. Malik", specialty: "Dentist", avatar: "../assets/doc2.png" },
    { id: 4, name: "Dr. Lina", specialty: "Neurologist", avatar: "../assets/doc4.png" },
    { id: 5, name: "Dr. Youcef", specialty: "General Medicine", avatar: "../assets/image.png" },
  ];

  const defaultWorkingDays = {
    Monday: { active: false, from: "", to: "" },
    Tuesday: { active: false, from: "", to: "" },
    Wednesday: { active: false, from: "", to: "" },
    Thursday: { active: false, from: "", to: "" },
    Friday: { active: false, from: "", to: "" },
    Saturday: { active: false, from: "", to: "" },
    Sunday: { active: false, from: "", to: "" },
  };

  const [cabinet, setCabinet] = useState({
    name: selectedCabinet.name || "",
    location: selectedCabinet.location || "",
    doctors: selectedCabinet.doctors || [],
    workingDays: selectedCabinet.workingDays || defaultWorkingDays,
    lat: selectedCabinet.lat || "",
    lng: selectedCabinet.lng || "",
  });

  const [selectedDoctorId, setSelectedDoctorId] = useState("");

  useEffect(() => {
    if (cabinet.location.length < 3) return;

    const fetchCoords = async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${cabinet.location}`
        );
        const data = await res.json();
        if (data[0]) {
          setCabinet((prev) => ({
            ...prev,
            lat: data[0].lat,
            lng: data[0].lon,
          }));
        }
      } catch (err) {
        console.log("Location search error:", err);
      }
    };

    fetchCoords();
  }, [cabinet.location]);

  const updateLocationFromMap = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      const data = await res.json();

      setCabinet((prev) => ({
        ...prev,
        lat,
        lng,
        location: data.display_name || prev.location,
      }));
    } catch (err) {
      console.log("Reverse geocode error:", err);
    }
  };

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

    if (cabinet.doctors.length >= 5) {
      alert("Maximum 5 doctors allowed.");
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
    navigate("/super-admin/add-doctor", {
      state: { assignToCabinet: true, cabinetId: selectedCabinet.id },
    });
  };

  const handleSubmit = (e) => {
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

    alert("Cabinet updated successfully!");
    console.log("UPDATED CABINET DATA:", cabinet);
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Cabinet" username="Super Admin" />

      <div className="dashboard-container">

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
            <select
              value={selectedDoctorId}
              onChange={(e) => setSelectedDoctorId(e.target.value)}
            >
              <option value="">-- Select Doctor --</option>
              {allDoctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.name} ({doc.specialty})
                </option>
              ))}
            </select>

            <button className="assign-doctor-btn" onClick={addDoctor}>
              Assign
            </button>
          </div>

          <button className="add-new-doctor-btn" onClick={addNewDoctor}>
            + Add New Doctor
          </button>
        </div>

        <div className="edit-profile-card">
          <h2 className="edit-title">Edit Cabinet Details</h2>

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
              <label>Location (text)</label>
              <input
                type="text"
                name="location"
                value={cabinet.location}
                onChange={handleChange}
                placeholder="Street, city..."
              />
            </div>

            <div className="form-group">
              <label>Latitude</label>
              <input type="text" value={cabinet.lat} disabled />
            </div>

            <div className="form-group">
              <label>Longitude</label>
              <input type="text" value={cabinet.lng} disabled />
            </div>

            <MapPicker
              coordinates={{ lat: cabinet.lat, lng: cabinet.lng }}
              setCoordinates={(coords) => updateLocationFromMap(coords.lat, coords.lng)}
              setAddress={(addr) =>
                setCabinet((prev) => ({ ...prev, location: addr }))
              }
            />

            <div className="form-group">
              <label>Working Days & Hours</label>

              <div className="working-days-container">
                {Object.entries(cabinet.workingDays).map(([day, info]) => (
                  <div key={day} className="day-hour-card">
                    <label className="day-checkbox">
                      <input
                        type="checkbox"
                        checked={info.active}
                        onChange={(e) =>
                          handleDayChange(day, "active", e.target.checked)
                        }
                      />
                      {day}
                    </label>

                    {info.active && (
                      <div className="time-inputs">
                        <input
                          type="time"
                          value={info.from}
                          onChange={(e) =>
                            handleDayChange(day, "from", e.target.value)
                          }
                        />
                        <span>to</span>
                        <input
                          type="time"
                          value={info.to}
                          onChange={(e) =>
                            handleDayChange(day, "to", e.target.value)
                          }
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

export default EditCabinet;
