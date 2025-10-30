import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./Dashboard.css";

function Availability() {
  const [weekId, setWeekId] = useState("");
  const [selectedWeek, setSelectedWeek] = useState(null);

  const initialAvailability = {
    monday_morning: 0, monday_evening: 0,
    tuesday_morning: 0, tuesday_evening: 0,
    wednesday_morning: 0, wednesday_evening: 0,
    thursday_morning: 0, thursday_evening: 0,
    friday_morning: 0, friday_evening: 0,
    saturday_morning: 0, saturday_evening: 0,
    sunday_morning: 0, sunday_evening: 0,
  };

  const [availability, setAvailability] = useState(initialAvailability);
  const days = ["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];

  const handleWeekSubmit = (e) => {
    e.preventDefault();
    if (!weekId) return alert("Please select a week.");
    setSelectedWeek(weekId);
  };

  const handleChange = (day, period, value) => {
    setAvailability({
      ...availability,
      [`${day}_${period}`]: value
    });
  };

  const handleSave = () => {
    alert("Availability saved (front-end only).");
    console.log("Availability:", availability);
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Availability" username="Dr. Rayan" />

      <div className="doctor-dashboard-container">
        <h2 className="doctor-dashboard-header">Manage Your Availability</h2>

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
              <div className="availability-buttons">
                <button type="submit" className="primary-button">Go to Week</button>
                <a href="../" className="secondary-button">Back to Dashboard</a>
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
                        <input
                          type="number"
                          min="0"
                          value={availability[`${day}_morning`]}
                          onChange={(e) => handleChange(day, "morning", e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          value={availability[`${day}_evening`]}
                          onChange={(e) => handleChange(day, "evening", e.target.value)}
                        />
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

export default Availability;
