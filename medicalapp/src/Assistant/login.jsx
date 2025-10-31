import React, { useState } from "react";
import "./login.css";
import { useNavigate } from "react-router-dom";

export default function AssistantLogin() {
  const [step, setStep] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const navigate = useNavigate();

  // --- LOGIN ---
  const handleLogin = (e) => {
    e.preventDefault();
    const isEmailValid = email.includes("@");
    if (!name || !email || !loginPassword) return alert("Please fill all fields.");
    if (!isEmailValid) return alert("Invalid email.");
    // on successful login navigate to assistant dashboard
    navigate('/assistant/dashboard');
  };

  // --- FORGOT PASSWORD FLOW ---
  const handleForgotPassword = () => setStep("email");

  const handleSendEmail = (e) => {
    e.preventDefault();
    const isEmailValid = email.includes("@");
    if (!email) return alert("Enter your email.");
    if (!isEmailValid) return alert("Invalid email.");
    alert("Verification code sent (use 1234).");
    setStep("code");
  };

  const handleCheckCode = (e) => {
    e.preventDefault();
    if (code !== "1234") return alert("Invalid code. Try 1234.");
    alert("Code verified!");
    setStep("reset");
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    const isMatch = password === confirm;
    if (!password || !confirm) return alert("Fill both fields.");
    if (password.length < 6) return alert("Password too short.");
    if (!isMatch) return alert("Passwords do not match.");
    alert("Password reset successful!");
    setStep("login");
  };

  return (
    <div className="login-page">
      <h1 className="title">
        <span className="emoji">🏥</span> Medicalapp
      </h1>

      {step === "login" && (
        <fieldset>
          <legend>Assistant Login</legend>
          <form onSubmit={handleLogin}>
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
            />

            <div className="btn-row">
              <button
                type="button"
                className="btn forgot"
                onClick={handleForgotPassword}
              >
                Forgot Password
              </button>
              <button type="submit" className="btn login">
                Login
              </button>
            </div>
          </form>
        </fieldset>
      )}

      {step === "email" && (
        <fieldset>
          <legend>Reset Password</legend>
          <form onSubmit={handleSendEmail}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="btn-row">
              <button
                type="button"
                className="btn back"
                onClick={() => setStep("login")}
              >
                Back
              </button>
              <button type="submit" className="btn login">
                Next
              </button>
            </div>
          </form>
        </fieldset>
      )}

      {step === "code" && (
        <fieldset>
          <legend>Verification</legend>
          <form onSubmit={handleCheckCode}>
            <label>Verification Code</label>
            <input
              type="text"
              placeholder="Enter verification code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <div className="btn-row">
              <button
                type="button"
                className="btn back"
                onClick={() => setStep("email")}
              >
                Back
              </button>
              <button type="submit" className="btn login">
                Verify
              </button>
            </div>
          </form>
        </fieldset>
      )}

      {step === "reset" && (
        <fieldset>
          <legend>New Password</legend>
          <form onSubmit={handleResetPassword}>
            <label>New Password</label>
            <input
              type="password"
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />

            <div className="btn-row">
              <button
                type="button"
                className="btn back"
                onClick={() => setStep("code")}
              >
                Back
              </button>
              <button type="submit" className="btn login">
                Submit
              </button>
            </div>
          </form>
        </fieldset>
      )}
    </div>
  );
}

