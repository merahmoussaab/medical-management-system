import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./forgetpass.css";

function ResetPassword() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    const newPass = form.newPass.value.trim();
    const confirmPass = form.confirmPass.value.trim();

    if (!newPass || !confirmPass){
      return alert("Please fill all fields");
    }else{
      if (newPass !== confirmPass) {
        return alert("Passwords do not match");
      }else{
        alert("Password reset successful!");
        navigate("/Access/Login");
      }
    }
    
    
  };

  return (
    <div className="forget-page">
      <fieldset>
        <h2 className="title">Reset Your Password</h2>
        <p className="text">
          Create a strong new password to secure your account.
        </p>
        <form onSubmit={handleSubmit}>
          <label>New Password *</label>
          <input
            type="password"
            placeholder="Enter new password"
            name="newPass"
          />

          <label>Confirm Password *</label>
          <input
            type="password"
            placeholder="Confirm new password"
            name="confirmPass"
          />

            <Link to="/Access/Login" className="link small">
                Back to Login
            </Link>
            <button type="submit" className="btn primary">
                Reset Password
            </button>

        </form>
      </fieldset>
    </div>
  );
}

export default ResetPassword;
