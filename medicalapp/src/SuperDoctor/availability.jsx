import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../Doctor/availability.css";
import { BackButton, SaveButton } from "../components/buttons";
import axios from "axios";

function Availability() {
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [loading, setLoading] = useState(false);

  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const generateHours = () => {
    const hours = [];
    for (let h = 9; h <= 23; h++) {
      const suffix = h >= 12 ? "PM" : "AM";
      const display = h > 12 ? h - 12 : h;
      hours.push(`${display}:00 ${suffix}`);
    }
    return hours;
  };

  const timeOptions = generateHours();

  const [availability, setAvailability] = useState(
    days.reduce((acc, day) => {
      acc[day] = { works: true, from: "", to: "" };
      return acc;
    }, {})
  );

  const handleWeekSubmit = async (e) => {
    e.preventDefault();
    const week = e.target.week.value.trim();
    if (!week) return alert("Please select a week.");

    setSelectedWeek(week);

    try {
      const res = await axios.get(
        "http://localhost/Backend/SuperDoctor/availability.php",
        { params: { week, doctorId: 1 } } // replace 1 with session/real ID
      );
      if (res.data.availability) {
        setAvailability(res.data.availability);
      } else {
        alert("No availability found for this week, start setting your schedule.");
        // reset to default
        setAvailability(days.reduce((acc, day) => {
          acc[day] = { works: true, from: "", to: "" };
          return acc;
        }, {}));
      }
    } catch (err) {
      console.error(err);
      alert("Failed to fetch availability.");
    }
  };

  const handleSave = async () => {
    try {
      await axios.post(
        "http://localhost/Backend/SuperDoctor/availability.php",
        { week: selectedWeek, availability },
        { withCredentials: true }
      );
      alert("Availability saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to save availability.");
    }
  };


  const fetchAvailability = async (week) => {
    try {
      const doctorId = 1; // replace with actual logged-in doctor ID (session/token)
      const res = await axios.get(
        `http://localhost/Backend/SuperDoctor/availability.php`,
        {
          params: { week, doctorId }
        }
      );
      if (res.data.availability) {
        setAvailability(res.data.availability);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to fetch availability.");
    }
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Doctor Availability" username="Dr. Mohamed" />
      <div className="modify-container">
        <div className={`main ${selectedWeek ? "days-mode" : "week-mode"}`}>
          <h2 id="modifytitle">Doctor Availability</h2>

          {!selectedWeek ? (
            <form onSubmit={handleWeekSubmit} id="modifyform">
              <div id="grp">
                <label>Select your week</label>
                <input type="week" name="week" />
              </div>
              <div id="btn">
                <Link to="/SuperDoctor/Dashboard"><BackButton /></Link>
                <button type="submit" className="save-btn">Go</button>
              </div>
            </form>
          ) : (
            <>
              {days.map(day => (
                <div key={day} className="day-box">
                  <div className="day-header">
                    <h3>{day}</h3>
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={availability[day]?.works || false}
                        onChange={() => handleWorkToggle(day)}
                      />
                      Works this day
                    </label>
                  </div>

                  <div className="time-select">
                    <div className="select-group">
                      <label>From:</label>
                      <select
                        disabled={!availability[day]?.works}
                        value={availability[day]?.from || ""}
                        onChange={(e) => handleTimeChange(day, "from", e.target.value)}
                      >
                        <option value="">-- Select --</option>
                        {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="select-group">
                      <label>To:</label>
                      <select
                        disabled={!availability[day]?.works}
                        value={availability[day]?.to || ""}
                        onChange={(e) => handleTimeChange(day, "to", e.target.value)}
                      >
                        <option value="">-- Select --</option>
                        {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              ))}
              <div id="btn">
                <button onClick={() => setSelectedWeek(null)}><BackButton /></button>
                <button onClick={handleSave} disabled={loading}><SaveButton /></button>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default Availability;
