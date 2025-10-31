import React from "react";
import { useNavigate } from "react-router-dom";
import "../main.css";

const Sidebar = ({ role }) => {
  const navigate = useNavigate();

  const items = {
    superadmin: [
      { name: "Dashboard", link: "/super-admin" },
      { name: "Doctors", link: "/super-admin/manage-doctors" },
      { name: "Assistants", link: "/super-admin/manage-assistants" },
      { name: "Settings", link: "/superadmin/settings" },
      { name: "Logout", link: "/logout" },
    ],
    doctor: [
      { name: "Dashboard", link: "/Doctor/Dashboard" },
      { name: "Manage Patients", link: "/Doctor/Managepatients" },
      { name: "Appointments Calendar", link: "/doctor/appointments" },
      { name: "Availability", link: "/doctor/availability" },
      { name: "Profile", link: "/doctor/profile" },
      { name: "Logout", link: "/" },
   
    ],
    
    superdoctor: [
      { name: "Dashboard", link: "/SuperDoctor/Dashboard" },
      { name: "Manage Doctors", link: "" },
      { name: "Manage Assistants", link: "" },  
      { name: "Manage Patients", link: "" },
      { name: "Appointments Calendar", link: "" },
      { name: "Availability", link: "" },
      { name: "Profile", link: "" },
      { name: "Logout", link: "/" },
   
    ],
    assistant: [
      { name: "Dashboard", link: "/assistant/dashboard" },
      { name: "Patients List", link: "/assistant/patients" },
      { name: "Add Appointment", link: "/assistant/appointments/add" },
      { name: "Appointment Calendar", link: "/assistant/appointments" },
      { name: "Logout", link: "/logout" },
    ]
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
              className="sidebar-item"
              onClick={() => navigate(item.link)}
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
