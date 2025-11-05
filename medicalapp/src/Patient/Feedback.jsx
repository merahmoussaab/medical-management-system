import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "../Doctor/managepatients.css";
import "./feedback.css";

function Feedback() {
  const [form, setForm] = useState({
    doctor: "",
    speciality: "",
    satisfaction: 5,
    recommend: 5,
    comments: "",
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "range" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your feedback has been submitted.");
  };

  return (
    <Layout role="patient">
      <Navbar title="Patient Feedback" username="Walid" />
      <div className="dashboard-container feedback-container">
        <h2 className="page-title">Share Your Feedback</h2>
        <form className="feedback-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Your Doctor:</label>
            <select
              name="doctor"
              value={form.doctor}
              onChange={handleChange}
              required
            >
              <option value="">-- Choose Doctor --</option>
              <option value="Dr. Ahmed">Dr. Ahmed</option>
              <option value="Dr. Yasmine">Dr. Yasmine</option>
              <option value="Dr. Walid">Dr. Walid</option>
            </select>
          </div>

          <div className="form-group">
            <label>Doctor Speciality:</label>
            <input
              type="text"
              name="speciality"
              placeholder="Ex: Cardiologist, Dentist..."
              value={form.speciality}
              onChange={handleChange}
            />
          </div>

          <h3 className="section-title">Criteria of Choice</h3>
          <div className="criteria-grid">
            {[
              "Cost / Fees",
              "Distance / Location",
              "Experience",
              "Patients’ Opinions",
              "Equipment",
              "Reception",
              "Punctuality",
              "Hygiene",
              "Competence",
            ].map((label, index) => (
              <div key={index} className="criteria-item">
                <label>{label}</label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  name={`criteria-${index}`}
                  value={form[`criteria-${index}`] || 3}
                  onChange={handleChange}
                />
              </div>
            ))}
          </div>

          <h3 className="section-title">Search Preferences</h3>
          <div className="form-group">
            <label>Speciality Searched:</label>
            <input type="text" placeholder="Ex: General Practitioner..." />
          </div>

          <div className="form-group">
            <label>Availability:</label>
            <select>
              <option>Anytime</option>
              <option>Day Only</option>
              <option>Night</option>
              <option>Weekend</option>
            </select>
          </div>

          <h3 className="section-title">Overall Experience</h3>
          <div className="form-group">
            <label>Overall Satisfaction:</label>
            <input
              type="range"
              min="1"
              max="10"
              name="satisfaction"
              value={form.satisfaction}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Would you recommend this doctor?</label>
            <input
              type="range"
              min="1"
              max="10"
              name="recommend"
              value={form.recommend}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Additional Comments:</label>
            <textarea
              rows="5"
              placeholder="Write your feedback or suggestions..."
              name="comments"
              value={form.comments}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="button-group">
            <HashLink to="/Patient/Dashboard">
              <BackButton />
            </HashLink>
            <SaveButton />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default Feedback;
