import React from "react";
import { useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import "./login.css";

function Signup() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const Firstname = form.firstname.value.trim();
    const Lastname = form.lastname.value.trim();
    const Email = form.email.value.trim();
    const PhoneNumber = form.phonenumber.value.trim();
    const Birthdate = form.birthdate.value.trim();
    const Password = form.password.value.trim();

   if(!Firstname || !Lastname || !Email || !PhoneNumber || !Birthdate || !Password) {
      alert("Please fill in all required fields.");
      return;
    }
    alert("Account created successfully!");
    navigate("/Patient/Dashboard");
  };

  return (
    <div className="modify-container">
      <div className="main ">
       
        <h2 id="modifytitle">Create Your Account</h2>
        <p className="txt">
          Join our medical community and access your dashboard instantly.
        </p>

        <form id="modifyform" onSubmit={handleSubmit}>
          <div id="grp">
            <label>First Name *</label>
            <input type="text" name="firstname" placeholder="Enter first name" required />
          </div>

          <div id="grp">
            <label>Last Name *</label>
            <input type="text" name="lastname" placeholder="Enter last name" required />
          </div>

          <div id="grp">
            <label>Email *</label>
            <input type="email" name="email" placeholder="Enter email address" required />
          </div>

          <div id="grp">
            <label>Phone Number *</label>
            <input type="tel" name="phonenumber" placeholder="Enter phone number" required />
          </div>

          <div id="grp">
            <label>Address</label>
            <input type="text" name="address" placeholder="Enter address (optional)" />
          </div>

          <div id="grp">
            <label>Birthdate *</label>
            <input type="date" name="birthdate" required />
          </div>

          <div id="grp">
            <label>Password *</label>
            <input type="password" name="password" placeholder="Create password" required />
          </div>

          <div id="btn">
            <HashLink to="/"> 
              <BackButton />
            </HashLink>
            <button type="submit" className="save-btn">
              Sign up
            </button>
          </div>
        </form>

        <p className="signup-footer"> 
          Already have an account?{" "}
          <HashLink to="/Access/Login" className="link">
            Login here
          </HashLink>
        </p>
      </div>
    </div>
  );
}

export default Signup;
