import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton } from "../components/buttons";
import "../main.css";
import "../Doctor/managepatients.css";
import "./feedback.css";

const criteriaLabels = [
  "Experience",
  "Punctuality",
  "Competence",
  "Communication",
  "Professionalism",
  "Hygiene",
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
        style={{
          cursor: "pointer",
          background: "transparent",
          border: "none",
          padding: "2px 4px",
          fontSize: "22px",
        }}
      >
        <span style={{ color: filled ? "#f5b301" : "#cfcfcf" }}>
          {filled ? "★" : "☆"}
        </span>
      </button>
    );
  }
  return <div className="star-rating">{stars}</div>;
}

function RateDoctor() {
  const { doctorId } = useParams();

  const [form, setForm] = useState({
    criteria: Array(criteriaLabels.length).fill(0),
    overall: 0,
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

  const consultationId = "C101";
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const stored = JSON.parse(localStorage.getItem("doctorRatings")) || {};
    stored[doctorId] = form;
    localStorage.setItem("doctorRatings", JSON.stringify(stored));

    alert("Your rating has been submitted successfully!");
    navigate(`/Patient/Consultation`);
  };

  return (
    <Layout role="patient">
      <Navbar title="Rate Doctor" username="Patient" />

      <div
        className="dashboard-container feedback-container"
        style={{ display: "flex", justifyContent: "center" }}
      >
        <div style={{ width: "100%", maxWidth: "800px" }}>
          <h2 className="page-title">Rate Doctor {doctorId}</h2>

          <form className="feedback-form" onSubmit={handleSubmit}>
            <h3 className="section-title">Criteria of Doctor</h3>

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

            <div
              className="button-group"
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: "25px",
              }}
            >
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default RateDoctor;
