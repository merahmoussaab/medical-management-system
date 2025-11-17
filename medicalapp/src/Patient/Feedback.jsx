import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "../Doctor/managepatients.css";
import "./feedback.css";


const criteriaLabels = [
  "Cost / Fees",
  "Experience",
  "Equipment",
  "Reception",
  "Punctuality",
  "Hygiene",
  "Competence",
];

function StarRating({ value = 0, max = 5, onChange, name, index }) {
  const stars = [];
  for (let i = 1; i <= max; i++) {
    const filled = i <= value;
    stars.push(
      <button
        key={i}
        type="button"
        aria-label={`${name || "rating"}-${index ?? ""}-star-${i}`}
        onClick={() => onChange && onChange(i)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onChange && onChange(i);
        }}
        style={{
          cursor: "pointer",
          background: "transparent",
          border: "none",
          padding: "2px 4px",
          fontSize: "22px",
          lineHeight: 1,
        }}
      >
        <span
          style={{
            color: filled ? "#f5b301" : "#cfcfcf",
            fontSize: "22px",
          }}
        >
          {filled ? "★" : "☆"}
        </span>
      </button>
    );
  }
  return <div className="star-rating">{stars}</div>;
}

function Feedback() {
  const [form, setForm] = useState({
    doctor: "",
    speciality: "",
    criteria: Array(criteriaLabels.length).fill(3),
    satisfaction: 5,
    recommend: 5,
    comments: "",
  });

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleStarChange = (field, val, idx = null) => {
    if (field === "criteria") {
      setForm((prev) => {
        const newCriteria = [...prev.criteria];
        newCriteria[idx] = val;
        return { ...prev, criteria: newCriteria };
      });
    } else {
      setForm((prev) => ({ ...prev, [field]: val }));
    }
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
            <select name="doctor" value={form.doctor} onChange={handleInputChange} required>
              <option value="">-- Choose Doctor --</option>
              <option value="Dr. Ahmed">Dr. Ahmed / Cardiology</option>
              <option value="Dr. Yasmine">Dr. Yasmine / ORL</option>
              <option value="Dr. Walid">Dr. Walid / Dentist</option>
            </select>
          </div>

          <h3 className="section-title">Criteria of Choice</h3>
          <div className="criteria-grid">
            {criteriaLabels.map((label, index) => (
              <div key={index} className="criteria-item">
                <label>{label}</label>
                <StarRating
                  value={form.criteria[index]}
                  max={5}
                  name="criteria"
                  index={index}
                  onChange={(val) => handleStarChange("criteria", val, index)}
                />
              </div>
            ))}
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
            <StarRating
              value={form.satisfaction}
              max={5}
              name="satisfaction"
              onChange={(val) => handleStarChange("satisfaction", val)}
            />
          </div>
            
          <div className="form-group">
            <label>Would you recommend this doctor?</label>
            <StarRating
              value={form.recommend}
              max={5}
              name="recommend"
              onChange={(val) => handleStarChange("recommend", val)}
            />
          </div>
            
          <div className="form-group">
            <label>Additional Comments:</label>
            <textarea
              rows="5"
              placeholder="Write your feedback or suggestions..."
              name="comments"
              value={form.comments}
              onChange={handleInputChange}
            ></textarea>
          </div>
            
          <div className="button-group">
            <HashLink to="/Patient/Dashboard">
              <BackButton />
            </HashLink>
            <SaveButton type="submit" />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default Feedback;