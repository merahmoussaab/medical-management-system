import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton , SaveButton } from "../components/buttons";
import "../Doctor/modifypatient.css";

function Addpatient() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const firstname = form.firstname.value.trim();
    const lastname = form.lastname.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const birthdate = form.birthdate.value.trim();
    const password = form.password.value.trim();

    if (!firstname || !lastname || !email || !phone || !birthdate || !password) {
      alert("Please fill in all required fields.");
    }else{
      alert("✅ Patient added successfully!");

    }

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
              <input type="text" name="firstname" placeholder="Enter first name"  />
            </div>

            <div id="grp">
              <label>Last Name *</label>
              <input type="text" name="lastname" placeholder="Enter last name"  />
            </div>

            <div id="grp">
              <label>Email *</label>
              <input type="email" name="email" placeholder="Enter email address"  />
            </div>

            <div id="grp">
              <label>Phone Number *</label>
              <input type="tel" name="phone" placeholder="Enter phone number"  />
            </div>

            <div id="grp">
              <label>Address</label>
              <input type="text" placeholder="Enter address (optional)" />
            </div>

            <div id="grp">
              <label>Birthdate *</label>
              <input type="date" name="birthdate" placeholder="Enter Birthdate"  />
            </div>

            <div id="grp">
              <label>Password *</label>
              <input type="password" name="password" placeholder="Create password"  />
            </div>

            <div id="btn">
              <BackButton onClick={handleCancel} />
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
export default Addpatient;
