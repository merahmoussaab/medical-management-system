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

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Assistant added successfully!");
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
                required
              />
            </div>

            <div className="form-button">
                         <SaveButton onClick={handleSubmit} />
                         <HashLink to="/super-admin/manage-assistants">
                           <BackButton />
                        </HashLink>
             </div>

          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddAssistant;
