import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { SaveButton, BackButton, UnlinkButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import { useLocation, useNavigate } from "react-router-dom";

function EditCabinet() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedCabinet = location.state?.cabinet || {};

  // Temporary static doctors list (replace with API)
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
  });

  const [selectedDoctorId, setSelectedDoctorId] = useState("");

  // Form change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCabinet({ ...cabinet, [name]: value });
  };

  // Working day logic
  const handleDayChange = (day, field, value) => {
    setCabinet((prev) => ({
      ...prev,
      workingDays: {
        ...prev.workingDays,
        [day]: { ...prev.workingDays[day], [field]: value },
      },
    }));
  };

  // Add doctor
  const addDoctor = () => {
    if (!selectedDoctorId) return;

    if (cabinet.doctors.length >= 5) {
      alert("Maximum 5 doctors per cabinet.");
      return;
    }

    const doctor = allDoctors.find((d) => d.id === Number(selectedDoctorId));
    if (!doctor) return;

    if (cabinet.doctors.some((d) => d.id === doctor.id)) {
      alert("Doctor already assigned.");
      return;
    }

    setCabinet((prev) => ({
      ...prev,
      doctors: [...prev.doctors, doctor],
    }));

    setSelectedDoctorId("");
  };

  // Remove doctor
  const removeDoctor = (id) => {
    setCabinet((prev) => ({
      ...prev,
      doctors: prev.doctors.filter((d) => d.id !== id),
    }));
  };

  // Add new doctor navigation
  const addNewDoctor = () => {
    navigate("/super-admin/add-doctor", {
      state: { assignToCabinet: true, cabinetId: selectedCabinet.id },
    });
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cabinet.name.trim() || !cabinet.location.trim()) {
      alert("Please fill all fields.");
      return;
    }

    for (const [day, info] of Object.entries(cabinet.workingDays)) {
      if (info.active && (!info.from || !info.to || info.from >= info.to)) {
        alert(`Invalid working hours for ${day}`);
        return;
      }
    }

    console.log("Updated Cabinet:", cabinet);
    alert("Cabinet updated successfully!");
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Cabinet" username="Super Admin" />

      <div className="dashboard-container">

        {/* =======================
            ASSIGNED DOCTORS SECTION
        ======================== */}
        <div className="edit-profile-card">
          <h2 className="edit-title">Assigned Doctors</h2>

          {/* --- Doctors List --- */}
          <div className="doctor-list">
            {cabinet.doctors.length === 0 ? (
              <p className="no-doctors-text">No doctors assigned yet.</p>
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

          {/* --- Assign existing doctor --- */}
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
              Assign Doctor
            </button>
          </div>

          {/* --- Add new doctor --- */}
          <button className="add-new-doctor-btn" onClick={addNewDoctor}>
            + Add New Doctor
          </button>
        </div>

        {/* =======================
            CABINET FORM SECTION
        ======================== */}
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
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={cabinet.location}
                onChange={handleChange}
                placeholder="Location"
              />
            </div>

            {/* Working Days */}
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
