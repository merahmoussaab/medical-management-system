import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // Import icons
import "./login.css";

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false); // Toggle state

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();

    if (!email || !password) return alert("Please fill all fields.");

    try {
      const response = await axios.post(
        "http://localhost/Backend/Home/API/login.php",
        { email, password },
        { withCredentials: true }
      );

      const data = response.data;

      if (data.success) {
        switch (data.role) {
          case 'admin':
            alert("Welcome Super Admin!");
            navigate("/super-admin");
            break;
          case 'super_doctor':
            alert("Welcome Super Doctor!");
            navigate("/SuperDoctor/Dashboard");
            break;
          case 'doctor':
            alert("Welcome Doctor!");
            navigate("/Doctor/Dashboard");
            break;
          case 'assistant':
            alert("Welcome Assistant!");
            navigate("/Assistant/Dashboard");
            break;
          case 'patient':
            alert("Welcome Patient!");
            navigate("/Patient/Dashboard");
            break;
          default:
            navigate("/");
        }
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Network error. Please try again.");
    }
  };

  return (
    <div className="login-page">
      <fieldset>
        <h2 id="modifytitle">Login To Your Account</h2>
        <form onSubmit={handleSubmit}>
          <label>Email *</label>
          <input type="email" placeholder="Enter your email" name="email" required />

          <label>Password *</label>
          {/* Wrapped in a container for positioning the eye icon */}
          <div className="password-input-wrapper" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              name="password"
              required
              style={{ width: '100%' }}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{ position: 'absolute', right: '15px', cursor: 'pointer', color: '#666' }}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div className="forgot-container">
            <HashLink to="/Access/Verifyemail" className="forgot-link">Forgot Password?</HashLink>
          </div>

          <div className="btn-row">
            <HashLink to="/"><BackButton /></HashLink>
            <button type="submit" className="btn login">Login</button>
          </div>
        </form>

        <p className="signup-footer">
          Don't have an account? <HashLink to="/Access/Signup" className="link">Signup here</HashLink>
        </p>
      </fieldset>
    </div>
  );
}

export default Login;