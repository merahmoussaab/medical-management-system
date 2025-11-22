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
    const Address = form.address.value.trim();
    const Birthdate = form.birthdate.value.trim();
    const Password = form.password.value.trim();


    if (!FirstName || !LastName || !Email || !Phone || !Birthdate || !Password) {
      alert("Please fill in all required fields.");
      return;
    }

    alert("Patient added successfully!");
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
