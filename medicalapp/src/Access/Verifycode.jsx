import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import "./forgetpass.css";

function VerifyCode() {
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.trim() === "") return alert("Please enter the verification code");
    alert("Code verified successfully!");
    navigate("/Access/Resetpass");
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
          <input
            type="text"
            placeholder="Enter your code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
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
