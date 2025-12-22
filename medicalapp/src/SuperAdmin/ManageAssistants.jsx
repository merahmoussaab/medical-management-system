import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";

function ManageAssistants() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [assistants, setAssistants] = useState([]);
  const [filtered, setFiltered] = useState([]);

  // Fetch assistants from backend
  useEffect(() => {
    async function fetchAssistants() {
      try {
        const res = await axios.get("http://localhost/medicalapp/Backend/SuperAdmin/get_assistants.php", { withCredentials: true });
        if (res.data.success) {
          setAssistants(res.data.assistants);
          setFiltered(res.data.assistants);
        } else {
          alert("Failed to fetch assistants");
        }
      } catch (err) {
        console.error(err);
        alert("Server error while fetching assistants");
      }
    }
    fetchAssistants();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm(`Are you sure you want to delete this assistant?`)) {
      try {
        const res = await axios.post("http://localhost/medicalapp/Backend/SuperAdmin/delete_assistant.php", { id }, { withCredentials: true });
        if (res.data.success) {
          setAssistants((prev) => prev.filter(a => a.id !== id));
          setFiltered((prev) => prev.filter(a => a.id !== id));
          alert("Assistant deleted successfully!");
        } else {
          alert("Failed to delete assistant");
        }
      } catch (err) {
        console.error(err);
        alert("Server error while deleting assistant");
      }
    }
  };

  const handleSearch = (value) => {
    setSearch(value);
    const s = value.toLowerCase();
    setFiltered(
      assistants.filter(
        (a) =>
          a.id.toString().includes(s) ||
          a.name.toLowerCase().includes(s) ||
          a.department.toLowerCase().includes(s) ||
          a.contact.toLowerCase().includes(s)
      )
    );
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Assistants Management" username="Super Admin" />

      <div className="dashboard-container">
        <div className="dashboard-DA">
          <h2 className="page-title">Assistants Management</h2>

          <div className="top-actions">
            <button className="btn btn-add" onClick={() => navigate("/super-admin/add-assistant")}>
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
            {filtered.length > 0 ? (
              filtered.map((assistant) => (
                <tr key={assistant.id}>
                  <td>{assistant.id}</td>
                  <td>{assistant.name}</td>
                  <td>{assistant.department}</td>
                  <td>{assistant.contact}</td>
                  <td className="actions">
                    <button
                      className="edit-btn"
                      onClick={() => navigate(`/super-admin/edit-assistant/${assistant.id}`, { state: { assistant } })}
                    >
                      <FaEdit />
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(assistant.id)}>
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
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
