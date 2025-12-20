import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import axios from "axios";
import "./login.css";

function Signup() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhoneNumber = (phone) => /^[0-9]{10,15}$/.test(phone);
  const validateName = (name) => /^[A-Za-z\s'-]+$/.test(name);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return; // Prevent double submission

    const form = e.target;
    const firstName = form.firstname.value.trim();
    const lastName = form.lastname.value.trim();
    const email = form.email.value.trim();
    const contactNumber = form.phonenumber.value.trim();
    const address = form.address.value.trim();
    const dob = form.birthdate.value; // Don't trim dates
    const password = form.password.value.trim();

    // Client-side validation
    if (!firstName || !lastName || !email || !contactNumber || !dob || !password) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!validateName(firstName) || !validateName(lastName)) {
      alert("Names can only contain letters, spaces, hyphens, or apostrophes.");
      return;
    }

    if (!validateEmail(email)) {
      alert("Please enter a valid email address!");
      return;
    }

    if (!validatePhoneNumber(contactNumber)) {
      alert("Please enter a valid phone number (10-15 digits).");
      return;
    }

    // Validate date is not in the future
    const selectedDate = new Date(dob);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to compare dates only

    if (selectedDate > today) {
      alert("Birthdate cannot be in the future!");
      return;
    }

    setIsSubmitting(true);

    try {
      console.log("=== SIGNUP REQUEST ===");
      console.log("Sending data:", {
        first_name: firstName,
        last_name: lastName,
        email: email,
        contact_number: contactNumber,
        address: address || "(empty)",
        dob: dob,
        password: "****" // Don't log actual password
      });

      const response = await axios.post(
        "http://localhost/Backend/Home/API/signup.php",
        {
          first_name: firstName,
          last_name: lastName,
          email: email,
          contact_number: contactNumber,
          address: address,
          dob: dob,
          password: password
        },
        {
          headers: {
            'Content-Type': 'application/json'
          },
          timeout: 10000 // 10 second timeout
        }
      );

      console.log("=== SIGNUP RESPONSE ===");
      console.log("Status:", response.status);
      console.log("Data:", response.data);

      if (response.data.success) {
        alert("Account created successfully!");

        // Route based on email prefix
        const emailPrefix = email.toLowerCase().split("@")[0];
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
        alert(response.data.error || "Registration failed.");
      }
    } catch (error) {
      console.error("=== SIGNUP ERROR ===");
      console.error("Full error:", error);

      if (error.response) {
        // Server responded with an error status
        console.error("Response status:", error.response.status);
        console.error("Response data:", error.response.data);
        console.error("Response headers:", error.response.headers);

        const errorMessage = error.response.data.error ||
          error.response.data.message ||
          "Registration failed. Please try again.";
        alert(errorMessage);
      } else if (error.request) {
        // Request was made but no response received
        console.error("No response received");
        console.error("Request:", error.request);
        alert("No response from server. Please check:\n1. Is Apache/XAMPP running?\n2. Is the backend URL correct?");
      } else {
        // Something else happened
        console.error("Error message:", error.message);
        alert("An error occurred: " + error.message);
      }
    } finally {
      setIsSubmitting(false);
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
            <input
              type="text"
              name="firstname"
              placeholder="Enter first name"
              required
              disabled={isSubmitting}
            />
          </div>

          <div id="grp">
            <label>Last Name *</label>
            <input
              type="text"
              name="lastname"
              placeholder="Enter last name"
              required
              disabled={isSubmitting}
            />
          </div>

          <div id="grp">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              required
              disabled={isSubmitting}
            />
          </div>

          <div id="grp">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phonenumber"
              placeholder="Enter phone number (10-15 digits)"
              required
              pattern="[0-9]{10,15}"
              disabled={isSubmitting}
            />
          </div>

          <div id="grp">
            <label>Address</label>
            <input
              type="text"
              name="address"
              placeholder="Enter address (optional)"
              disabled={isSubmitting}
            />
          </div>

          <div id="grp">
            <label>Birthdate *</label>
            <input
              type="date"
              name="birthdate"
              required
              max={new Date().toISOString().split('T')[0]}
              disabled={isSubmitting}
            />
          </div>

          <div id="grp">
            <label>Password *</label>
            <input
              type="password"
              name="password"
              placeholder="Create password (min 6 characters)"
              required
              minLength="6"
              disabled={isSubmitting}
            />
          </div>

          <div id="btn">
            <HashLink to="/">
              <BackButton />
            </HashLink>
            <button
              type="submit"
              className="save-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing up..." : "Sign up"}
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