import React from "react";
import "./navbar.css";
import logo from "../assets/image.png"; 

function Navbar({ title, username }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="Hospital Logo" className="navbar-logo" />
        <span className="navbar-name">Medicare Hospital</span>
      </div>

      <div className="navbar-center">
        <h1 className="navbar-title">{title}</h1>
      </div>

      <div className="navbar-right">
        <div className="navbar-user">
          <span className="user-name">{username}</span>
          <img
            src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
            alt="User"
            className="user-avatar"
          />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

