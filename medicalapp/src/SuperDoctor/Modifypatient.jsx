import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import Layout from "../components/layout";
import Navbar from "../components/navbar";

import "../Doctor/modifypatient.css"

function ModifyPatient (){

  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Patient information saved successfully!");
  };
  return (
    <Layout role="superdoctor">
      <Navbar title="Super Doctor Dashboard" username='Dr. Mohamed' />

        <div className="modify-container">
          <div className="main">
            <h2 id="modifytitle">Modify Patient Information</h2>

            <form id="modifyform" onSubmit={handleSubmit}>

              <div id="grp">
                <label>Name *</label>
                <input type="text" defaultValue="John" />
              </div>

              <div id="grp">
                <label>Last Name *</label>
                <input type="text" defaultValue="Doe" />
              </div>

              <div id="grp">
                <label>Email *</label>
                <input type="email" defaultValue="john.doe@email.com" />
              </div>

              <div id="grp">
                <label>Phone Number *</label>
                <input type="text" defaultValue="123-456-7890" />
              </div>

              <div id="grp">
                <label>Address</label>
                <input type="text" defaultValue="123 Main St" />
              </div>

              <div id="grp">
                <label>Birthdate *</label>
                <input type="date" defaultValue="1990-01-15" />
              </div>

              <div id="btn">
                <HashLink to="/SuperDoctor/Managepatients"><button type="button" className="cancel-btn">Cancel</button></HashLink>
                <button type="submit" className="save-btn">💾 Save</button>
                
              </div>
            </form>
        </div>
      </div>

    </Layout>
  
);

};

export default ModifyPatient;
