import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import { useParams, useNavigate } from "react-router-dom";
import "../main.css";
import "./superadmin.css";

function EditAssistant() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cabinets, setCabinets] = useState([]);
  const [allDoctors, setAllDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [limit, setLimit] = useState(10);

  const [assistant, setAssistant] = useState({
    name: "",
    email: "",
    phone: "",
    cabinet_id: "",
    doctor_ids: []
  });

  // 1. Fetch Initial Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost/Backend/SuperAdmin/edit_assistant.php?id=${id}`, { withCredentials: true });
        if (res.data.success) {
          const d = res.data;
          setAssistant({
            name: d.assistant.name,
            email: d.assistant.email,
            phone: d.assistant.phone,
            cabinet_id: d.assistant.cabinet_id || "",
            doctor_ids: d.assistant.doctor_ids || []
          });
          setCabinets(d.cabinets);
          setAllDoctors(d.doctors);
          setLimit(d.limit);
        } else {
          alert(res.data.error);
        }
      } catch (err) {
        alert("Error loading assistant data");
      }
    };
    fetchData();
  }, [id]);

  // 2. Sync Filtered Doctors whenever cabinet_id or allDoctors changes
  useEffect(() => {
    if (assistant.cabinet_id) {
      const docs = allDoctors.filter(doc => Number(doc.cabinet_id) === Number(assistant.cabinet_id));
      setFilteredDoctors(docs);
    } else {
      setFilteredDoctors([]);
    }
  }, [assistant.cabinet_id, allDoctors]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'cabinet_id' && value !== "") {
      const selected = cabinets.find(c => Number(c.cabinet_id) === Number(value));
      // Only check limit if moving to a DIFFERENT cabinet
      if (selected && Number(value) !== Number(assistant.cabinet_id)) {
        if (Number(selected.assistant_count) >= limit) {
          alert(`This cabinet is full (Limit: ${limit}).`);
          return;
        }
      }
      // Reset doctor selections if cabinet changes
      setAssistant(prev => ({ ...prev, [name]: value, doctor_ids: [] }));
    } else {
      setAssistant(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleDoctorSelect = (e) => {
    const selected = Array.from(e.target.selectedOptions, option => Number(option.value));
    setAssistant(prev => ({ ...prev, doctor_ids: selected }));
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    try {
      const res = await axios.post(`http://localhost/Backend/SuperAdmin/edit_assistant.php?id=${id}`, assistant, { withCredentials: true });
      if (res.data.success) {
        alert("Assistant updated successfully!");
        navigate("/super-admin/manage-assistants");
      } else {
        alert(res.data.error);
      }
    } catch (err) {
      alert("Server error during update");
    }
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Assistant" username="Super Admin" />
      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Edit Assistant Details</h2>
          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" value={assistant.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" value={assistant.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" name="phone" value={assistant.phone} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Assign to Cabinet</label>
              <select name="cabinet_id" value={assistant.cabinet_id} onChange={handleChange} required>
                <option value="">-- Select Cabinet --</option>
                {cabinets.map(c => (
                  <option key={c.cabinet_id} value={c.cabinet_id}>{c.cabinet_name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Supervised Doctors (Hold Ctrl to multi-select)</label>
              <select multiple name="doctor_ids" value={assistant.doctor_ids} onChange={handleDoctorSelect} style={{ height: '120px' }} className="multi-select">
                {filteredDoctors.length > 0 ? (
                  filteredDoctors.map(d => (
                    <option key={d.id} value={d.id}>{d.fullname} ({d.role})</option>
                  ))
                ) : (
                  <option disabled>No doctors in this cabinet</option>
                )}
              </select>
            </div>
            <div className="form-button">
              <SaveButton type="submit" />
              <HashLink to="/super-admin/manage-assistants"><BackButton /></HashLink>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default EditAssistant;