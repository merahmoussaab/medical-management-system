import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./superadmin.css";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";

function Cabinets() {
  const navigate = useNavigate();
  const [cabinets, setCabinets] = useState([]);
  const [search, setSearch] = useState("");

  // FETCH cabinets from backend
  useEffect(() => {
    axios
      .get("http://localhost/Backend/SuperAdmin/get_cabinets.php", {
        withCredentials: true,
      })
      .then((res) => {
        console.log("API Response:", res.data); // DEBUG
        console.log("Cabinets:", res.data.cabinets); // DEBUG
        setCabinets(res.data.cabinets || []);
      })
      .catch((err) => {
        console.error("Error:", err);
        alert("Failed to fetch cabinets from server");
      });
  }, []);

  // DELETE cabinet
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) return;

    try {
      const res = await axios.post(
        "http://localhost/Backend/SuperAdmin/delete_cabinet.php",
        { id },
        { withCredentials: true }
      );

      if (res.data.success) {
        alert(`Cabinet "${name}" deleted!`);
        setCabinets((prev) => prev.filter((c) => c.id !== id));
      } else {
        alert(res.data.error || "Failed to delete cabinet");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while deleting cabinet");
    }
  };

  // FILTERED LIST
  const filteredCabinets = cabinets.filter((cabinet) => {
    const s = search.toLowerCase();
    return (
      cabinet.name.toLowerCase().includes(s) ||
      cabinet.location.toLowerCase().includes(s)
    );
  });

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

        {/* SEARCH BAR */}
        <div className="search">
          <input
            type="text"
            placeholder="Search cabinets by name or location..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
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
            {filteredCabinets.length > 0 ? (
              filteredCabinets.map((cabinet, index) => (
                <tr key={cabinet.id}>
                  <td>{index + 1}</td>
                  <td>{cabinet.name}</td>
                  <td>{cabinet.location}</td>
                  <td className="actions">
                    <button
                      className="edit-btn"
                      onClick={() =>
                        navigate(`/super-admin/edit-cabinet/${cabinet.id}`, {
                          state: { cabinet },
                        })
                      }
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(cabinet.id, cabinet.name)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", padding: "20px" }}>
                  No cabinets found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default Cabinets;
