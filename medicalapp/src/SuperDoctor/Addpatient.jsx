import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../Doctor/modifypatient.css";

function Addpatient() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Patient added successfully!");
  };

  const handleCancel = () => {
    navigate("/SuperDoctor/Managepatients");
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Super Doctor Dashboard" username="Dr. Mohamed" />

      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Add Patient</h2>

          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>First Name *</label>
              <input type="text" placeholder="Enter first name" required />
            </div>

            <div id="grp">
              <label>Last Name *</label>
              <input type="text" placeholder="Enter last name" required />
            </div>

            <div id="grp">
              <label>Email *</label>
              <input type="email" placeholder="Enter email address" required />
            </div>

            <div id="grp">
              <label>Phone Number *</label>
              <input type="tel" placeholder="Enter phone number" required />
            </div>

            <div id="grp">
              <label>Address</label>
              <input type="text" placeholder="Enter address (optional)" />
            </div>

            <div id="grp">
              <label>Birthdate *</label>
              <input type="date" required />
            </div>

            <div id="grp">
              <label>Password *</label>
              <input type="password" placeholder="Create password" required />
            </div>

            <div id="btn">
              <button type="button" className="cancel-btn" onClick={handleCancel}>
                🔙 Back
              </button>
              <button type="submit" className="save-btn">
                💾 Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default Addpatient;
