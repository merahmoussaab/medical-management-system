import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./forgetpass.css";
import { BackButton } from "../components/buttons";

function Verifyemail() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const Email = form.email.value.trim();

    if (!Email) {
      return alert("Please enter your email");
    }else{
      alert(`A verification code has been sent to ${Email}`);
      navigate("/Access/Verifycode");
    }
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
            name="email"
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
