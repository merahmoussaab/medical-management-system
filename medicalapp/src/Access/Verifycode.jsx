import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import axios from "axios";
import { BackButton } from "../components/buttons";
import "./forgetpass.css";

function VerifyCode() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  // Get email from previous navigation state
  const email = location.state?.email;

  // Function to handle Resend Code
  const handleResend = async (e) => {
    e.preventDefault();
    if (!email) return alert("Email missing. Please restart the process.");

    setResending(true);
    try {
      const response = await axios.post(
        "http://localhost/Backend/Home/Passwordreset/verifyemail.php",
        { email },
        { withCredentials: true }
      );

      if (response.data.success) {
        alert("A new 6-digit code has been sent to your email.");
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      alert("Network error. Could not resend code.");
    } finally {
      setResending(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = e.target.code.value.trim();

    if (!email) {
      alert("Session expired. Please verify your email again.");
      navigate("/Access/Verifyemail");
      return;
    }

    if (!code) return alert("Please enter the verification code");

    setLoading(true);
    try {
      // Changed 127.0.0.1 to localhost for CORS consistency
      const response = await axios.post(
        "http://localhost/Backend/Home/Passwordreset/verifycode.php",
        { email, code },
        { withCredentials: true }
      );

      if (response.data.success) {
        alert("Code verified successfully!");
        navigate("/Access/Resetpass", { state: { email } });
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forget-page">
      <fieldset>
        <h2 className="title">Enter Verification Code</h2>
        <p className="text">
          We sent a 6-digit code to <b>{email}</b>. It expires in 2 minutes.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Verification Code *</label>
          <input type="text" placeholder="123456" name="code" maxLength="6" required />

          {/* Changed Link to a button/anchor that triggers handleResend */}
          <a href="#" onClick={handleResend} className="link small" style={{ display: 'block', marginBottom: '10px' }}>
            {resending ? "Sending..." : "Resend Code"}
          </a>

          <div id="btns">
            <HashLink to="/Access/Verifyemail">
              <BackButton />
            </HashLink>
            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? "Checking..." : "Verify Code"}
            </button>
          </div>
        </form>
      </fieldset>
    </div>
  );
}

export default VerifyCode;