import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../SuperAdmin/superadmin.css";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";

function EditDoctor() {
  const [doctor, setDoctor] = useState({
    firstName: "Emily",
    lastName: "Carter",
    phone: "1234567890",
    email: "emily.carter@hospital.com",
    specialty: "Cardiology",
    isSuperDoctor: true,
  });

  const validateName = (name) => /^[A-Za-z\s'-]+$/.test(name);
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhoneNumber = (phone) => /^[0-9]{10,15}$/.test(phone);
  const validateSpecialty = (specialty) => /^[A-Za-z\s]+$/.test(specialty);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();
    const specialty = form.specialty.value.trim();

    if (!firstName || !lastName || !phone || !email || !specialty) {
      alert("Please fill in all required fields.");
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

    if (!validateSpecialty(specialty)) {
      alert("Specialty can only contain letters and spaces.");
      return;
    }

    alert("Doctor information updated successfully!");
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Edit Doctor" username="Super Doctor" />

      <div className="dashboard-container">
        <h2 className="page-title">Edit Doctor Details</h2>

        <form className="edit-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>First Name:</label>
            <input type="text" name="firstName" defaultValue={doctor.firstName} />
          </div>

          <div className="form-group">
            <label>Last Name:</label>
            <input type="text" name="lastName" defaultValue={doctor.lastName} />
          </div>

          <div className="form-group">
            <label>Phone Number:</label>
            <input type="text" name="phone" defaultValue={doctor.phone} />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input type="email" name="email" defaultValue={doctor.email} />
          </div>

          <div className="form-group">
            <label>Specialty:</label>
            <input type="text" name="specialty" defaultValue={doctor.specialty} />
          </div>

          <div className="form-button">
            <HashLink to="/SuperDoctor/ManageDoctors">
              <BackButton />
            </HashLink>
            <SaveButton type="submit" />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default EditDoctor;
