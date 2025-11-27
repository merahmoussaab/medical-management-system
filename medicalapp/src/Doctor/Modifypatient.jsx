import React from "react";
import { useNavigate } from "react-router-dom";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./modifypatient.css";

function ModifyPatient() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    const FirstName = form.firstname.value.trim();
    const LastName = form.lastname.value.trim();
    const Email = form.email.value.trim();
    const Phone = form.phone.value.trim();
    const Address = form.address.value.trim();
    const Birthdate = form.birthdate.value.trim();

    if (!FirstName || !LastName || !Email || !Phone || !Birthdate) {
      alert("Please fill in all required fields.");
      return;
    }

    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(FirstName)) {
      alert("First name can only contain letters and spaces.");
      return;
    }
    if (!nameRegex.test(LastName)) {
      alert("Last name can only contain letters and spaces.");
      return;
    }

    const phoneRegex = /^[0-9+\s-]+$/;
    if (!phoneRegex.test(Phone)) {
      alert("Phone number can only contain numbers, spaces, + and -.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(Email)) {
      alert("Please enter a valid email address.");
      return;
    }

    alert("✅ Patient information saved successfully!");
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />

      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Modify Patient Information</h2>

          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>First Name *</label>
              <input
                type="text"
                name="firstname"
                defaultValue="John"
                placeholder="Enter first name"
              />
            </div>

            <div id="grp">
              <label>Last Name *</label>
              <input
                type="text"
                name="lastname"
                defaultValue="Doe"
                placeholder="Enter last name"
              />
            </div>

            <div id="grp">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                defaultValue="john.doe@email.com"
                placeholder="Enter email"
              />
            </div>

            <div id="grp">
              <label>Phone Number *</label>
              <input
                type="text"
                name="phone"
                defaultValue="123-456-7890"
                placeholder="Enter phone number"
              />
            </div>

            <div id="grp">
              <label>Address</label>
              <input
                type="text"
                name="address"
                defaultValue="123 Main St"
                placeholder="Enter address (optional)"
              />
            </div>

            <div id="grp">
              <label>Birthdate *</label>
              <input
                type="date"
                name="birthdate"
                defaultValue="1990-01-15"
              />
            </div>

            <div id="btn">
              <HashLink to="/Doctor/Managepatients">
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

export default ModifyPatient;
