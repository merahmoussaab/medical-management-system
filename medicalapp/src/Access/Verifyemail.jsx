import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./forgetpass.css";
import { BackButton } from "../components/buttons";

function Verifyemail() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return alert("Please enter your email");
    alert(`A verification code has been sent to ${email}`);
    navigate("/Access/Verifycode");
  };

  return (
    <div className="forget-page">
      <fieldset>
        <h2 className="title">Verify Your Email</h2>
        <p className="text">
          Enter your registered email address to receive a verification code.
        </p>
        <form onSubmit={handleSubmit}>
          <label>Email *</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />


          <div id="btns">
            <Link to="/Access/Login">
                <BackButton />
            </Link>
            <button type="submit" className="btn primary">
                Send Verification Code
            </button>
            </div>
        </form>
      </fieldset>
    </div>
  );
}

export default Verifyemail;
