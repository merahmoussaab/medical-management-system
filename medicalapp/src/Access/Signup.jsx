import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // Added icons
import axios from "axios";
import "./login.css";

function Signup() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // Visibility toggle state

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const form = e.target;
    const formData = {
      first_name: form.firstname.value.trim(),
      last_name: form.lastname.value.trim(),
      email: form.email.value.trim(),
      contact_number: form.phonenumber.value.trim(),
      address: form.address.value.trim(),
      dob: form.birthdate.value,
      password: form.password.value.trim()
    };

    if (formData.password.length < 6) {
      return alert("Password must be at least 6 characters.");
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post(
        "http://localhost/Backend/Home/API/signup.php",
        formData
      );

      if (response.data.success) {
        alert("Account created successfully! Welcome.");
        navigate("/Patient/Dashboard");
      } else {
        alert(response.data.error || "Registration failed.");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Network error. Is the backend server running?");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modify-container">
      <div className="main">
        <h2 id="modifytitle">Create Your Account</h2>
        <p className="txt">Join our medical community to manage your appointments.</p>

        <form id="modifyform" onSubmit={handleSubmit}>
          <div className="form-row" style={{ display: 'flex', gap: '10px' }}>
            <div id="grp" style={{ flex: 1 }}>
              <label>First Name *</label>
              <input type="text" name="firstname" placeholder="John" required disabled={isSubmitting} />
            </div>
            <div id="grp" style={{ flex: 1 }}>
              <label>Last Name *</label>
              <input type="text" name="lastname" placeholder="Doe" required disabled={isSubmitting} />
            </div>
          </div>

          <div id="grp">
            <label>Email Address *</label>
            <input type="email" name="email" placeholder="email@example.com" required disabled={isSubmitting} />
          </div>

          <div id="grp">
            <label>Phone Number *</label>
            <input type="tel" name="phonenumber" placeholder="10-15 digits" required disabled={isSubmitting} />
          </div>

          <div id="grp">
            <label>Physical Address</label>
            <input type="text" name="address" placeholder="Street, City, Country" disabled={isSubmitting} />
          </div>

          <div id="grp">
            <label>Birthdate *</label>
            <input type="date" name="birthdate" required max={new Date().toISOString().split('T')[0]} disabled={isSubmitting} />
          </div>

          <div id="grp">
            <label>Password *</label>
            {/* Password Wrapper with Eye Icon */}
            <div className="password-input-wrapper" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Min. 6 characters"
                required
                minLength="6"
                disabled={isSubmitting}
                style={{ width: '100%' }}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '15px', cursor: 'pointer', color: '#666' }}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          <div id="btn">
            <HashLink to="/"><BackButton /></HashLink>
            <button type="submit" className="save-btn" disabled={isSubmitting}>
              {isSubmitting ? "Processing..." : "Register Now"}
            </button>
          </div>
        </form>

        <p className="signup-footer">
          Already have an account? <HashLink to="/Access/Login" className="link">Login here</HashLink>
        </p>
      </div>
    </div>
  );
}

export default Signup;