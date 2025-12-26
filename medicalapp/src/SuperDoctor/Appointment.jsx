import React, { useEffect, useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../Doctor/managepatients.css";

function SDoctorAppointment() {
  const { id } = useParams();
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const url = id
          ? `http://localhost/Backend/SuperDoctor/GetAppointment.php?patient_id=${id}`
          : "http://localhost/Backend/SuperDoctor/GetAppointment.php";

        const res = await axios.get(url, { withCredentials: true });

        if (res.data && res.data.success) {
          setAppointments(res.data.data);
        }
      } catch (err) {
        console.error("Error fetching appointments:", err);
      }
    };
    fetchAppointments();
  }, [id]);

  const getPageTitle = () => {
    if (id && appointments.length > 0) {
      return `Appointments for: ${appointments[0].first_name} ${appointments[0].last_name}`;
    }
    return "All Appointments";
  };

  const filteredAppointments = appointments.filter((app) => {
    const search = searchTerm.toLowerCase().trim();
    if (!search) return true;

    const fullName = `${app.first_name} ${app.last_name}`.toLowerCase();
    const date = (app.appointment_date || "").toLowerCase();
    const appId = (app.appointment_id || "").toString();
    const status = (app.appointment_status || "").toLowerCase();

    return (
      fullName.includes(search) ||
      date.includes(search) ||
      appId.includes(search) ||
      status.includes(search)
    );
  });

  return (
    <Layout role="superdoctor">
      <Navbar title="SuperDoctor Dashboard" username="Dr. Mohamed" />

      <div className="dashboard">
        <div className="dashtop">
          <h2 id="title">{getPageTitle()}</h2>
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Search by ID, Date (YYYY-MM-DD), Name or Status..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ddd" }}
          />
        </div>

        <table className="patienttable">
          <thead>
            <tr>
              <th>App ID</th>
              <th>Date</th>
              <th>Time</th>
              <th>Patient</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredAppointments.length > 0 ? (
              filteredAppointments.map((app) => (
                <tr key={app.appointment_id}>
                  <td>#{app.appointment_id}</td>
                  <td>{app.appointment_date}</td>
                  <td>{app.appointment_time}</td>
                  <td>{app.first_name} {app.last_name}</td>
                  <td>{app.appointment_reason}</td>
                  <td>
                    <span className={`status-badge ${app.appointment_status.toLowerCase()}`}>
                      {app.appointment_status}
                    </span>
                  </td>
                  <td id="actions">
                 
                    {app.appointment_status === "Completed" ? (
                      <HashLink to={`/SuperDoctor/ViewAppointment/${app.appointment_id}`}>
                        <button id="view" title="View History" style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.2rem" }}>➡️</button>
                      </HashLink>
                    ) : (
                      <HashLink to={`/SuperDoctor/Modifyappointment/${app.appointment_id}`}>
                        <button id="modify" title="Edit Appointment">✏️</button>
                      </HashLink>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "30px", color: "#666" }}>
                  No appointments found matching "{searchTerm}"
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="dashtop" style={{ marginTop: "25px" }}>
          <HashLink to="/SuperDoctor/Managepatients">
            <BackButton />
          </HashLink>

          {id && (
            <HashLink to={`/SuperDoctor/Addappointment/${id}`}>
              <button id="add">Add Appointment ➕</button>
            </HashLink>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default SDoctorAppointment;