import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Login validation and submission
  function login() {
    if (!name || !email || !loginPassword) {
      alert("Please fill in all fields");
      return;
    }
    if (!email.includes("@")) {
      alert("Please enter a valid email address");
      return;
    }

    // For demo, accept test credentials
    if (email === "super@doctor.com" && loginPassword === "super123") {
      alert("Welcome Super Doctor " + name + "!");
      navigate("/doctor/dashboard"); // 👈 redirects here after login
    } else {
      alert("Invalid credentials. Use: super@doctor.com / super123");
    }
  }

  function sendEmail() {
    if (!email) return alert("Enter your email");
    if (!email.includes("@")) {
      alert("Please enter a valid email address");
      return;
    }
    alert("Verification email sent!");
    setStep("code");
  }

  function checkCode() {
    if (code === "1234") {
      alert("Code correct!");
      setStep("reset");
    } else {
      alert("Wrong code! Try 1234");
    }
  }

  function resetPassword() {
    if (!password || !confirm) {
      alert("Please fill in both password fields");
      return;
    }
    if (password.length < 6) {
      alert("Password must be at least 6 characters long");
      return;
    }
    if (password !== confirm) {
      alert("Passwords don't match!");
      return;
    }
    alert("Password reset successful!");
    setStep("login");
    setPassword("");
    setConfirm("");
  }

  return (
    <div className="page">
      {/* LOGIN */}
      {step === "login" && (
        <div className="card">
          <h3>Login</h3>
          <input 
            type="text" 
            placeholder="Name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" 
            placeholder="Password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
          />
          <button className="login" onClick={login}>
            Login
          </button>
          <button className="forgot" onClick={() => setStep("email")}>
            Forgot password?
          </button>
        </div>
      )}

      {/* EMAIL */}
      {step === "email" && (
        <div className="card small">
          <h4>Enter your email</h4>
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="row">
            <button className="back" onClick={() => setStep("login")}>
              Back
            </button>
            <button className="submit" onClick={sendEmail}>
              Send
            </button>
          </div>
        </div>
      )}

      {/* CODE */}
      {step === "code" && (
        <div className="card small">
          <h4>Enter Code</h4>
          <input
            type="text"
            placeholder="Verification code"
            onChange={(e) => setCode(e.target.value)}
          />
          <div className="row">
            <button className="back" onClick={() => setStep("email")}>
              Back
            </button>
            <button className="submit" onClick={checkCode}>
              Submit
            </button>
          </div>
        </div>
      )}

      {/* RESET */}
      {step === "reset" && (
        <div className="card small">
          <h4>Reset Password</h4>
          <input
            type="password"
            placeholder="New password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirm password"
            onChange={(e) => setConfirm(e.target.value)}
          />
          <div className="row">
            <button className="back" onClick={() => setStep("code")}>
              Back
            </button>
            <button className="submit" onClick={resetPassword}>
              Submit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
