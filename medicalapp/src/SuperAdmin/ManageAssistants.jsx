import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";

function ManageAssistants() {
  const navigate = useNavigate();

  const assistantsData = [
    { id: 1, name: "Sarah Lee", department: "Cardiology", contact: "123-456-789" },
    { id: 2, name: "Adam Smith", department: "Neurology", contact: "987-654-321" },
    { id: 3, name: "Amina Khan", department: "Pediatrics", contact: "555-123-789" },
    { id: 4, name: "John Doe", department: "Orthopedics", contact: "111-222-333" },
  ];

  const [search, setSearch] = useState("");
  const [assistants, setAssistants] = useState(assistantsData);

  const handleDelete = (name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      alert(`Assistant ${name} deleted!`);
    }
  };

  const handleSearch = (value) => {
    setSearch(value);

    const filtered = assistantsData.filter((a) =>
      a.id.toString().includes(value) ||
      a.name.toLowerCase().includes(value.toLowerCase()) ||
      a.department.toLowerCase().includes(value.toLowerCase()) ||
      a.contact.toLowerCase().includes(value.toLowerCase())
    );

    setAssistants(filtered);
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Assistants Management" username="Super Admin" />

      <div className="dashboard-container">
        <div className="dashboard-DA">
          <h2 className="page-title">Assistants Management</h2>

          <div className="top-actions">
            <button
              className="btn btn-add"
              onClick={() => navigate("/super-admin/add-assistant")}
            >
              <FaPlus className="btn-icon" />
              Add New Assistant
            </button>
          </div>
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Search by ID, name, department, or contact..."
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
              <th>Department</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {assistants.map((assistant) => (
              <tr key={assistant.id}>
                <td>{assistant.id}</td>
                <td>{assistant.name}</td>
                <td>{assistant.department}</td>
                <td>{assistant.contact}</td>
                <td className="actions">
                  <button
                    className="edit-btn"
                    onClick={() => navigate("/super-admin/edit-assistant")}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(assistant.name)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}

            {assistants.length === 0 && (
              <tr>
                <td colSpan="5" className="no-results">No assistants found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ManageAssistants;
