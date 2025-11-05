import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./forgetpass.css";

function ResetPassword() {
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newPass || !confirmPass) return alert("Please fill all fields");
    if (newPass !== confirmPass)
      return alert("Passwords do not match");
    alert("Password reset successful!");
    navigate("/Access/Login");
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
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            required
          />

          <label>Confirm Password *</label>
          <input
            type="password"
            placeholder="Confirm new password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
            required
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
