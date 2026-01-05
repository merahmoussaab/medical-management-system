import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../main.css";
import axios from "axios";

const Sidebar = ({ role }) => {
  const navigate = useNavigate();
  const location = useLocation();


  const items = {
    superadmin: [
      { name: "Dashboard", link: "/super-admin" },
      { name: "Doctors", link: "/super-admin/manage-doctors" },
      { name: "Assistants", link: "/super-admin/manage-assistants" },
      { name: "Profile", link: "/super-admin/profile" },
      { name: "Cabinets Management", link: "/super-admin/cabinets" },
      { name: "Logout", link: "/" },
    ],
    doctor: [
      { name: "Dashboard", link: "/Doctor/Dashboard" },
      { name: "Manage Patients", link: "/Doctor/Managepatients" },
      { name: "Appointments Calendar", link: "/Doctor/Appointmentcalendar" },
      { name: "Availability", link: "/Doctor/availability" },
      { name: "Profile", link: "/Doctor/profile" },
      { name: "Logout", link: "/" },
    ],
    superdoctor: [
      { name: "Dashboard", link: "/SuperDoctor/Dashboard" },
      { name: "Manage Doctors", link: "/SuperDoctor/ManageDoctors" },
      { name: "Manage Assistants", link: "/SuperDoctor/ManageAssistants" },
      { name: "Manage Patients", link: "/SuperDoctor/Managepatients" },
      { name: "Appointments Calendar", link: "/SuperDoctor/Appointmentcalendar" },
      { name: "Availability", link: "/SuperDoctor/availability" },
      { name: "Profile", link: "/SuperDoctor/profile" },
      { name: "Logout", link: "/" },
    ],
    assistant: [
      { name: "Dashboard", link: "/assistant/dashboard" },
      { name: "Patients List", link: "/assistant/patients" },
      { name: "Add Appointment", link: "/assistant/appointments/add" },
      { name: "Appointment Calendar", link: "/assistant/appointments" },
      { name: "Logout", link: "/" },
    ],


    patient: [
      { name: "Dashboard", link: "/Patient/Dashboard" },
      { name: "My Appointments", link: "/Patient/Appointement" },
      { name: "Medical Records", link: "/Patient/Medicalrecord" },
      { name: "Consultations", link: "/Patient/Consultation/:id" },
      { name: "Contact Assistant", link: "/Patient/ContactAssistant" },
      { name: "Feedback", link: "/Patient/Feedback" },
      { name: "Logout", link: "/" },
      { name: "Profile", link: "/Patient/profile" },  
    ]
  };

  const handleNavigation = async (item) => {
    if (item.name === "Logout") {
      const confirmLogout = window.confirm("Are you sure you want to log out?");
      if (!confirmLogout) return;

      try {
        // Call the backend to destroy the session
        const res = await axios.post(
          "http://localhost/Backend/Home/API/logout.php",
          {},
          { withCredentials: true }
        );

        if (res.data.success) {
          // Clear any local storage if you use it
          localStorage.removeItem("user_role");
          // Redirect to login or home
          navigate("/login");
          return;
        }
      } catch (err) {
        console.error("Logout failed:", err);
        // Fallback: navigate anyway if the server is down
        navigate(item.link);
        return;
      }
    }

    // Normal navigation for other items
    navigate(item.link);
  };

  return (
    <aside className="sidebar">
      <h2 className="sidebar-role">
        {role.charAt(0).toUpperCase() + role.slice(1)}
      </h2>

      <nav>
        <ul className="sidebar-list">
          {items[role]?.map((item, index) => (
            <li
              key={index}
              className={`sidebar-item ${location.pathname === item.link ? "active" : ""
                }`}
              onClick={() => handleNavigation(item)}
            >
              {item.name}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
