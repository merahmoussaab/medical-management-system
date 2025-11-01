import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../components/buttons";
import "../main.css";
import "./superadmin.css";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function EditAssistant() {
  const [assistant, setAssistant] = useState({
    firstName: "Sarah",
    lastName: "Lee",
    phone: "123-456-789",
    email: "sarah.lee@hospital.com",
    department: "Cardiology",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAssistant({ ...assistant, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Assistant information updated successfully!");
  };

  return (
    <Layout role="superadmin">

       <Navbar title="Edit Assistant" username="Super Admin" />

       <div className="dashboard-container">
        <h2 className="page-title">Edit Assistant Details</h2>

        <div className="search">
          <input
            type="text"
            placeholder="Search patients by ID, name, or email..."
            className="search-input"
          />
        </div>

        <form className="edit-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>First Name:</label>
            <input
              type="text"
              name="firstName"
              value={assistant.firstName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Last Name:</label>
            <input
              type="text"
              name="lastName"
              value={assistant.lastName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Phone Number:</label>
            <input
              type="text"
              name="phone"
              value={assistant.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={assistant.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Department:</label>
            <input
              type="text"
              name="department"
              value={assistant.department}
              onChange={handleChange}
            />
          </div>

         <div className="form-button">
             <SaveButton onClick={handleSubmit} />
             <HashLink to="/super-admin/manage-doctors">
               <BackButton />
              </HashLink>
        </div>    
        </form>
      </div>
    </Layout>
  );
}

export default EditAssistant;
