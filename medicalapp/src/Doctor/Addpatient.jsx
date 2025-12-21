import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import axios from "axios";
import "./modifypatient.css";

function Addpatient() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const firstName = form.firstname.value.trim();
    const lastName = form.lastname.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const address = form.address.value.trim(); // optional
    const birthdate = form.birthdate.value.trim();
    const password = form.password.value.trim();

    // Validation
    if (!firstName || !/^[A-Za-z\s]+$/.test(firstName)) return alert("Invalid first name.");
    if (!lastName || !/^[A-Za-z\s]+$/.test(lastName)) return alert("Invalid last name.");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return alert("Invalid email.");
    if (!phone || !/^[0-9+\-\s]{6,}$/.test(phone)) return alert("Invalid phone.");
    if (!birthdate) return alert("Please select birthdate.");
    if (new Date(birthdate) > new Date()) return alert("Birthdate cannot be in the future.");
    if (!password || password.length < 6) return alert("Password must be at least 6 chars.");

    try {
      const res = await axios.post("http://localhost/Backend/Doctor/Addpatient.php", {
        first_name: firstName,
        last_name: lastName,
        email,
        contact_number: phone,
        address,
        dob: birthdate,
        password,
      });

      if (res.data.success) {
        alert(res.data.success);
        navigate("/Doctor/Managepatients");
      } else if (res.data.error) {
        alert("Error: " + res.data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Server connection failed. See console.");
    }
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
