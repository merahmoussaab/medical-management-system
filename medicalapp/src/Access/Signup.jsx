import React from "react";
import { useNavigate } from "react-router-dom"; 
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import "../Doctor/modifypatient.css";
import "../main";

function Signup() {
  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("#");
  };

  return (
    <div className="modify-container">
      <div className="main">
        <h2 id="modifytitle">Sign up</h2>

        <form id="modifyform" onSubmit={handleSubmit}>
          <div id="grp">
            <label>First Name *</label>
            <input type="text" placeholder="Enter first name" required />
          </div>

          <div id="grp">
            <label>Last Name *</label>
            <input type="text" placeholder="Enter last name" required />
          </div>

          <div id="grp">
            <label>Email *</label>
            <input type="email" placeholder="Enter email address" required />
          </div>

          <div id="grp">
            <label>Phone Number *</label>
            <input type="tel" placeholder="Enter phone number" required />
          </div>

          <div id="grp">
            <label>Address</label>
            <input type="text" placeholder="Enter address (optional)" />
          </div>

          <div id="grp">
            <label>Birthdate *</label>
            <input type="date" required />
          </div>

          <div id="grp">
            <label>Password *</label>
            <input type="password" placeholder="Create password" required />
          </div>

          <div id="btn">
            <HashLink to="/"><BackButton id="bck" /></HashLink>
            <button type="submit" className="save-btn">Sign up</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;
