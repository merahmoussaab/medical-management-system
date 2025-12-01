import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../SuperAdmin/superadmin.css";
import { FaTrash, FaEdit , FaPlus } from "react-icons/fa";

function ManageAssistants() {
  const navigate = useNavigate();

  const assistants = [
    { id: 1, name: "Sarah Mahfoud", department: "Cardiology", contact: "123-456-789" },
    { id: 2, name: "Adam Khalef", department: "Neurology", contact: "987-654-321" },
    { id: 3, name: "Mehdi Zed", department: "Pediatrics", contact: "555-123-789" },
    { id: 4, name: "Nassim Mahmoud", department: "Orthopedics", contact: "111-222-333" },
  ];

  const handleDelete = (name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      alert(`Assistant ${name} deleted!`);
    }
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Assistants Management" username="Dr. Mohamed" />


      <div className="dashboard-container">
        <div className="dashboard-DA">
          <h2 className="page-title">Assistants Management</h2>

          <div className="top-actions">
            <button
              className="btn btn-add"
              onClick={() => navigate("/SuperDoctor/AddAssistant")}
              >
              <FaPlus className="btn-icon" />
              Add New Assistant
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
              <th>Department</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {assistants.map((assistant, index) => (
              <tr key={assistant.id}>
                <td>{index + 1}</td>
                <td>{assistant.name}</td>
                <td>{assistant.department}</td>
                <td>{assistant.contact}</td>
                <td className="actions">
                  <button
                    className="edit-btn"
                    onClick={() => navigate("/SuperDoctor/EditAssistant")}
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
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ManageAssistants;
