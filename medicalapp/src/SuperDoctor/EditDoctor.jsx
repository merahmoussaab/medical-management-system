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
    phone: "123-456-789",
    email: "emily.carter@hospital.com",
    specialty: "Cardiology",
    isSuperDoctor: true,
  });

 

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();
    const specialty = form.specialty.value.trim();

    if (!firstName || !lastName || !phone || !email || !specialty) {
      alert("Please fill in all required fields");
    }else{
      alert(
        `Doctor information updated successfully!`
      );

    }

  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Edit Doctor" username="Super Doctor" />

      <div className="dashboard-container">
        <h2 className="page-title">Edit Doctor Details</h2>

        

        <form className="edit-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>First Name:</label>
            <input
              type="text"
              name="firstName"
            />
          </div>

          <div className="form-group">
            <label>Last Name:</label>
            <input
              type="text"
              name="lastName"
            />
          </div>

          <div className="form-group">
            <label>Phone Number:</label>
            <input
              type="text"
              name="phone"
            />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
            />
          </div>

          <div className="form-group">
            <label>Specialty:</label>
            <input
              type="text"
              name="specialty"
            />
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
