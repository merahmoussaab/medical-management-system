import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../main.css";
import "./feedback.css";

const criteriaLabels = ["Équipement", "Accueil", "Ponctualité", "Hygiène", "Compétence", "Disponibilité", "Lieu / Ambiance"];
const criteriaKeys = ["equipment", "reception", "punctuality", "hygiene", "competence", "disponibility", "place"];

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
  const navigate = useNavigate();
  // Initialisation : tous les critères à 0 (aucune étoile cochée)
  const [criteria, setCriteria] = useState(
    criteriaKeys.reduce((acc, key) => ({ ...acc, [key]: 0 }), {})
  );
  const [submitting, setSubmitting] = useState(false);

  const handleCriteriaChange = (key, value) => {
    setCriteria((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    if (!user || !user.user_id) {
      alert("Erreur : Utilisateur non connecté.");
      navigate("/Access/Login");
      return;
    }

    try {
      const res = await axios.post("http://localhost/Backend/patient/Feedback.php", {
        patient_id: user.user_id,
        criteria: criteria // Envoie les scores (0 si non cochés)
      }, { withCredentials: true });

      if (res.data.success) {
        alert("Votre évaluation a été enregistrée.");
        navigate("/Patient/Dashboard");
      } else {
        alert("Erreur serveur : " + res.data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Impossible d'envoyer le feedback pour le moment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout role="patient">
      <Navbar title="Patient Feedback" username="Walid" />
      <div className="dashboard-container feedback-container">
        <h2 className="page-title">Évaluation de votre expérience</h2>
        <form className="feedback-form" onSubmit={handleSubmit}>
          
          <h3 className="section-title">Critères de satisfaction</h3>
          <p className="section-subtitle">Vous pouvez noter les critères de votre choix (optionnel) :</p>
          
          <div className="criteria-grid">
            {criteriaKeys.map((key, index) => (
              <div key={key} className="criteria-item">
                <label>{criteriaLabels[index]}</label>
                <StarRating
                  value={criteria[key]} 
                  onChange={(val) => handleCriteriaChange(key, val)}
                />
              </div>
            ))}
          </div>

          <div className="button-group" style={{ marginTop: "30px" }}>
            <HashLink to="/Patient/Dashboard"><BackButton /></HashLink>
            <SaveButton type="submit" disabled={submitting} label={submitting ? "Envoi..." : "Enregistrer"} />
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default Feedback;