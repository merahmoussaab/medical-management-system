import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../SuperAdmin/superadmin.css";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function EditAssistant() {
  const [assistant, setAssistant] = useState({
    firstName: "Sarah",
    lastName: "Lee",
    phone: "1234567890",
    email: "sarah.lee@hospital.com",
    department: "Cardiology",
  });

  const validateName = (name) => /^[A-Za-z\s'-]+$/.test(name);
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhoneNumber = (phone) => /^[0-9]{10,15}$/.test(phone);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();
    const department = form.department.value.trim();

    if (!firstName || !lastName || !phone || !email || !department) {
      alert("Please fill in all fields.");
      return;
    }

    if (!validateName(firstName) || !validateName(lastName)) {
      alert("Names can only contain letters");
      return;
    }

    if (!validateEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!validatePhoneNumber(phone)) {
      alert("Please enter a valid phone number (10-15 digits).");
      return;
    }

    alert("Assistant information updated successfully!");
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Edit Assistant" username="Super Doctor" />

      <div className="dashboard-container">
        <h2 className="page-title">Edit Assistant Details</h2>

        <form className="edit-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>First Name:</label>
            <input type="text" name="firstName" defaultValue={assistant.firstName} />
          </div>

          <div className="form-group">
            <label>Last Name:</label>
            <input type="text" name="lastName" defaultValue={assistant.lastName} />
          </div>

          <div className="form-group">
            <label>Phone Number:</label>
            <input type="text" name="phone" defaultValue={assistant.phone} />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input type="email" name="email" defaultValue={assistant.email} />
          </div>

          <div className="form-group">
            <label>Department:</label>
            <input type="text" name="department" defaultValue={assistant.department} />
          </div>

          <div className="form-button">
            <HashLink to="/SuperDoctor/ManageAssistants">
              <BackButton />
            </HashLink>
            <SaveButton type="submit" />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default EditAssistant;
