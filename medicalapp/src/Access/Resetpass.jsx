import React, { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import axios from "axios";
import "./forgetpass.css";
import { BackButton } from "../components/buttons";
// You can use React Icons for the eye (npm install react-icons)
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Resetpass() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  // States for toggling visibility
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const email = location.state?.email;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const newPass = form.newPass.value.trim();
    const confirmPass = form.confirmPass.value.trim();

    if (!email) {
      alert("Session expired. Please restart.");
      return navigate("/Access/Verifyemail");
    }

    if (newPass !== confirmPass) return alert("Passwords do not match");

    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost/Backend/Home/Passwordreset/resetpassword.php",
        { email, password: newPass },
        { withCredentials: true }
      );

      if (response.data.success) {
        alert("Password reset successful!");
        navigate("/Access/Login");
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      alert("Network error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forget-page">
      <fieldset>
        <h2 className="title">Reset Your Password</h2>
        <p className="text">Create a new password for <b>{email}</b></p>

        <form onSubmit={handleSubmit}>
          {/* New Password Field */}
          <label>New Password *</label>
          <div className="password-input-wrapper">
            <input
              type={showNewPass ? "text" : "password"}
              placeholder="Enter new password"
              name="newPass"
              required
              disabled={loading}
            />
            <span className="eye-icon" onClick={() => setShowNewPass(!showNewPass)}>
              {showNewPass ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Confirm Password Field */}
          <label>Confirm Password *</label>
          <div className="password-input-wrapper">
            <input
              type={showConfirmPass ? "text" : "password"}
              placeholder="Confirm new password"
              name="confirmPass"
              required
              disabled={loading}
            />
            <span className="eye-icon" onClick={() => setShowConfirmPass(!showConfirmPass)}>
              {showConfirmPass ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div id="btns">
            <Link to="/Access/Login">
              <BackButton name="Cancel" />
            </Link>
            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? "Updating..." : "Reset Password"}
            </button>
          </div>
        </form>
      </fieldset>
    </div>
  );
}

export default Resetpass;