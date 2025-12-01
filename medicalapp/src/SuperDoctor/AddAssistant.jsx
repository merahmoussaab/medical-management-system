import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "../SuperAdmin/superadmin.css";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function AddAssistant() {

  
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const email = form.email.value.trim();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const password = form.password.value.trim();

    if (!email || !name || !phone || !password) {
      return alert("Please fill in all required fields.");
    }
     alert("Assistant added successfully!");

    

  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Add Assistant" username="Dr. Mohamed" />

      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Add Assistant</h2>

          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
              />
            </div>

            <div className="form-button">
                <HashLink to="/SuperDoctor/ManageAssistants">
                    <BackButton />
                </HashLink>
                <SaveButton type="submit" />
            </div>

          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddAssistant;
