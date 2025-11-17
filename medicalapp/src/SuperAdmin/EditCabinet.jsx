import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import { useLocation } from "react-router-dom";

function EditCabinet() {
  const location = useLocation();
  const selectedCabinet = location.state?.cabinet || {};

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
    workingDays: selectedCabinet.workingDays || defaultWorkingDays,
  });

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

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cabinet.name.trim()) {
      alert("Please enter the cabinet name.");
      return;
    }

    if (!cabinet.location.trim()) {
      alert("Please enter the location.");
      return;
    }

    // Validate working hours
    for (const [day, info] of Object.entries(cabinet.workingDays)) {
      if (info.active) {
        if (!info.from || !info.to) {
          alert(`Please select both start and end times for ${day}.`);
          return;
        }
        if (info.from >= info.to) {
          alert(`Start time must be earlier than end time for ${day}.`);
          return;
        }
      }
    }

    console.log("Updated Cabinet:", cabinet);
    alert("Cabinet updated successfully!");
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Cabinet" username="Super Admin" />

      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Edit Cabinet</h2>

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
