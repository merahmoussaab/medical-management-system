import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function AddDoctor() {
  const [doctor, setDoctor] = useState({
    name: "",
    email: "",
    phone: "",
    specialization: "",
    experience: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDoctor({ ...doctor, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Doctor added successfully!");
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Add Doctor" username="Super Admin" />

      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Add Doctor</h2>

          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={doctor.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={doctor.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                value={doctor.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Specialization</label>
              <input
                type="text"
                name="specialization"
                value={doctor.specialization}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Years of Experience</label>
              <input
                type="number"
                name="experience"
                value={doctor.experience}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={doctor.password}
                onChange={handleChange}
                required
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
      </div>
    </Layout>
  );
}

export default AddDoctor;
