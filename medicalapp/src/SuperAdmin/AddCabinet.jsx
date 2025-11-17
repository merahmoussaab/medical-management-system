import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./superadmin.css";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function AddCabinet() {
  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const [cabinet, setCabinet] = useState({
    name: "",
    location: "",
    workingHours: daysOfWeek.reduce((acc, day) => {
      acc[day] = { active: false, startTime: "", endTime: "" };
      return acc;
    }, {}),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCabinet({ ...cabinet, [name]: value });
  };

  const handleDayToggle = (day) => {
    setCabinet({
      ...cabinet,
      workingHours: {
        ...cabinet.workingHours,
        [day]: { ...cabinet.workingHours[day], active: !cabinet.workingHours[day].active },
      },
    });
  };

  const handleTimeChange = (day, type, value) => {
    setCabinet({
      ...cabinet,
      workingHours: {
        ...cabinet.workingHours,
        [day]: { ...cabinet.workingHours[day], [type]: value },
      },
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cabinet.name.trim() || !cabinet.location.trim()) {
      alert("Please enter both Cabinet Name and Location.");
      return;
    }

    const activeDays = daysOfWeek.filter(day => cabinet.workingHours[day].active);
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

    console.log(cabinet);
    alert("Cabinet added successfully!");
    
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Add Cabinet" username="Super Admin" />

      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Add Cabinet</h2>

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
                {daysOfWeek.map((day) => (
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
                          onChange={(e) => handleTimeChange(day, "startTime", e.target.value)}
                        />
                        <span>to</span>
                        <input
                          type="time"
                          value={cabinet.workingHours[day].endTime}
                          onChange={(e) => handleTimeChange(day, "endTime", e.target.value)}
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
