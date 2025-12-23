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

  // fetch saved availability when a week is selected
  useEffect(() => {
    if (!selectedWeek) return;

    axios
      .get(`http://localhost/Backend/SuperDoctor/availability.php?week=${selectedWeek}`, { withCredentials: true })
      .then(res => {
        if (res.data.availability) {
          setAvailability(prev => ({ ...prev, ...res.data.availability }));
        }
      })
      .catch(err => console.error("Failed to fetch availability:", err));
  }, [selectedWeek]);

  const handleWeekSubmit = (e) => {
    e.preventDefault();
    const weekId = e.target.week.value.trim();
    if (!weekId) return alert("Please select a week.");
    setSelectedWeek(weekId);
  };

  const handleTimeChange = (day, field, value) => {
    setAvailability(prev => ({
      ...prev,
      [day]: { ...prev[day], [field]: value },
    }));
  };

  const handleWorkToggle = (day) => {
    setAvailability(prev => ({
      ...prev,
      [day]: { ...prev[day], works: !prev[day].works },
    }));
  };

  const handleSave = async () => {
    if (!selectedWeek) return;
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost/Backend/SuperDoctor/availability.php",
        { week: selectedWeek, availability },
        { withCredentials: true }
      );

      if (response.data.success) {
        alert("Availability saved successfully!");
      } else {
        alert(response.data.error || "Failed to save availability.");
      }
    } catch (err) {
      console.error(err);
      alert("Network or server error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Doctor Availability" username="Dr. Mohammed" />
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
                        checked={availability[day].works}
                        onChange={() => handleWorkToggle(day)}
                      />
                      Works this day
                    </label>
                  </div>

                  <div className="time-select">
                    <div className="select-group">
                      <label>From:</label>
                      <select
                        disabled={!availability[day].works}
                        value={availability[day].from}
                        onChange={(e) => handleTimeChange(day, "from", e.target.value)}
                      >
                        <option value="">-- Select --</option>
                        {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>

                    <div className="select-group">
                      <label>To:</label>
                      <select
                        disabled={!availability[day].works}
                        value={availability[day].to}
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
