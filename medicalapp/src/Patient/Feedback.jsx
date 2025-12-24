import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "../Doctor/managepatients.css";
import "./feedback.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const criteriaLabels = [
  "Équipement",
  "Accueil",
  "Ponctualité",
  "Hygiène",
  "Compétence",
  "Disponibilité",
  "Lieu / Ambiance",
];

const criteriaKeys = [
  "equipment",
  "reception",
  "punctuality",
  "hygiene",
  "competence",
  "disponibility",
  "place",
];

function StarRating({ value = 0, onChange }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          onClick={() => onChange(i)}
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "26px" }}
        >
          <span style={{ color: i <= value ? "#f5b301" : "#cfcfcf" }}>
            {i <= value ? "★" : "☆"}
          </span>
        </button>
      ))}
    </div>
  );
}

function Feedback() {
  const [criteria, setCriteria] = useState(
    criteriaKeys.reduce((acc, key) => ({ ...acc, [key]: 0 }), {})
  );
  const [satisfaction, setSatisfaction] = useState(0);
  const [comments, setComments] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleStarChange = (key, value) => {
    setCriteria((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (satisfaction === 0) {
      alert("Veuillez donner une note de satisfaction globale ⭐");
      return;
    }

    setSubmitting(true);

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.user_id) {
      alert("User not logged in");
      navigate("/Access/Login");
      return;
    }

    try {
      const res = await axios.post("http://localhost/Backend/patient/Feedback.php", {
        patient_id: user.user_id,
        subject: "General Feedback",
        message: comments || "Satisfaction: " + satisfaction + "/5",
      });

      alert(res.data.success);
      navigate("/Patient/Dashboard");
    } catch (err) {
      alert("Erreur : " + (err.response?.data?.error || "Échec de l'envoi"));
    } finally {
      setSubmitting(false);
    }
  };


  return (
    <Layout role="patient">
      <Navbar title="Patient Feedback" username="Walid" />
      <div className="dashboard-container feedback-container">
        <h2 className="page-title">Share Your Feedback</h2>
        <form className="feedback-form" onSubmit={handleSubmit}>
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
