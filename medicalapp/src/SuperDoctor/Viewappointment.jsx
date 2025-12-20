import React from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import "../Doctor/modifypatient.css";

function ViewAppointmentSD() {
  const { id } = useParams();

 
  const appointments = {
    A001: {
      date: "2025-10-28",
      time: "03:00 AM",
      status: "Completed",
      patient: {
        name: "Jane smith",
        birthday: "1992-07-18",
        email: "janesmith@email.com",
        phone: "+213 670 123 456",
      },
    },
    A002: {
      date: "2025-10-20",
      time: "1:30 PM",
      status: "Completed",
      patient: {
        name: "Robert Johnson",
        birthday: "1997-03-04",
        email: "robertjohn@email.com",
        phone: "+213 661 555 789",
      },
    },
    A003: {
      date: "2025-10-12",
      time: "11:15 AM",
      status: "Completed",
      patient: {
        name: "Alice Brown",
        birthday: "1989-09-22",
        email: "AliceBrown@email.com",
        phone: "+213 674 888 222",
      },
    },
  };

  const appointment = id ? appointments[id] : null;

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />

      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Appointment Details</h2>

          {!id ? (
            <div style={{ padding: 20 }}>
              <p>No ID provided in URL.</p>
              <HashLink to="/Doctor/Appointments">
                <BackButton />
              </HashLink>
            </div>
          ) : appointment ? (
            <form id="modifyform">
              <h3 style={{ color: "#1d3557", marginBottom: "15px" }}>Appointment Info</h3>

              <div id="grp">
                <label>Date:</label>
                <input type="text" value={appointment.date || ""} readOnly />
              </div>

              <div id="grp">
                <label>Time:</label>
                <input type="text" value={appointment.time || ""} readOnly />
              </div>

              <div id="grp">
                <label>Status:</label>
                <input type="text" value={appointment.status || ""} readOnly />
              </div>

              <hr style={{ margin: "25px 0", borderColor: "#cbd5e1" }} />

              <h3 style={{ color: "#1d3557", marginBottom: "15px" }}>Patient Info</h3>

              <div id="grp">
                <label>Full Name:</label>
                <input type="text" value={appointment.patient?.name || ""} readOnly />
              </div>

              <div id="grp">
                <label>Birthday:</label>
                <input type="date" value={appointment.patient?.birthday || ""} readOnly />
              </div>

              <div id="grp">
                <label>Email:</label>
                <input type="email" value={appointment.patient?.email || ""} readOnly />
              </div>

              <div id="grp">
                <label>Phone:</label>
                <input type="text" value={appointment.patient?.phone || ""} readOnly />
              </div>

              <div id="btn">
                <HashLink to="/SuperDoctor/Appointment" style={{ width: "100%" }}>
                  <BackButton />
                </HashLink>
              </div>
            </form>
          ) : (
            <div style={{ padding: 20 }}>
              <p>No appointment found for ID: <strong>{id}</strong></p>
              <HashLink to="/SuperDoctor/Appointment">
                <BackButton />
              </HashLink>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default ViewAppointmentSD;
