import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { BackButton ,SaveButton } from "../components/buttons";
import Layout from "../components/layout";
import Navbar from "../components/navbar";

import "../Doctor/modifypatient.css"

function ModifyPatient (){

  
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const birthdate = form.birthdate.value.trim();

    if (!firstName || !lastName || !email || !phone || !birthdate) {
      alert(" Please fill in all required fields.");
    }else{
      alert("✅ Patient information saved successfully!");
    }

    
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
                <input type="text" name="firstName" defaultValue="John" />
              </div>

              <div id="grp">
                <label>Last Name *</label>
                <input type="text" name="lastName" defaultValue="Doe" />
              </div>

              <div id="grp">
                <label>Email *</label>
                <input type="email" name="email"  defaultValue="john.doe@email.com" />
              </div>

              <div id="grp">
                <label>Phone Number *</label>
                <input type="text" name="phone" defaultValue="123-456-7890" />
              </div>

              <div id="grp">
                <label>Address</label>
                <input type="text" defaultValue="123 Main St" />
              </div>

              <div id="grp">
                <label>Birthdate *</label>
                <input type="date" name="birthdate" defaultValue="1990-01-15" />
              </div>

              <div id="btn">
                <HashLink to="/SuperDoctor/Managepatients"><BackButton /></HashLink>
                <SaveButton type="submit" />
                
              </div>
            </form>
        </div>
      </div>

    </Layout>
  
);

};

export default ModifyPatient;
