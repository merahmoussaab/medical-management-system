import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link"; 
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton, BackButton } from "../components/buttons";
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
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onChange && onChange(i);
        }}
        style={{
          cursor: "pointer",
          background: "transparent",
          border: "none",
          padding: "2px 4px",
          fontSize: "22px",
        }}
      >
        <span style={{ color: filled ? "#f5b301" : "#cfcfcf", fontSize: "22px" }}>
          {filled ? "★" : "☆"}
        </span>
      </button>
    );
  }
  return <div className="star-rating">{stars}</div>;
}

function RateDoctor() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  
  
  const [form, setForm] = useState({
    criteria: Array(criteriaLabels.length).fill(0),
    overall: 0,
    recommend: 0,
    comments: "",
  });

  useEffect(() => {
   
    const stored = JSON.parse(localStorage.getItem("doctorRatings")) || {};
    if (stored[doctorId]) setForm(stored[doctorId]);
  }, [doctorId]);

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

  const handleSubmit = () => {
    const { criteria, overall, recommend, comments } = form;
    const hasAnyCriterion = Array.isArray(criteria) && criteria.some((c) => c > 0);

    if (overall === 0 || recommend === 0) {
      alert("Veuillez renseigner la satisfaction globale et la recommandation avant d'enregistrer.");
      return;
    }

    if (!hasAnyCriterion) {
      alert("Veuillez noter au moins un critère avant d'enregistrer.");
      return;
    }

    const stored = JSON.parse(localStorage.getItem("doctorRatings")) || {};
    stored[doctorId] = form;
    localStorage.setItem("doctorRatings", JSON.stringify(stored));

    alert("Votre évaluation a été envoyée avec succès !");
    navigate(`/patient/Consultation`);
  };

  const consultationId = "C101"; 

  return (
    <Layout role="patient">
      <Navbar title="Rate Doctor" username="Patient" />

      <div
        className="dashboard-container feedback-container"
        style={{ display: "flex", justifyContent: "center" }}
      >
        <div style={{ width: "100%", maxWidth: "800px" }}>
          <h2 className="page-title">Rate Doctor {doctorId}</h2>

          <form className="feedback-form">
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

            <h3 className="section-title">Overall Experience</h3>
            <div className="form-group">
              <label>Overall Satisfaction:</label>
              <StarRating
                value={form.overall}
                max={5}
                name="overall"
                onChange={(val) => handleStarChange("overall", val)}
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

            <div
              className="button-group"
              style={{ display: "flex", justifyContent: "space-between", marginTop: "25px" }}
            >
              <HashLink smooth to={`/Patient/ViewConsultation/${consultationId}`}>
                <BackButton />
              </HashLink>

              <SaveButton type="button" onClick={handleSubmit} />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default RateDoctor;
