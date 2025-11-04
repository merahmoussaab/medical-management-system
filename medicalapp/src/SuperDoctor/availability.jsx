import React, { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../Doctor/availability.css";
import { BackButton, SaveButton } from "../components/buttons";

function Availability() {
  const [weekId, setWeekId] = useState("");
  const [selectedWeek, setSelectedWeek] = useState(null);

  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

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

  const handleWeekSubmit = (e) => {
    e.preventDefault();
    if (!weekId) return alert("Please select a week.");
    setSelectedWeek(weekId);
  };

  const handleTimeChange = (day, field, value) => {
    setAvailability((prev) => ({
      ...prev,
      [day]: { ...prev[day], [field]: value },
    }));
  };

  const handleWorkToggle = (day) => {
    setAvailability((prev) => ({
      ...prev,
      [day]: { ...prev[day], works: !prev[day].works },
    }));
  };

  const handleSave = () => {
    alert("Availability saved (frontend only).");
    console.log("Saved:", availability);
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
                <input
                  type="week"
                  value={weekId}
                  onChange={(e) => setWeekId(e.target.value)}
                  required
                />
              </div>

              <div id="btn">
                <Link to="/SuperDoctor/Dashboard">
                  <BackButton />
                </Link>
                <button type="submit" className="save-btn">
                  Go
                </button>
              </div>
            </form>
          ) : (
            <>
              {days.map((day) => (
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
                        onChange={(e) =>
                          handleTimeChange(day, "from", e.target.value)
                        }
                      >
                        <option value="">-- Select --</option>
                        {timeOptions.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="select-group">
                      <label>To:</label>
                      <select
                        disabled={!availability[day].works}
                        value={availability[day].to}
                        onChange={(e) =>
                          handleTimeChange(day, "to", e.target.value)
                        }
                      >
                        <option value="">-- Select --</option>
                        {timeOptions.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              ))}

              <div id="btn">
                <button onClick={() => setSelectedWeek(null)}>
                  <BackButton />
                </button>
                <button onClick={handleSave}>
                  <SaveButton />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default Availability;
