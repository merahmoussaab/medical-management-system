import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./superadmin.css";
import { SaveButton, BackButton, UnlinkButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import { useNavigate } from "react-router-dom";
import MapPicker from "../components/mappicker";

function AddCabinet() {
  const daysOfWeek = [
    "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday", "Sunday"
  ];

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

  const updateMapFromAddress = async (address) => {
    if (address.length < 3) return;

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${address}`
      );
      const data = await res.json();
      if (data.length > 0) {
        const { lat, lon, display_name } = data[0];

        setCoordinates({ lat, lng: lon });
        setCabinet(prev => ({ ...prev, location: display_name }));
      }
    } catch (err) {
      console.log("Location search error:", err);
    }
  };

  const updateAddressFromMap = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      const data = await res.json();

      if (data && data.display_name) {
        setCabinet(prev => ({ ...prev, location: data.display_name }));
      }
    } catch (err) {
      console.log("Reverse geocode error:", err);
    }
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

  const navigate = useNavigate();

  const addNewDoctor = () => {
    navigate("/super-admin/add-doctor");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cabinet.name.trim()) {
      alert("Please enter the cabinet name.");
      return;
    }

    if (!isNaN(cabinet.name)) {
      alert("Cabinet name cannot be a number.");
      return;
    }

    if (!cabinet.location.trim()) {
      alert("Please enter the location.");
      return;
    }

    console.log("Submitting Cabinet:", cabinet, coordinates);
    alert("Cabinet added successfully!");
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

          <button className="add-new-doctor-btn" onClick={addNewDoctor}>
            + Add New Doctor
          </button>
        </div>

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
                  updateMapFromAddress(e.target.value);
                }}
                placeholder="Enter street, city…"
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
              setCoordinates={(coords) => {
                setCoordinates(coords);
                updateAddressFromMap(coords.lat, coords.lng);
              }}
              setAddress={(addr) =>
                setCabinet(prev => ({ ...prev, location: addr }))
              }
            />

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
