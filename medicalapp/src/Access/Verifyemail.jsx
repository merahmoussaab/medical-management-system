import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./forgetpass.css";
import { BackButton } from "../components/buttons";

function Verifyemail() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();

    if (!email) {
      alert("Please enter your email address.");
      return;
    }

    setLoading(true);

    try {
      // Use localhost to avoid 127.0.0.1 CORS conflicts
      const response = await axios.post(
        "http://localhost/Backend/Home/Passwordreset/verifyemail.php",
        { email },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true
        }
      );

      if (response.data.success) {
        alert("A verification code has been sent to your inbox.");
        // Passing state to the next page
        navigate("/Access/Verifycode", {
          state: {
            email: email,
            user_id: response.data.user_id
          }
        });
      } else {
        alert(response.data.message || "Failed to verify email.");
      }
    } catch (error) {
      console.error("Axios Error:", error);
      alert("Network Error: Could not connect to the server. Check your CORS settings.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forget-page">
      <fieldset>
        <h2 className="title">Reset Password</h2>
        <p className="text">Enter your email to receive a 6-digit verification code.</p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="example@mail.com"
            required
            disabled={loading}
          />

          <div id="btns">
            <Link to="/Access/Login">
              <BackButton />
            </Link>

            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? "Sending..." : "Send Code"}
            </button>
          </div>
        </form>
      </fieldset>
    </div>
  );
}

export default Verifyemail;