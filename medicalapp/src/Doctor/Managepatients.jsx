import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./patientlist.css";

const Managepatients = () => {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([
    { id: "1001", name: "Moh Rayan", age: 23, gender: "Male", email: "rayan@gmail.com", phone: "555-1234" },
    { id: "1002", name: "Jane Smith", age: 28, gender: "Female", email: "jane@gmail.com", phone: "555-2345" },
    { id: "1003", name: "Peter Doe", age: 41, gender: "Male", email: "peter@gmail.com", phone: "555-3456" },
    { id: "1004", name: "Emily Johnson", age: 36, gender: "Female", email: "emily@gmail.com", phone: "555-4567" },
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newPatient, setNewPatient] = useState({
    id: "",
    name: "",
    age: "",
    gender: "",
    email: "",
    phone: "",
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this patient?")) {
      setPatients(patients.filter((p) => p.id !== id));
    }
  };

  const handleAddPatient = (e) => {
    e.preventDefault();
    const { id, name, age, gender, email, phone } = newPatient;
    if (!id || !name || !age || !gender || !email || !phone) {
      alert("Please fill in all fields.");
      return;
    }
    setPatients([...patients, newPatient]);
    setNewPatient({ id: "", name: "", age: "", gender: "", email: "", phone: "" });
    setShowForm(false);
  };

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>🏥 medicalapp</h1>

      <fieldset>
        <legend>Manage Patients</legend>

        <div className="top-bar">
          <div className="search-container">
            <label htmlFor="search">Search</label>
            <input
              id="search"
              type="text"
              placeholder="Enter Name/ID to search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button className="primary" onClick={() => setShowForm(true)}>
            ➕ Add New Patient
          </button>
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.length > 0 ? (
              filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td>{patient.id}</td>
                  <td>{patient.name}</td>
                  <td>{patient.age}</td>
                  <td>{patient.gender}</td>
                  <td className="actions">
                    <button
                      className="view"
                      onClick={() =>
                     
                        navigate('/Doctor/patientinfo', { state: { patient } })
                      }
                    >
                      👁️ View
                    </button>
                    <button
                      className="danger"
                      onClick={() => handleDelete(patient.id)}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No patients found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </fieldset>

      {/* Modal Form */}
      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <h3>Add New Patient</h3>
            <form onSubmit={handleAddPatient}>
              <label>ID</label>
              <input
                type="text"
                value={newPatient.id}
                onChange={(e) => setNewPatient({ ...newPatient, id: e.target.value })}
              />
              <label>Name</label>
              <input
                type="text"
                value={newPatient.name}
                onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
              />
              <label>Age</label>
              <input
                type="number"
                value={newPatient.age}
                onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })}
              />
              <label>Gender</label>
              <select
                value={newPatient.gender}
                onChange={(e) => setNewPatient({ ...newPatient, gender: e.target.value })}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <label>Email</label>
              <input
                type="email"
                value={newPatient.email}
                onChange={(e) => setNewPatient({ ...newPatient, email: e.target.value })}
              />
              <label>Phone</label>
              <input
                type="text"
                value={newPatient.phone}
                onChange={(e) => setNewPatient({ ...newPatient, phone: e.target.value })}
              />

              <div className="modal-buttons">
                <button type="submit" className="primary">✅ Add</button>
                <button type="button" className="secondary" onClick={() => setShowForm(false)}>❌ Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Managepatients;
