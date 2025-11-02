import React, { useState } from "react";
import "../Assistant/assistant.css";

function Appointmentcalendar() {
  const doctor = { id: 1, name: "Dr. Emily Carter", specialty: "Cardiology" };

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 23; hour++) {
      const ampm = hour < 12 ? "AM" : "PM";
      const displayHour = hour % 12 === 0 ? 12 : hour % 12;
      slots.push(`${displayHour}:00 ${ampm}`);
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const [appointments] = useState([
    { day: "Mon", time: "10:00 AM", patient: "John Doe" },
    { day: "Wed", time: "02:00 PM", patient: "Jane Smith" },
    { day: "Fri", time: "09:00 PM", patient: "Robert Johnson" },
  ]);

  const getAppointment = (day, time) =>
    appointments.find((a) => a.day === day && a.time === time);

  const handleView = (appt) => {
    alert(`Appointment with ${appt.patient} at ${appt.time}`);
  };

  return (
    <div className="dashboard-container" style={{ display: "flex", justifyContent: "center" }}>
      <div style={{ maxWidth: "900px", width: "100%" }}>
        <div className="dashtop">
          <h2 id="title">My Appointment Calendar</h2>
        </div>

        <p className="calendar-subtitle">
          {doctor.name} — <span>{doctor.specialty}</span>
        </p>

        <div className="calendar-header">
          <button className="nav-btn">&lt;</button>
          <h3>November 2025</h3>
          <button className="nav-btn">&gt;</button>
          <button className="today-btn">Today</button>
        </div>

        <table className="patients-table" style={{ width: "80%", margin: "0 auto" }}>
          <thead>
            <tr>
              <th>Time</th>
              {days.map((day) => (
                <th key={day}>{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map((time) => (
              <tr key={time}>
                <td>{time}</td>
                {days.map((day) => {
                  const appointment = getAppointment(day, time);
                  return (
                    <td
                      key={`${day}-${time}`}
                      onClick={() => appointment && handleView(appointment)}
                    >
                      {appointment ? (
                        <div>
                          <strong>{appointment.patient}</strong>
                          <br />
                          <span>{appointment.time}</span>
                          <br />
                          <button
                            className="view-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleView(appointment);
                            }}
                          >
                            View
                          </button>
                        </div>
                      ) : (
                        <span>Free</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Appointmentcalendar;
