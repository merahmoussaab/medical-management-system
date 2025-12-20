import React from "react";
import { useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import axios from "axios";
import "./login.css";

function Signup() {
  const navigate = useNavigate();

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhoneNumber = (phone) => /^[0-9]{10,15}$/.test(phone);
  const validateName = (name) => /^[A-Za-z\s'-]+$/.test(name);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const Firstname = form.firstname.value.trim();
    const Lastname = form.lastname.value.trim();
    const Email = form.email.value.trim();
    const PhoneNumber = form.phonenumber.value.trim();
    const Address = form.address.value.trim();
    const Birthdate = form.birthdate.value.trim();
    const Password = form.password.value.trim();

    // Validation
    if (!Firstname || !Lastname || !Email || !PhoneNumber || !Birthdate || !Password) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!validateName(Firstname) || !validateName(Lastname)) {
      alert("Names can only contain letters, spaces, hyphens, or apostrophes.");
      return;
    }

    if (!validateEmail(Email)) {
      alert("Please enter a valid email address!");
      return;
    }

    if (!validatePhoneNumber(PhoneNumber)) {
      alert("Please enter a valid phone number (10-15 digits).");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost/Backend/Home/API/signup.php",
        {
          firstname: Firstname,
          lastname: Lastname,
          email: Email,
          phonenumber: PhoneNumber,
          address: Address,
          birthdate: Birthdate,
          password: Password
        },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      const data = response.data;

      if (data.status === true) {
        alert("Account created successfully!");

        // Route based on email prefix
        const emailPrefix = Email.toLowerCase().split("@")[0];
        if (emailPrefix.startsWith("superad")) {
          navigate("/super-admin");
        } else if (emailPrefix.startsWith("superdoc")) {
          navigate("/SuperDoctor/Dashboard");
        } else if (emailPrefix.startsWith("doc")) {
          navigate("/Doctor/Dashboard");
        } else if (emailPrefix.startsWith("assist")) {
          navigate("/Assistant/Dashboard");
        } else {
          navigate("/Patient/Dashboard");
        }
      } else {
        alert(data.message || "Registration failed.");
      }
    } catch (error) {
      console.error("Error connecting to API:", error);

      if (error.response) {
        // Server responded with error
        console.error("Response data:", error.response.data);
        console.error("Response status:", error.response.status);
        alert(error.response.data.message || "Registration failed. Please try again.");
      } else if (error.request) {
        // Request made but no response
        console.error("No response received:", error.request);
        alert("No response from server. Please check if the backend is running.");
      } else {
        // Something else happened
        console.error("Error:", error.message);
        alert("An error occurred while registering. Please try again.");
      }
    }
  };

  return (
    <div className="modify-container">
      <div className="main">
        <h2 id="modifytitle">Create Your Account</h2>
        <p className="txt">
          Join our medical community and access your dashboard instantly.
        </p>

        <form id="modifyform" method="POST" onSubmit={handleSubmit}>
          <div id="grp">
            <label>First Name *</label>
            <input type="text" name="firstname" placeholder="Enter first name" required />
          </div>

          <div id="grp">
            <label>Last Name *</label>
            <input type="text" name="lastname" placeholder="Enter last name" required />
          </div>

          <div id="grp">
            <label>Email *</label>
            <input type="email" name="email" placeholder="Enter email address" required />
          </div>

          <div id="grp">
            <label>Phone Number *</label>
            <input type="tel" name="phonenumber" placeholder="Enter phone number" required />
          </div>

          <div id="grp">
            <label>Address</label>
            <input type="text" name="address" placeholder="Enter address (optional)" />
          </div>

          <div id="grp">
            <label>Birthdate *</label>
            <input type="date" name="birthdate" required />
          </div>

          <div id="grp">
            <label>Password *</label>
            <input type="password" name="password" placeholder="Create password" required />
          </div>

          <div id="btn">
            <HashLink to="/">
              <BackButton />
            </HashLink>
            <button type="submit" className="save-btn">
              Sign up
            </button>
          </div>
        </form>

        <p className="signup-footer">
          Already have an account?{" "}
          <HashLink to="/Access/Login" className="link">
            Login here
          </HashLink>
        </p>
      </div>
    </div>
  );
}

export default Signup;