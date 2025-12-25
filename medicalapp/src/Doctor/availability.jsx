import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import "./availability.css";

function Availability() {
  const [weekId, setWeekId] = useState("");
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

  // STRICT DEFAULT: 9:00 AM to 4:00 PM
  const getCleanState = () => days.reduce((acc, day) => {
    acc[day] = { works: true, from: "9:00 AM", to: "4:00 PM" };
    return acc;
  }, {});

  const [availability, setAvailability] = useState(getCleanState());

  const handleWeekSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost/Backend/Doctor/Doctoravailability.php?week=${weekId}`, { withCredentials: true });
      if (res.data?.success && res.data.data.length > 0) {
        const newState = getCleanState();
        days.forEach(d => newState[d].works = false); // Start clean
        res.data.data.forEach(item => {
          if (newState[item.day]) {
            newState[item.day] = { works: true, from: item.from_time, to: item.to_time };
          }
        });
        setAvailability(newState);
      } else {
        setAvailability(getCleanState());
      }
      setSelectedWeek(weekId);
    } catch (err) {
      setSelectedWeek(weekId);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    const payload = {
      week: selectedWeek,
      availability: Object.keys(availability).map(day => ({
        day,
        works: availability[day].works,
        from: availability[day].from,
        to: availability[day].to
      }))
    };

    try {
      const res = await axios.post("http://localhost/Backend/Doctor/Doctoravailability.php", payload, { withCredentials: true });
      if (res.data?.success) {
        alert("Schedule successfully saved to your profile!");
      } else {
        alert("Server Error: " + (res.data?.error || "Database rejection"));
      }
    } catch (err) {
      alert("Network Error: Backend is unreachable. Check Apache/XAMPP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout role="doctor">
      <Navbar title="Work Schedule" username="Dr. Rayan" />
      <div className="modify-container">
        <div className={`main ${selectedWeek ? "days-mode" : "week-mode"}`}>
          {!selectedWeek ? (
            <form onSubmit={handleWeekSubmit} id="modifyform">
              <h2>Select Week</h2>
              <div id="grp">
                <input type="week" value={weekId} onChange={(e) => setWeekId(e.target.value)} required />
              </div>
              <div id="btn">
                <Link to="/Doctor/Dashboard"><BackButton /></Link>
                <button type="submit" className="save-btn">Go</button>
              </div>
            </form>
          ) : (
            <>
              <h2>Schedule for {selectedWeek}</h2>
              <div className="days-list">
                {days.map((day) => (
                  <div key={day} className="day-box">
                    <div className="day-header">
                      <h3>{day}</h3>
                      <input type="checkbox" checked={availability[day].works} onChange={() => setAvailability(prev => ({ ...prev, [day]: { ...prev[day], works: !prev[day].works } }))} />
                    </div>
                    <div className="time-select">
                      <select disabled={!availability[day].works} value={availability[day].from} onChange={(e) => setAvailability(prev => ({ ...prev, [day]: { ...prev[day], from: e.target.value } }))}>
                        {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <select disabled={!availability[day].works} value={availability[day].to} onChange={(e) => setAvailability(prev => ({ ...prev, [day]: { ...prev[day], to: e.target.value } }))}>
                        {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
              <div id="btn">
                <BackButton name="Change Week" onClick={() => setSelectedWeek(null)} />
                <SaveButton onClick={handleSave} disabled={loading} />
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default Availability;