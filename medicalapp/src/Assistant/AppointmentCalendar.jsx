import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { FaEye, FaEdit, FaPlus, FaChevronLeft, FaChevronRight } from "react-icons/fa";

function AppointmentCalendar() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState("month"); // "week" or "month"
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  
  // Get current date
  const today = new Date();
  const currentDate = today.toISOString().split('T')[0];

  // Mock appointments data
  const appointments = [
    {
      id: 1,
      patient: "John Doe",
      doctor: "Dr. Emily Carter",
      doctorId: 1,
      date: "2024-03-15",
      time: "10:00 AM",
      status: "scheduled",
    },
    {
      id: 2,
      patient: "Jane Smith",
      doctor: "Dr. Ahmed Nour",
      doctorId: 2,
      date: "2024-03-15",
      time: "02:30 PM",
      status: "scheduled",
    },
    {
      id: 3,
      patient: "Robert Johnson",
      doctor: "Dr. Sofia Lee",
      doctorId: 3,
      date: "2024-03-16",
      time: "09:00 AM",
      status: "scheduled",
    },
  ];

  const doctors = [
    { id: 1, name: "Dr. Emily Carter", specialty: "Cardiology" },
    { id: 2, name: "Dr. Ahmed Nour", specialty: "Neurology" },
    { id: 3, name: "Dr. Sofia Lee", specialty: "Pediatrics" },
  ];

  const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
  ];

  // Get all appointments for a specific date and time
  const getAppointmentsAtSlot = (date, time) => {
    return appointments.filter(
      apt => apt.date === date && apt.time === time
    );
  };

  // Get appointments for a specific date, time, and doctor
  const getAppointmentForDoctor = (date, time, doctorId) => {
    return appointments.find(
      apt => apt.date === date && apt.time === time && 
      apt.doctorId === doctorId
    );
  };

  // State for doctor selection modal
  const [showDoctorModal, setShowDoctorModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");

  // Handle clicking on a time slot to add appointment
  const handleAddAppointmentFromCalendar = (date, timeSlot) => {
    setSelectedDate(date);
    setSelectedTimeSlot(timeSlot);
    setShowDoctorModal(true);
  };

  // Handle doctor selection from modal
  const handleDoctorSelect = (doctorId) => {
    // Check if this doctor is already booked at this time
    const existingAppointment = getAppointmentForDoctor(selectedDate, selectedTimeSlot, doctorId);
    if (existingAppointment) {
      alert(`This doctor is already booked at ${selectedTimeSlot}. Please choose another doctor.`);
      return;
    }
    // Navigate to add appointment with date, time, and doctor pre-filled
    navigate(`/assistant/appointments/add?date=${selectedDate}&timeSlot=${encodeURIComponent(selectedTimeSlot)}&doctorId=${doctorId}`);
    setShowDoctorModal(false);
  };

  // Close modal
  const handleCloseModal = () => {
    setShowDoctorModal(false);
    setSelectedDate("");
    setSelectedTimeSlot("");
  };

  // Get available doctors for a time slot (doctors not already booked)
  const getAvailableDoctors = (date, timeSlot) => {
    const bookedDoctorIds = getAppointmentsAtSlot(date, timeSlot).map(apt => apt.doctorId);
    return doctors.filter(doctor => !bookedDoctorIds.includes(doctor.id));
  };

  // Generate dates for the current week
  const getWeekDates = () => {
    const dates = [];
    const weekStart = new Date(currentYear, currentMonth, today.getDate());
    weekStart.setDate(weekStart.getDate() - weekStart.getDay()); // Start from Sunday
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  // Generate all dates for the current month
  const getMonthDates = () => {
    const dates = [];
    // Get first day of the month
    const firstDay = new Date(currentYear, currentMonth, 1);
    // Get last day of the month
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    
    // Start from the first day of the week that contains the first day of the month
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - startDate.getDay()); // Start from Sunday
    
    // End at the last day of the week that contains the last day of the month
    const endDate = new Date(lastDay);
    endDate.setDate(endDate.getDate() + (6 - endDate.getDay())); // End on Saturday
    
    // Generate all dates in the range
    const date = new Date(startDate);
    while (date <= endDate) {
      dates.push(date.toISOString().split('T')[0]);
      date.setDate(date.getDate() + 1);
    }
    
    return dates;
  };

  const calendarDates = viewMode === "week" ? getWeekDates() : getMonthDates();

  // Get month name and year for display
  const getMonthYearDisplay = () => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'];
    return `${months[currentMonth]} ${currentYear}`;
  };

  // Navigate to previous month
  const handlePreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  // Navigate to next month
  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  // Navigate to today's month
  const handleToday = () => {
    setCurrentMonth(today.getMonth());
    setCurrentYear(today.getFullYear());
  };

  // Format date for display
  const formatDateDisplay = (dateString) => {
    const date = new Date(dateString);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
  };

  const handleView = (appointmentId) => {
    navigate(`/assistant/appointments/${appointmentId}/view`);
  };

  const handleEdit = (appointmentId) => {
    navigate(`/assistant/appointments/${appointmentId}/edit`);
  };

  const groupAppointmentsByDate = () => {
    const grouped = {};
    appointments.forEach((apt) => {
      if (!grouped[apt.date]) {
        grouped[apt.date] = [];
      }
      grouped[apt.date].push(apt);
    });
    return grouped;
  };

  const groupedAppointments = groupAppointmentsByDate();

  return (
    <Layout role="assistant">
      <Navbar title="Appointment Calendar" username="Assistant" />

      <div className="dashboard-container">
        <div className="calendar-header">
          <h2 className="page-title">Appointment Calendar</h2>
          <div className="view-mode-toggle">
            <button
              className={`view-btn ${viewMode === "week" ? "active" : ""}`}
              onClick={() => setViewMode("week")}
            >
              Week View
            </button>
            <button
              className={`view-btn ${viewMode === "month" ? "active" : ""}`}
              onClick={() => setViewMode("month")}
            >
              Month View
            </button>
          </div>
        </div>

        <div className="doctors-availability-section">
          <h3>Doctors' Availability and Scheduled Appointments</h3>
          
          <div className="doctors-list">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="doctor-availability-card">
                <h4>{doctor.name}</h4>
                <p className="specialty">{doctor.specialty}</p>
                <div className="availability-status">Available</div>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar Grid View */}
        <div className="calendar-grid-section">
          <div className="calendar-grid-header">
            <div className="calendar-navigation">
              <button className="nav-btn" onClick={handlePreviousMonth} title="Previous Month">
                <FaChevronLeft />
              </button>
              <h3 className="month-year-display">{getMonthYearDisplay()}</h3>
              <button className="nav-btn" onClick={handleNextMonth} title="Next Month">
                <FaChevronRight />
              </button>
              <button className="today-btn" onClick={handleToday} title="Go to Today">
                Today
              </button>
            </div>
            <p className="calendar-subtitle">Click on a time slot to add appointment</p>
          </div>
          
          <div className="calendar-grid-container">
            {calendarDates.map((date) => {
              const dateObj = new Date(date);
              const isCurrentMonth = dateObj.getMonth() === currentMonth;
              const isToday = date === currentDate;
              
              return (
              <div key={date} className={`calendar-day-column ${!isCurrentMonth ? 'other-month' : ''}`}>
                <div className={`calendar-day-header ${isToday ? 'today' : ''}`}>
                  <div className="day-name">{formatDateDisplay(date)}</div>
                  <div className="day-date">{date}</div>
                </div>
                
                <div className="time-slots-column">
                  {timeSlots.map((timeSlot) => {
                    const slotAppointments = getAppointmentsAtSlot(date, timeSlot);
                    const isPastDate = new Date(date) < new Date(currentDate.split('T')[0]);
                    const availableDoctors = getAvailableDoctors(date, timeSlot);
                    const canAddMore = !isPastDate && availableDoctors.length > 0;
                    
                    return (
                      <div
                        key={`${date}-${timeSlot}`}
                        className={`time-slot-cell ${slotAppointments.length > 0 ? 'has-appointments' : 'available'} ${isPastDate ? 'past' : ''}`}
                        onClick={() => canAddMore && handleAddAppointmentFromCalendar(date, timeSlot)}
                        title={canAddMore ? `Click to add appointment at ${timeSlot}` : isPastDate ? "Past date" : "All doctors booked"}
                      >
                        {slotAppointments.length > 0 ? (
                          <div className="booked-slot">
                            <div className="slot-time">{timeSlot}</div>
                            {slotAppointments.map((appointment) => (
                              <div key={appointment.id} className="appointment-item">
                                <div className="slot-patient">{appointment.patient}</div>
                                <div className="slot-doctor">{appointment.doctor}</div>
                                <div className="slot-actions">
                                  <button
                                    className="slot-action-btn"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleView(appointment.id);
                                    }}
                                    title="View"
                                  >
                                    <FaEye />
                                  </button>
                                  <button
                                    className="slot-action-btn"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleEdit(appointment.id);
                                    }}
                                    title="Edit"
                                  >
                                    <FaEdit />
                                  </button>
                                </div>
                              </div>
                            ))}
                            {canAddMore && (
                              <div className="slot-add-more">
                                <FaPlus /> Add Another
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="available-slot">
                            <div className="slot-time">{timeSlot}</div>
                            {!isPastDate && (
                              <div className="slot-add-icon">
                                <FaPlus /> Add Appointment
                              </div>
                            )}
                            {isPastDate && (
                              <div className="slot-past">Past</div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
              );
            })}
          </div>
        </div>

        <div className="appointments-section">
          <h3>Scheduled Appointments</h3>
          {Object.keys(groupedAppointments).length === 0 ? (
            <p className="no-data">No appointments scheduled.</p>
          ) : (
            <div className="appointments-list">
              {Object.entries(groupedAppointments).map(([date, apts]) => (
                <div key={date} className="date-group">
                  <h4 className="date-header">{date}</h4>
                  {apts.map((apt) => (
                    <div key={apt.id} className="appointment-card">
                      <div className="appointment-info">
                        <div className="appointment-time">{apt.time}</div>
                        <div className="appointment-details">
                          <strong>Patient:</strong> {apt.patient}
                        </div>
                        <div className="appointment-details">
                          <strong>Doctor:</strong> {apt.doctor}
                        </div>
                        <div className="appointment-status">
                          Status: <span className={`status-badge ${apt.status}`}>{apt.status}</span>
                        </div>
                      </div>
                      <div className="appointment-actions">
                        <button
                          className="action-btn view-btn"
                          onClick={() => handleView(apt.id)}
                          title="View Appointment"
                        >
                          <FaEye /> View
                        </button>
                        <button
                          className="action-btn edit-btn"
                          onClick={() => handleEdit(apt.id)}
                          title="Edit Appointment"
                        >
                          <FaEdit /> Edit
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Doctor Selection Modal */}
      {showDoctorModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Select Doctor</h3>
              <button className="modal-close" onClick={handleCloseModal}>×</button>
            </div>
            <div className="modal-body">
              <p className="modal-info">
                Select a doctor for appointment on <strong>{selectedDate}</strong> at <strong>{selectedTimeSlot}</strong>
              </p>
              {getAvailableDoctors(selectedDate, selectedTimeSlot).length === 0 ? (
                <p className="no-doctors-available">All doctors are booked at this time slot.</p>
              ) : (
                <div className="doctors-selection-list">
                  {getAvailableDoctors(selectedDate, selectedTimeSlot).map((doctor) => (
                    <div
                      key={doctor.id}
                      className="doctor-selection-card"
                      onClick={() => handleDoctorSelect(doctor.id)}
                    >
                      <div className="doctor-card-name">{doctor.name}</div>
                      <div className="doctor-card-specialty">{doctor.specialty}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="modal-cancel-btn" onClick={handleCloseModal}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default AppointmentCalendar;

