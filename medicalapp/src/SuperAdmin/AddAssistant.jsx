import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function AddAssistant() {
  const [cabinets, setCabinets] = useState([]);
  const [allDoctors, setAllDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [limit, setLimit] = useState(10);

  const [assistant, setAssistant] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    cabinet_id: "",
    doctor_ids: []
  });

  useEffect(() => {
    axios.get("http://localhost/Backend/SuperAdmin/add_assistant.php", { withCredentials: true })
      .then(res => {
        if (res.data.success) {
          setCabinets(res.data.cabinets || []);
          setAllDoctors(res.data.doctors || []);
          setLimit(res.data.limit || 10);
        }
      })
      .catch(() => alert("Failed to load dependency data"));
  }, []);

  // Filter doctors whenever cabinet_id or allDoctors changes
  useEffect(() => {
    if (assistant.cabinet_id) {
      // Use == for loose comparison to handle string vs number issues
      const docs = allDoctors.filter(d => d.cabinet_id == assistant.cabinet_id);
      setFilteredDoctors(docs);
      // Reset selected doctors when cabinet changes
      setAssistant(prev => ({ ...prev, doctor_ids: [] }));
    } else {
      setFilteredDoctors([]);
    }
  }, [assistant.cabinet_id, allDoctors]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'cabinet_id' && value !== "") {
      const selectedCab = cabinets.find(c => c.cabinet_id == value);
      if (selectedCab && selectedCab.assistant_count >= limit) {
        alert(`This cabinet is full (Max ${limit} assistants).`);
        return;
      }
    }
    setAssistant(prev => ({ ...prev, [name]: value }));
  };

  const handleDoctorSelect = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
    setAssistant(prev => ({ ...prev, doctor_ids: selectedOptions }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!assistant.name || !assistant.email || !assistant.password || !assistant.cabinet_id) {
      alert("Please fill in all required fields!");
      return;
    }

    try {
      const res = await axios.post("http://localhost/Backend/SuperAdmin/add_assistant.php", assistant, { withCredentials: true });
      if (res.data.success) {
        alert("Assistant added successfully!");
        setAssistant({ name: "", email: "", phone: "", password: "", cabinet_id: "", doctor_ids: [] });
      } else {
        alert(res.data.error);
      }
    } catch (err) {
      alert("Server error. Check your connection.");
    }
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Add Assistant" username="Super Admin" />
      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Add New Assistant</h2>
          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" name="name" value={assistant.name} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input type="email" name="email" value={assistant.email} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" name="phone" value={assistant.phone} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Password *</label>
              <input type="password" name="password" value={assistant.password} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Assign to Cabinet *</label>
              <select name="cabinet_id" value={assistant.cabinet_id} onChange={handleChange} required>
                <option value="">-- Select Cabinet --</option>
                {cabinets.map(c => (
                  <option key={c.cabinet_id} value={c.cabinet_id}>
                    {c.cabinet_name} ({c.assistant_count}/{limit})
                  </option>
                ))}
              </select>
            </div>

            {assistant.cabinet_id && (
              <div className="form-group">
                <label>Assign to Doctors (Hold Ctrl/Cmd to select multiple)</label>
                {filteredDoctors.length > 0 ? (
                  <select multiple name="doctor_ids" value={assistant.doctor_ids} onChange={handleDoctorSelect} className="multi-select">
                    {filteredDoctors.map(d => (
                      <option key={d.id} value={d.id}>{d.fullname}</option>
                    ))}
                  </select>
                ) : (
                  <p className="info-text" style={{ color: 'red', marginTop: '5px' }}>No doctors found in this cabinet.</p>
                )}
              </div>
            )}

            <div className="form-button">
              <HashLink to="/super-admin/manage-assistants"><BackButton /></HashLink>
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddAssistant;