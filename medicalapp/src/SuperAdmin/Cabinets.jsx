import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./superadmin.css";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";

function Cabinets() {
  const navigate = useNavigate();

  const cabinets = [
    { id: 1, name: "Cardiology Cabinet", location: "Algiers" },
    { id: 2, name: "Pediatrics Cabinet", location: "Oran" },
    { id: 3, name: "Dermatology Cabinet", location: "Constantine" },
    { id: 4, name: "Neurology Cabinet", location: "Setif" },
  ];

  const handleDelete = (name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      alert(`Cabinet "${name}" deleted!`);
    }
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Cabinets Management" username="Super Admin" />

      <div className="dashboard-container">
        <div className="dashboard-DA">
          <h2 className="page-title">Cabinets Management</h2>

          <div className="top-actions">
            <button
              className="btn btn-add"
              onClick={() => navigate("/super-admin/add-cabinet")}
            >
              <FaPlus className="btn-icon" />
              Add New Cabinet
            </button>
          </div>
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Search cabinets by name or location..."
            className="search-input"
          />
        </div>

        <table className="assistants-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Cabinet Name</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {cabinets.map((cabinet, index) => (
              <tr key={cabinet.id}>
                <td>{index + 1}</td>
                <td>{cabinet.name}</td>
                <td>{cabinet.location}</td>
                <td className="actions">
                  <button
                    className="edit-btn"
                    onClick={() => navigate("/super-admin/edit-cabinet")}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(cabinet.name)}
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

export default Cabinets;