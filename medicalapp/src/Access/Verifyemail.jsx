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
    const form = e.target;
    const email = form.email.value.trim();

    if (!email) return alert("Please enter your email");

    setLoading(true);

    try {
      // Use full localhost path or proxy
      const response = await axios.post(
        "http://127.0.0.1/Backend/Home/Passwordreset/verifyemail.php",
        { email }
      );

      const data = response.data;

      if (data.success) {
        alert("Verification code sent to your email");
        navigate("/Access/Verifycode", { state: { email, user_id: data.user_id } });
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forget-page">
      <fieldset>
        <h2 className="title">Verify Your Email</h2>
        <p className="text">
          Enter your registered email address to receive a verification code.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Email *</label>
          <input type="email" name="email" placeholder="Enter your email" />

          <div id="btns">
            <Link to="/Access/Login">
              <BackButton />
            </Link>

            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? "Sending..." : "Send Verification Code"}
            </button>
          </div>
        </form>
      </fieldset>
    </div>
  );
}

export default Verifyemail;
