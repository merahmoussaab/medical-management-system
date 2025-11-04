import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import "../Doctor/managepatients.css";
import "../main.css";
function Appointment() {
  return (
    <Layout role="superdoctor">
      <Navbar title="Super Doctor Dashboard" username="Dr. Mohamed" />

      <div className="dashboard">

        <div className="dashtop">
          <h2 id="title">Appointments</h2>
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Search ..."
            className="search-input"
          />
        </div>

        <table className="patienttable">
          <thead>
            <tr>
              <th>Appointment Type</th>
              <th>Date</th>
              <th>Time</th>
              <th>Patient</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr id="row">
              <td>Current Appointment</td>
              <td>2025-11-01</td>
              <td>10:00 AM</td>
              <td>John Doe</td>
              <td><span id="pid">Active</span></td>
              <td id="actions">
               <HashLink to="/SuperDoctor/Modifyappointment">
                <button id="modify">✏️</button>
              </HashLink>
              </td>
            </tr>

            <tr>
              <td>Past Appointment</td>
              <td>2025-10-28</td>
              <td>3:00 PM</td>
              <td>Jane Smith</td>
              <td><span id="pid">Completed</span></td>
              <td id="actions">
                   <HashLink to="/SuperDoctor/Viewappointment/A001">
                  <button id="more">➡️</button>
                </HashLink>
              </td>
            </tr>

            <tr>
              <td>Past Appointment</td>
              <td>2025-10-20</td>
              <td>1:30 PM</td>
              <td>Robert Johnson</td>
              <td><span id="pid">Completed</span></td>
              <td id="actions">
                <HashLink to="/SuperDoctor/Viewappointment/A002">
                  <button id="more">➡️</button>
                </HashLink>
              </td>
            </tr>

            <tr>
              <td>Past Appointment</td>
              <td>2025-10-12</td>
              <td>11:00 AM</td>
              <td>Alice Brown</td>
              <td><span id="pid">Completed</span></td>
              <td id="actions">
                  <HashLink to="/SuperDoctor/Viewappointment/A003">
                  <button id="more">➡️</button>
                </HashLink>
              </td>
            </tr>
          </tbody>
        </table>

        <div className="dashtop" style={{ marginTop: "25px" }}>
          <HashLink to="/SuperDoctor/Managepatients">
            <BackButton />
          </HashLink>
            <HashLink to="/SuperDoctor/Addapponitment">
          <button id="add">Add Appointment ➕</button>
            </HashLink>
        </div>

      </div>
    </Layout>
  );
}

export default Appointment;
