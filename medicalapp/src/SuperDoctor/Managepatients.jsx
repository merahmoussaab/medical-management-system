import React from 'react';
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from 'react-router-hash-link';
import { FaTrash, FaEdit , FaPlus } from "react-icons/fa";
import { FaCalendarAlt, FaStethoscope, FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../Doctor/managepatients.css";

function ManagePatient() {
  
  const navigate = useNavigate();
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete this patient?`)) {
      alert(`Patient deleted!`);
    }
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Patients Management" username="Dr. Mohamed" />

      <div className="dashboard">
        <div className="dashtop">
          <h2 id="title">Patients List</h2>
          <div className="add-section-right">
            <HashLink to="/SuperDoctor/Addpatient">
              <button id="add"><FaPlus /> Add New Patient</button>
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
              <td>Hichem</td>
              <td>Semmar</td>
              <td>Hichem.semmar@email.com</td>
              <td>123-456-7890</td>
              <td id="actions">

                <button id="app" className="btn-icon" onClick={() => navigate("/SuperDoctor/Appointment")}>
                  <FaCalendarAlt title='Appointment calendar' /> 
                </button>

                <button id="consult" className="btn-icon" onClick={() => navigate("/SuperDoctor/Consultations")}>
                  <FaStethoscope title='Consultation' />
                </button>

                <button id="more" className="btn-icon" onClick={() => navigate("/SuperDoctor/Medicalrecord")}>
                  <FaEye title='Medical record' />
                </button>

                <button className="edit-btn" onClick={() => navigate("/SuperDoctor/Modifypatient")} >
                  <FaEdit title='Modify patient' />
                </button>
          
                <button className="delete-btn" onClick={() => handleDelete()}>
                  <FaTrash title='Delete patient' />
                </button>
              </td>
            </tr>

            <tr>
              <td><span className="pid">2</span></td>
              <td>Aymen</td>
              <td>Dahman</td>
              <td>aymen.dahman@email.com</td>
              <td>987-654-3210</td>
              <td id="actions">

                <button id="app" className="btn-icon" onClick={() => navigate("/SuperDoctor/Appointment")}>
                  <FaCalendarAlt title='Appointment calendar' /> 
                </button>

                <button id="consult" className="btn-icon" onClick={() => navigate("/SuperDoctor/Consultations")}>
                  <FaStethoscope title='Consultation' />
                </button>

                <button id="more" className="btn-icon" onClick={() => navigate("/SuperDoctor/Medicalrecord")}>
                  <FaEye title='Medical record' />
                </button>

                <button className="edit-btn" onClick={() => navigate("/SuperDoctor/Modifypatient")} >
                  <FaEdit title='Modify patient' />
                </button>
          
                <button className="delete-btn" onClick={() => handleDelete()}>
                  <FaTrash title='Delete patient' />
                </button>
              </td>
            </tr>

            <tr>
              <td><span className="pid">3</span></td>
              <td>Samir</td>
              <td>Sanfara</td>
              <td>samir.San@email.com</td>
              <td>555-123-4567</td>
              <td id="actions">

                <button id="app" className="btn-icon" onClick={() => navigate("/SuperDoctor/Appointment")}>
                  <FaCalendarAlt title='Appointment calendar' /> 
                </button>

                <button id="consult" className="btn-icon" onClick={() => navigate("/SuperDoctor/Consultations")}>
                  <FaStethoscope title='Consultation' />
                </button>

                <button id="more" className="btn-icon" onClick={() => navigate("/SuperDoctor/Medicalrecord")}>
                  <FaEye title='Medical record' />
                </button>

                <button className="edit-btn" onClick={() => navigate("/SuperDoctor/Modifypatient")} >
                  <FaEdit title='Modify patient' />
                </button>
          
                <button className="delete-btn" onClick={() => handleDelete()}>
                  <FaTrash title='Delete patient' />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ManagePatient;
