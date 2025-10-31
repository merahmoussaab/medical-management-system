import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./assistant.css";
import { FaTrash, FaEdit, FaEye, FaPlus, FaCalendarPlus } from "react-icons/fa";

function PatientsList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  // Generate logical patient ID: PT-YYYY-NNNN format
  // PT = Patient prefix
  // YYYY = Year of registration
  // NNNN = Sequential number within that year (starting from 0001)
  const generatePatientId = (year, sequence) => {
    return `PT-${year}-${String(sequence).padStart(4, '0')}`;
  };

  const patients = [
    { 
      id: 1, 
      patientId: generatePatientId(2024, 1), // PT-2024-0001 (1st patient registered in 2024)
      name: "John", 
      lastName: "Doe", 
      email: "john.doe@email.com", 
      phone: "123-456-7890", 
      address: "123 Main St", 
      birthdate: "1990-01-15",
      registrationYear: 2024
    },
    { 
      id: 2, 
      patientId: generatePatientId(2024, 2), // PT-2024-0002 (2nd patient registered in 2024)
      name: "Jane", 
      lastName: "Smith", 
      email: "jane.smith@email.com", 
      phone: "987-654-3210", 
      address: "456 Oak Ave", 
      birthdate: "1985-05-20",
      registrationYear: 2024
    },
    { 
      id: 3, 
      patientId: generatePatientId(2024, 3), // PT-2024-0003 (3rd patient registered in 2024)
      name: "Robert", 
      lastName: "Johnson", 
      email: "robert.j@email.com", 
      phone: "555-123-4567", 
      address: "789 Pine Rd", 
      birthdate: "1992-08-10",
      registrationYear: 2024
    },
  ];

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.patientId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (patientId, patientName) => {
    if (window.confirm(`Are you sure you want to delete ${patientName}?`)) {
      alert(`Patient ${patientName} deleted!`);
    }
  };

  const handleView = (patientId) => {
    navigate(`/assistant/patients/${patientId}/medical-record`);
  };

  const handleEdit = (patientId) => {
    navigate(`/assistant/patients/${patientId}/edit`);
  };

  const handleAddAppointment = (patientId, patientName) => {
    navigate(`/assistant/appointments/add?patientId=${patientId}&patientName=${encodeURIComponent(patientName)}`);
  };

  return (
    <Layout role="assistant">
      <Navbar title="Patients List" username="Assistant" />

      <div className="dashboard-container">
        <div className="page-header">
          <h2 className="page-title">Patients List</h2>
          <button
            className="btn btn-add"
            onClick={() => navigate("/assistant/patients/add")}
          >
            <FaPlus style={{ marginRight: "8px" }} />
            Add New Patient
          </button>
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search patients by ID, name, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <table className="patients-table">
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
            {filteredPatients.map((patient, index) => (
              <tr key={patient.id}>
                <td>
                  <span className="patient-id">{patient.patientId}</span>
                  <span 
                    className="patient-id-hint" 
                    title={`Format: PT-YYYY-NNNN
PT = Patient prefix
YYYY = Registration Year (${patient.registrationYear})
NNNN = Sequential Number (${patient.patientId.split('-')[2]})`}
                  >
                    ℹ️
                  </span>
                </td>
                <td>{patient.name}</td>
                <td>{patient.lastName}</td>
                <td>{patient.email}</td>
                <td>{patient.phone}</td>
                <td className="actions">
                  <button
                    className="action-btn appointment-btn"
                    onClick={() => handleAddAppointment(patient.id, `${patient.name} ${patient.lastName}`)}
                    title="Add Appointment"
                  >
                    <FaCalendarPlus />
                  </button>
                  <button
                    className="action-btn view-btn"
                    onClick={() => handleView(patient.id)}
                    title="View Medical Record"
                  >
                    <FaEye />
                  </button>
                  <button
                    className="action-btn edit-btn"
                    onClick={() => handleEdit(patient.id)}
                    title="Edit"
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="action-btn delete-btn"
                    onClick={() => handleDelete(patient.id, `${patient.name} ${patient.lastName}`)}
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default PatientsList;

