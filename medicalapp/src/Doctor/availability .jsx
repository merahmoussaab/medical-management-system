import React, { useState } from "react";
import { Link } from "react-router-dom"; // ✅ Hash link compatible
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./availability.css";

function availability() { // ⚠️ Keep function name lowercase to match file
  const [weekId, setWeekId] = useState("");
  const [selectedWeek, setSelectedWeek] = useState(null);

  const initialAvailability = {
    monday_morning: false, monday_evening: false,
    tuesday_morning: false, tuesday_evening: false,
    wednesday_morning: false, wednesday_evening: false,
    thursday_morning: false, thursday_evening: false,
    friday_morning: false, friday_evening: false,
    saturday_morning: false, saturday_evening: false,
    sunday_morning: false, sunday_evening: false,
  };

  const [availability, setAvailability] = useState(initialAvailability);
  const days = ["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];

  const handleWeekSubmit = (e) => {
    e.preventDefault();
    if (!weekId) return alert("Please select a week.");
    setSelectedWeek(weekId);
  };

  const handleToggle = (day, period) => {
    setAvailability((prev) => ({
      ...prev,
      [`${day}_${period}`]: !prev[`${day}_${period}`],
    }));
  };

  const handleSave = () => {
    alert("Availability saved (front-end only).");
    console.log("Availability:", availability);
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Availability" username="Dr. Rayan" />

      <div className="availability-page">
        <h2>Manage Your Availability</h2>

        {!selectedWeek ? (
          <div className="availability-week-card">
            <form onSubmit={handleWeekSubmit} className="availability-week-form">
              <label htmlFor="week">Select your Week (default is this week)</label>
              <input
                type="week"
                id="week"
                name="week"
                value={weekId}
                onChange={(e) => setWeekId(e.target.value)}
                required
              />
              <div className="btn-row">
                <button type="submit" className="btn login">Go to Week</button>
                <Link to="/Doctor/dashboard" className="btn back">
                  Back to Dashboard
                </Link>
              </div>
            </form>
          </div>
        ) : (
          <div className="availability-edit-card">
            <h3>Week starting: {selectedWeek}</h3>
            <form onSubmit={(e) => e.preventDefault()}>
              <table className="availability-table">
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Morning</th>
                    <th>Evening</th>
                  </tr>
                </thead>
                <tbody>
                  {days.map((day) => (
                    <tr key={day}>
                      <td className="capitalize">{day}</td>
                      <td>
                        <label className="switch">
                          <input
                            type="checkbox"
                            checked={availability[`${day}_morning`]}
                            onChange={() => handleToggle(day, "morning")}
                          />
                          <span className="slider round"></span>
                        </label>
                      </td>
                      <td>
                        <label className="switch">
                          <input
                            type="checkbox"
                            checked={availability[`${day}_evening`]}
                            onChange={() => handleToggle(day, "evening")}
                          />
                          <span className="slider round"></span>
                        </label>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="availability-buttons">
                <button type="button" className="primary-button" onClick={handleSave}>
                  Save Availability
                </button>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setSelectedWeek(null)}
                >
                  Back to Weeks
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default availability;
