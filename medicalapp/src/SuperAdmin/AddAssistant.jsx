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
  const [assistant, setAssistant] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    cabinet_id: ""
  });

  // INPUT HANDLER
  const handleChange = (e) => {
    const { name, value } = e.target;
    setAssistant({ ...assistant, [name]: value });
  };

  // VALIDATIONS
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validateName = (name) => /^[A-Za-z\s]+$/.test(name);
  const validatePhone = (phone) => /^[0-9+\-\s]{7,15}$/.test(phone);

  // FETCH CABINETS
  useEffect(() => {
    axios.get("http://localhost/Backend/SuperAdmin/add_assistant.php", { withCredentials: true })
      .then(res => {
        setCabinets(res.data.cabinets);
      })
      .catch(() => alert("Failed to load cabinets"));
  }, []);

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!assistant.name || !assistant.email || !assistant.phone || !assistant.password || !assistant.cabinet_id) {
      alert("Please fill in all fields!");
      return;
    }
    if (!validateName(assistant.name)) { alert("Name can only contain letters and spaces"); return; }
    if (!validateEmail(assistant.email)) { alert("Invalid email address"); return; }
    if (!validatePhone(assistant.phone)) { alert("Invalid phone number"); return; }
    if (assistant.password.length < 6) { alert("Password must be at least 6 characters"); return; }

    try {
      const res = await axios.post(
        "http://localhost/Backend/SuperAdmin/add_assistant.php",
        assistant,
        { withCredentials: true }
      );

      if (res.data.success) {
        alert("Assistant added successfully");
        setAssistant({ name: "", email: "", phone: "", password: "", cabinet_id: "" });
      } else {
        alert(res.data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Add Assistant" username="Super Admin" />
      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Add Assistant</h2>
          <form className="edit-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" value={assistant.name} onChange={handleChange} placeholder="Enter full name" />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" value={assistant.email} onChange={handleChange} placeholder="Enter email" />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" name="phone" value={assistant.phone} onChange={handleChange} placeholder="Enter phone number" />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" value={assistant.password} onChange={handleChange} placeholder="Enter password" />
            </div>

            <div className="form-group">
              <label>Assign to Cabinet</label>
              <select name="cabinet_id" value={assistant.cabinet_id} onChange={handleChange}>
                <option value="">-- Select Cabinet --</option>
                {cabinets.map(c => (
                  <option key={c.cabinet_id} value={c.cabinet_id}>{c.cabinet_name}</option>
                ))}
              </select>
            </div>

            <div className="form-button">
              <HashLink to="/super-admin/manage-assistants"><BackButton /></HashLink>
              <SaveButton />
            </div>

          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddAssistant;
