import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "./login.css"; 

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }

    const emailPrefix = email.toLowerCase().split("@")[0];
    
    if (emailPrefix.startsWith("superad")){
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
    
  };
  
  
  return (
    <div className="modify-container">
      <div className="main">
        <h2 id="modifytitle">Login</h2>

        <form id="modifyform" onSubmit={handleSubmit}>
          <div id="grp">
            <label>Email *</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div id="grp">
            <label>Password *</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div id="btn">
            <HashLink to="/"><BackButton id="bck" /></HashLink>
            <button type="submit" className="save-btn">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;