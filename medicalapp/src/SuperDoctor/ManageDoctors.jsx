import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../SuperAdmin/superadmin.css";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";


function ManageDoctors() {
  
  const navigate = useNavigate();
  
  const doctors = [
    { id: 1, name: "Dr. Rahim Arab", specialty: "Cardiology", contact: "123-456-789"},
    { id: 2, name: "Dr. Walid Rezzoug", specialty: "Neurology", contact: "987-654-321"},
    { id: 3, name: "Dr. Rayan Miloudi", specialty: "Pediatrics", contact: "555-123-789"},
    { id: 4, name: "Dr. Hammouche Moh", specialty: "Orthopedics", contact: "111-222-333"},
  ];

  const handleDelete = (name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      alert(`Doctor ${name} deleted!`);
    }
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Doctors Management" username="Dr. Mohamed" />


      <div className="dashboard-container">
        <div className="dashboard-DA">
            <h2 className="page-title">Doctors Management</h2>

            <div className="top-actions">
              <button
              className="btn btn-add"
              onClick={() => navigate("/SuperDoctor/AddDoctor")}
              >
              <FaPlus className="btn-icon" />
              Add New Doctor
              </button>
            </div>
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Search patients by ID, name, or email..."
            className="search-input"
          />
        </div>
        
        <table className="assistants-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Specialty</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doctor, index) => (
              <tr key={doctor.id}>
                <td>{index + 1}</td>
                <td>{doctor.name}</td>
                <td>{doctor.specialty}</td>
                <td>{doctor.contact}</td>
                <td className="actions">
                  <button
                    className="edit-btn"
                    onClick={() => navigate("/SuperDoctor/EditDoctor")}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(doctor.name)}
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

export default ManageDoctors;
