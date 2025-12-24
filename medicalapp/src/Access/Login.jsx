import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import axios from "axios";

import "./login.css";

function Login() {
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    const form = e.target;
    const email = form.email.value.trim();
    const password = form.password.value.trim();

    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }

    if (!validateEmail(email)) {
      alert("Please enter a valid email address!");
      return;
    }

    try {
      const response = await axios.post("http://localhost/Backend/Home/API/login.php", { email, password });
      const data = response.data;

      if (data.success) {

        // Save user info for subsequent requests
        localStorage.setItem("user", JSON.stringify(data.user));

        const emailPrefix = email.toLowerCase().split("@")[0];

        if (emailPrefix.startsWith("superad")) {
          alert("Welcome Super Admin!");
          navigate("/super-admin");
        } else if (emailPrefix.startsWith("superdoc")) {
          alert("Welcome Super Doctor!");
          navigate("/SuperDoctor/Dashboard");
        } else if (emailPrefix.startsWith("doc")) {
          alert("Welcome Doctor!");
          navigate("/Doctor/Dashboard");
        } else if (emailPrefix.startsWith("assist")) {
          alert("Welcome Assistant!");
          navigate("/Assistant/Dashboard");
        } else {
          alert("Welcome Patient!");
          navigate("/Patient/Dashboard");
        }
      } else {

        alert(data.message || "User not found. Please register.");
      }
    } catch (error) {
      console.log(error);
      alert("Network error. Please try again.");
    }



  };

  return (
    <div className="login-page">
      <fieldset>
        <h2 id="modifytitle">Login To Your Account</h2>
        <form onSubmit={handleSubmit}>
          <label>Email *</label>
          <input
            type="email"
            placeholder="Enter your email"
            name="email"
          />

          <label>Password *</label>
          <input
            type="password"
            placeholder="Enter your password"
            name="password"
          />

          <div className="forgot-container">
            <HashLink to="/Access/Verifyemail" className="forgot-link">
              Forgot Password?
            </HashLink>
          </div>

          <div className="btn-row">
            <HashLink to="/">
              <BackButton />
            </HashLink>
            <button type="submit" className="btn login">
              Login
            </button>
          </div>
        </form>

        <p className="signup-footer">
          Don't have an account?{" "}
          <HashLink to="/Access/Signup" className="link">
            Signup here
          </HashLink>
        </p>
      </fieldset>
    </div>
  );
}

export default Login;
