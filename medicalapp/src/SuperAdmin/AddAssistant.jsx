import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function AddAssistant() {
  const [assistant, setAssistant] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAssistant({ ...assistant, [name]: value });
  };

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validateName = (name) => {
    const regex = /^[A-Za-z\s]+$/;
    return regex.test(name);
  };

  const validatePhone = (phone) => {
    const regex = /^[0-9+\-\s]{7,15}$/;
    return regex.test(phone);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!assistant.name || !assistant.email || !assistant.phone || !assistant.password) {
      alert("Please fill in all fields!");
      return;
    }

    if (!validateName(assistant.name)) {
      alert("Name cannot contain numbers or symbols!");
      return;
    }

    if (!validateEmail(assistant.email)) {
      alert("Please enter a valid email address!");
      return;
    }

    if (!validatePhone(assistant.phone)) {
      alert("Please enter a valid phone number!");
      return;
    }

    if (assistant.password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    alert("Assistant added successfully!");
    console.log("New Assistant:", assistant);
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
              <input
                type="text"
                name="name"
                value={assistant.name}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={assistant.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                value={assistant.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={assistant.password}
                onChange={handleChange}
                placeholder="Enter password"
                required
              />
            </div>

            <div className="form-button">
              <HashLink to="/super-admin/manage-assistants">
                <BackButton />
              </HashLink>

              <SaveButton onClick={handleSubmit} />
            </div>

          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddAssistant;
