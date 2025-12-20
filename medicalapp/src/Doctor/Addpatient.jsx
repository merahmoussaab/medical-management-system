import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import "./modifypatient.css";

function Addpatient() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const FirstName = form.firstname.value.trim();
    const LastName = form.lastname.value.trim();
    const Email = form.email.value.trim();
    const Phone = form.phone.value.trim();
    const Address = form.address.value.trim(); // optional
    const Birthdate = form.birthdate.value.trim();
    const Password = form.password.value.trim();

    

    if (!FirstName) {
      alert("Please enter the first name.");
      return;
    }
    if (!/^[A-Za-z\s]+$/.test(FirstName)) {
      alert("First name should contain only letters.");
      return;
    }

    if (!LastName) {
      alert("Please enter the last name.");
      return;
    }
    if (!/^[A-Za-z\s]+$/.test(LastName)) {
      alert("Last name should contain only letters.");
      return;
    }

    if (!Email) {
      alert("Please enter an email address.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(Email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!Phone) {
      alert("Please enter a phone number.");
      return;
    }
    const phoneRegex = /^[0-9+\-\s]{6,}$/;
    if (!phoneRegex.test(Phone)) {
      alert("Phone number is invalid.");
      return;
    }

    if (!Birthdate) {
      alert("Please select a birthdate.");
      return;
    }

    const now = new Date();
    const selectedBirth = new Date(Birthdate);

    if (selectedBirth > now) {
      alert("Birthdate cannot be in the future.");
      return;
    }

    if (!Password) {
      alert("Please enter a password.");
      return;
    }
    if (Password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }



    alert("Patient added successfully!");
    navigate("/Doctor/Managepatients");
  };

  const handleCancel = () => {
    navigate("/Doctor/Managepatients");
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />

      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Add Patient</h2>

          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>First Name *</label>
              <input type="text" name="firstname" placeholder="Enter first name" />
            </div>

            <div id="grp">
              <label>Last Name *</label>
              <input type="text" name="lastname" placeholder="Enter last name" />
            </div>

            <div id="grp">
              <label>Email *</label>
              <input type="email" name="email" placeholder="Enter email address" />
            </div>

            <div id="grp">
              <label>Phone Number *</label>
              <input type="tel" name="phone" placeholder="Enter phone number" />
            </div>

            <div id="grp">
              <label>Address</label>
              <input type="text" name="address" placeholder="Enter address (optional)" />
            </div>

            <div id="grp">
              <label>Birthdate *</label>
              <input type="date" name="birthdate" />
            </div>

            <div id="grp">
              <label>Password *</label>
              <input type="password" name="password" placeholder="Create password" />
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
