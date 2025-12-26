import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import "../Doctor/availability.css";

function Availability() {
  const [weekId, setWeekId] = useState("");
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [loading, setLoading] = useState(false);
  const [configuredWeeks, setConfiguredWeeks] = useState([]);
  const [allowedDays, setAllowedDays] = useState([]); 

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

  const getCleanState = () => days.reduce((acc, day) => {
    acc[day] = { works: false, from: "9:00 AM", to: "4:00 PM" };
    return acc;
  }, {});

  const [availability, setAvailability] = useState(getCleanState());

  const fetchData = async () => {
    try {
      // 1. Fetch weeks
      const resWeeks = await axios.get("http://localhost/Backend/SuperDoctor/Doctoravailability.php?action=list", { withCredentials: true });
      if (resWeeks.data?.success) setConfiguredWeeks(resWeeks.data.weeks);

      // 2. Fetch cabinet work days
      const resDays = await axios.get("http://localhost/Backend/SuperDoctor/Doctoravailability.php?action=cabinet_days", { withCredentials: true });
      if (resDays.data?.success) setAllowedDays(resDays.data.allowed_days);
    } catch (err) { console.error("Initialization failed"); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleWeekSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost/Backend/SuperDoctor/Doctoravailability.php?week=${weekId}`, { withCredentials: true });
      const newState = getCleanState();
      if (res.data?.success && res.data.data.length > 0) {
        res.data.data.forEach(item => {
          if (newState[item.day]) {
            newState[item.day] = { works: true, from: item.from_time, to: item.to_time };
          }
        });
        setAvailability(newState);
      }
      setSelectedWeek(weekId);
    } catch (err) { setSelectedWeek(weekId); }
    finally { setLoading(false); }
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
      const res = await axios.post("http://localhost/Backend/SuperDoctor/Doctoravailability.php", payload, { withCredentials: true });
      if (res.data?.success) {
        alert("Schedule saved!");
        fetchData();
        setSelectedWeek(null);
      }
    } catch (err) { alert("Error saving schedule."); }
    finally { setLoading(false); }
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Work Schedule" />
      <div className="modify-container">
        <div className={`main ${selectedWeek ? "days-mode" : "week-mode"}`}>
          {!selectedWeek ? (
            <>
              <form onSubmit={handleWeekSubmit} id="modifyform">
                <h2>Select Week</h2>
                <div id="grp">
                  <input type="week" value={weekId} onChange={(e) => setWeekId(e.target.value)} required />
                </div>
                <div id="btn">
                  <Link to="/SuperDoctor/Dashboard"><BackButton /></Link>
                  <button type="submit" className="save-btn">Configure Week</button>
                </div>
              </form>

              {configuredWeeks.length > 0 && (
                <div className="configured-weeks-list">
                  <h3>Existing Schedules</h3>
                  {configuredWeeks.map(w => (
                    <div key={w} className="week-item">
                      <span>📅 {w}</span>
                      <div className="week-actions">
                        <button onClick={() => { setWeekId(w); handleWeekSubmit(); }}>Edit</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              <h2>Schedule for {selectedWeek}</h2>
              <div className="days-list">
                {days.map((day) => {
                  const isCabinetClosed = !allowedDays.includes(day);
                  return (
                    <div key={day} className={`day-box ${isCabinetClosed ? "locked" : ""}`}
                      style={isCabinetClosed ? { opacity: 0.6, background: '#f5f5f5' } : {}}>
                      <div className="day-header">
                        <h3>{day} {isCabinetClosed && <span style={{ fontSize: '0.7rem', color: 'red' }}>(Closed)</span>}</h3>
                        <input
                          type="checkbox"
                          disabled={isCabinetClosed}
                          checked={availability[day].works}
                          onChange={() => setAvailability(prev => ({ ...prev, [day]: { ...prev[day], works: !prev[day].works } }))}
                        />
                      </div>
                      <div className="time-select">
                        <select disabled={!availability[day].works || isCabinetClosed} value={availability[day].from} onChange={(e) => setAvailability(prev => ({ ...prev, [day]: { ...prev[day], from: e.target.value } }))}>
                          {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                        <select disabled={!availability[day].works || isCabinetClosed} value={availability[day].to} onChange={(e) => setAvailability(prev => ({ ...prev, [day]: { ...prev[day], to: e.target.value } }))}>
                          {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div id="btn">
                <BackButton name="Back" onClick={() => setSelectedWeek(null)} />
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