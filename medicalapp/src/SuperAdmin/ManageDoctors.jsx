import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./superadmin.css";
import { FaTrash, FaEdit, FaStar, FaPlus } from "react-icons/fa";

function ManageDoctors() {
  const navigate = useNavigate();

  const doctorsData = [
    { id: 1, name: "Dr. Emily Carter", specialty: "Cardiology", contact: "123-456-789", isSuper: true },
    { id: 2, name: "Dr. Ahmed Nour", specialty: "Neurology", contact: "987-654-321", isSuper: false },
    { id: 3, name: "Dr. Sofia Lee", specialty: "Pediatrics", contact: "555-123-789", isSuper: false },
    { id: 4, name: "Dr. John Smith", specialty: "Orthopedics", contact: "111-222-333", isSuper: false },
  ];

  const [search, setSearch] = useState("");
  const [doctors, setDoctors] = useState(doctorsData);

  const handleDelete = (name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      alert(`Doctor ${name} deleted!`);
    }
  };

  const handleSearch = (value) => {
    setSearch(value);

    const filtered = doctorsData.filter((doc) =>
      doc.id.toString().includes(value) ||
      doc.name.toLowerCase().includes(value.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(value.toLowerCase()) ||
      doc.contact.toLowerCase().includes(value.toLowerCase())
    );

    setDoctors(filtered);
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Doctors Management" username="Super Admin" />

      <div className="dashboard-container">
        <div className="dashboard-DA">
          <h2 className="page-title">Doctors Management</h2>

          <div className="top-actions">
            <button
              className="btn btn-add"
              onClick={() => navigate("/super-admin/add-doctor")}
            >
              <FaPlus className="btn-icon" />
              Add New Doctor
            </button>
          </div>
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Search by ID, name, specialty, or contact..."
            className="search-input"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>

        <table className="assistants-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Specialty</th>
              <th>Contact</th>
              <th>Super Doctor</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {doctors.map((doctor) => (
              <tr key={doctor.id}>
                <td>{doctor.id}</td>
                <td>{doctor.name}</td>
                <td>{doctor.specialty}</td>
                <td>{doctor.contact}</td>
                <td>
                  {doctor.isSuper && (
                    <FaStar className="super-star" title="Super Doctor" />
                  )}
                </td>
                <td className="actions">
                  <button
                    className="edit-btn"
                    onClick={() => navigate("/super-admin/edit-doctor")}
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

            {doctors.length === 0 && (
              <tr>
                <td colSpan="6" className="no-results">No doctors found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ManageDoctors;
