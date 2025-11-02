import React from 'react';
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from 'react-router-hash-link';
import "../Doctor/managepatients.css";

function ManagePatient() {
  return (
    <Layout role="superdoctor">
      <Navbar title="Super Doctor Dashboard" username="Dr. Mohamed" />

      <div className="dashboard">
        <div className="dashtop">
          <h2 id="title">Patients List</h2>
          <div className="add-section-right">
            <HashLink to="/SuperDoctor/Addpatient">
              <button id="add">➕ Add New Patient</button>
            </HashLink>
          </div>
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Search patients by ID, name, or email..."
            className="search-input"
          />
        </div>

        <table className="patienttable">
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr id="row">
              <td><span id="pid">1</span></td>
              <td>John</td>
              <td>Doe</td>
              <td>john.doe@email.com</td>
              <td>123-456-7890</td>
              <td id="actions">
                <HashLink to="/SuperDoctor/Appointment">
                  <button id="app">📅</button>
                </HashLink>
                <HashLink to="/SuperDoctor/Consultations">
                  <button id="consult">🩺</button>
                </HashLink>
                <HashLink to ="/SuperDoctor/Medicalrecord">
                <button id="more">👁️</button>
                </HashLink>
                <HashLink to="/SuperDoctor/Modifypatient">
                  <button id="modify">✏️</button>
                </HashLink>
                <button id="delete">🗑️</button>
              </td>
            </tr>

            <tr>
              <td><span className="pid">2</span></td>
              <td>Jane</td>
              <td>Smith</td>
              <td>jane.smith@email.com</td>
              <td>987-654-3210</td>
              <td id="actions">
                <button id="app">📅</button>
                <button id="consult">🩺</button>
                <button id="more">👁️</button>
                <button id="modify">✏️</button>
                <button id="delete">🗑️</button>
              </td>
            </tr>

            <tr>
              <td><span className="pid">3</span></td>
              <td>Robert</td>
              <td>Johnson</td>
              <td>robert.j@email.com</td>
              <td>555-123-4567</td>
              <td id="actions">
                <button id="app">📅</button>
                <button id="consult">🩺</button>
                <button id="more">👁️</button>
                <button id="modify">✏️</button>
                <button id="delete">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ManagePatient;
