import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    code: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const validateEmail = (email) => {
    return email.includes("@") || "Invalid email";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password, code, confirmPassword } = formData;

    const actions = {
      login: () => {
        if (!name || !email || !password) return alert("Please fill all fields.");
        if (!validateEmail(email)) return alert("Invalid email.");
        navigate('/SuperDoctor/Dashboard');
      },
      email: () => {
        if (!email) return alert("Enter your email.");
        if (!validateEmail(email)) return alert("Invalid email.");
        alert("Verification code sent (use 1234).");
        setStep("code");
      },
      code: () => {
        if (code !== "1234") return alert("Invalid code. Try 1234.");
        alert("Code verified!");
        setStep("reset");
      },
      reset: () => {
        if (!password || !confirmPassword) return alert("Fill both fields.");
        if (password.length < 6) return alert("Password too short.");
        if (password !== confirmPassword) return alert("Passwords do not match.");
        alert("Password reset successful!");
        setStep("login");
      }
    };

    actions[step]();
  };

  const formConfig = {
    login: {
      title: "Super Doctor Login",
      fields: [
        { name: "name", type: "text", label: "Name", placeholder: "Enter your name" },
        { name: "email", type: "email", label: "Email", placeholder: "Enter your email" },
        { name: "password", type: "password", label: "Password", placeholder: "Enter your password" }
      ],
      buttons: [
        { type: "button", className: "btn forgot", text: "Forgot Password", onClick: () => setStep("email") },
        { type: "submit", className: "btn login", text: "Login" }
      ]
    },
    email: {
      title: "Verification",
      fields: [
        { name: "email", type: "email", label: "Email", placeholder: "Enter your email" }
      ],
      buttons: [
        { type: "button", className: "btn back", text: "Back", onClick: () => setStep("login") },
        { type: "submit", className: "btn login", text: "Submit" }
      ]
    },
    code: {
      title: "Enter Code",
      fields: [
        { name: "code", type: "text", label: "Verification Code", placeholder: "Enter verification code" }
      ],
      buttons: [
        { type: "button", className: "btn back", text: "Back", onClick: () => setStep("email") },
        { type: "submit", className: "btn login", text: "Submit" }
      ]
    },
    reset: {
      title: "Reset Password",
      fields: [
        { name: "password", type: "password", label: "New Password", placeholder: "Enter new password" },
        { name: "confirmPassword", type: "password", label: "Confirm Password", placeholder: "Confirm password" }
      ],
      buttons: [
        { type: "button", className: "btn back", text: "Back", onClick: () => setStep("code") },
        { type: "submit", className: "btn login", text: "Submit" }
      ]
    }
  };

  const currentForm = formConfig[step];

  return (
    <div className="login-page">
      <h1 className="title">
        <span className="emoji">🏥</span> Medicalapp
      </h1>

      <fieldset>
        <legend>{currentForm.title}</legend>
        <form onSubmit={handleSubmit}>
          {currentForm.fields.map(field => (
            <React.Fragment key={field.name}>
              <label>{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                placeholder={field.placeholder}
                value={formData[field.name]}
                onChange={handleChange}
              />
            </React.Fragment>
          ))}

          <div className="btn-row">
            {currentForm.buttons.map((button, index) => (
              <button
                key={index}
                type={button.type}
                className={button.className}
                onClick={button.onClick}
              >
                {button.text}
              </button>
            ))}
          </div>

          {step === "login" && (
            <div className="back-container">
              <button
                type="button"
                className="btn back"
                onClick={() => navigate("../")}
              >
                Back
              </button>
            </div>
          )}
        </form>
      </fieldset>
    </div>
  );
}