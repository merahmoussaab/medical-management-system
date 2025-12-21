import React from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import axios from "axios";
import { BackButton } from "../components/buttons";
import "./forgetpass.css";

function VerifyCode() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const code = form.code.value.trim();

    if (!email) {
      alert("Session expired. Please verify your email again.");
      navigate("/Access/Verifyemail");
      return;
    }

    if (!code) return alert("Please enter the verification code");

    try {
      const response = await axios.post(
        "http://127.0.0.1/Backend/Home/Passwordreset/verifycode.php",
        { email, code }
      );

      const data = response.data;

      if (data.success) {
        alert("Code verified successfully!");
        navigate("/Access/Resetpass", { state: { email } });
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Network error. Please try again.");
    }
  };

  return (
    <div className="forget-page">
      <fieldset>
        <h2 className="title">Enter Verification Code</h2>
        <p className="text">
          We sent a 6-digit verification code to your email. Please enter it below.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Verification Code *</label>
          <input type="text" placeholder="Enter your code" name="code" maxLength="6" />

          <Link to="/Access/Verifyemail" className="link small">
            Resend Code
          </Link>

          <div id="btns">
            <HashLink to="/Access/Verifyemail">
              <BackButton />
            </HashLink>
            <button type="submit" className="btn primary">
              Verify Code
            </button>
          </div>
        </form>
      </fieldset>
    </div>
  );
}

export default VerifyCode;
