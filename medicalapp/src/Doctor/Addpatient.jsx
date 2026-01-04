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
    const address = form.address.value.trim();
    const birthdate = form.birthdate.value.trim();
    const password = form.password.value.trim();

    if (!firstName || !lastName || !email || !phone || !birthdate || !password) {
      return alert("Please fill all required fields.");
    }

    try {
      const res = await axios.post("http://localhost/Backend/Doctor/Addpatient.php", {
        first_name: firstName,
        last_name: lastName,
        email,
        contact_number: phone,
        address,
        dob: birthdate,
        password,
      }, { withCredentials: true });

      if (res.data.success) {
        alert(res.data.success);
        navigate("/Doctor/Managepatients", { replace: true });
      } else {
        alert("Error: " + res.data.error);
      }
    } catch (err) {
      const errMsg = err.response?.data?.error || "Server error logic.";
      alert(errMsg);
    }
  };

  return (
    <Layout role="doctor">
      <Navbar title="Add Patient" username="Dr. Rayan" />
      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Add Patient</h2>
          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>First Name *</label>
              <input type="text" name="firstname" required />
            </div>
            <div id="grp">
              <label>Last Name *</label>
              <input type="text" name="lastname" required />
            </div>
            <div id="grp">
              <label>Email *</label>
              <input type="email" name="email" required />
            </div>
            <div id="grp">
              <label>Phone *</label>
              <input type="tel" name="phone" required />
            </div>
            <div id="grp">
              <label>Address</label>
              <input type="text" name="address" />
            </div>
            <div id="grp">
              <label>Birthdate *</label>
              <input type="date" name="birthdate" required />
            </div>
            <div id="grp">
              <label>Password *</label>
              <input
                type="password"
                name="password"
                autoComplete="new-password"
                required
              />
            </div>
            <div id="btn">
              <BackButton onClick={() => navigate("/Doctor/Managepatients")} />
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}


export default Addpatient;

