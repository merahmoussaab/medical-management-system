import React, { useState } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton, BackButton } from "../components/buttons";
import axios from "axios";
import "../main.css";
import "./feedback.css";


const criteriaLabels = [
  "Expérience",
  "Ponctualité",
  "Compétence",
  "Communication",
  "Professionnalisme",
  "Hygiène",
];

function StarRating({ value = 0, onChange }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "26px",
            padding: "4px",
          }}
        >
          <span style={{ color: star <= value ? "#f5b301" : "#cfcfcf" }}>
            {star <= value ? "★" : "☆"}
          </span>
        </button>
      ))}
    </div>
  );
}

function RateDoctor() {
  const { doctorId } = useParams();
  const [searchParams] = useSearchParams();
  const consultationId = searchParams.get("consultation");
  const navigate = useNavigate();

  const [ratings, setRatings] = useState({
    experience: 0,
    punctuality: 0,
    competence: 0,
    communication: 0,
    professionalism: 0,
    hygiene: 0,
    overall: 0,
    comment: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleStarChange = (field, value) => {
    setRatings((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (ratings.overall === 0) {
      alert("Veuillez donner une note globale ⭐");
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
      const res = await axios.post("http://localhost/Backend/patient/rateDoctor.php", {
        patient_id: user.user_id,
        doctor_id: parseInt(doctorId),
        consultation_id: parseInt(consultationId),
        experience: ratings.experience,
        punctuality: ratings.punctuality,
        competence: ratings.competence,
        communication: ratings.communication,
        professionalism: ratings.professionalism,
        hygiene: ratings.hygiene,
        overall: ratings.overall,
        comment: ratings.comment,
      });

      alert(res.data.success);
      navigate("/Patient/Consultation");
    } catch (err) {
      const msg = err.response?.data?.error || "Erreur lors de l'envoi de la notation";
      alert("Erreur : " + msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout role="patient">
      <Navbar title="Noter le Docteur" username="Patient" />

      <div className="dashboard-container feedback-container">
        <h2 className="page-title">Noter le Dr. ID {doctorId}</h2>
        <p style={{ textAlign: "center", marginBottom: "20px", color: "#666" }}>
          Consultation #{consultationId}
        </p>

        <form className="feedback-form" onSubmit={handleSubmit}>
          <h3 className="section-title">Rate experience </h3>

          <div className="criteria-grid">
            {criteriaLabels.map((label, index) => {
              const field = [
                "experience",
                "punctuality",
                "competence",
                "communication",
                "professionalism",
                "hygiene",
              ][index];
              return (
                <div key={index} className="criteria-item">
                  <label>{label}</label>
                  <StarRating
                    value={ratings[field]}
                    onChange={(val) => handleStarChange(field, val)}
                  />
                </div>
              );
            })}
          </div>

          <div className="form-group" style={{ marginTop: "30px" }}>
            <label>Note Globale *</label>
            <StarRating
              value={ratings.overall}
              onChange={(val) => handleStarChange("overall", val)}
            />
          </div>

          <div className="form-group">
            <label>Commentaire (facultatif)</label>
            <textarea
              rows="5"
              placeholder="Partagez plus de détails sur votre expérience..."
              value={ratings.comment}
              onChange={(e) => setRatings({ ...ratings, comment: e.target.value })}
            />
          </div>

          <div className="button-group" style={{ marginTop: "40px" }}>
            <BackButton onClick={() => navigate("/Patient/Consultation")} />
            <SaveButton type="submit" disabled={submitting}>
              {submitting ? "Envoi en cours... ⏳" : "Envoyer la notation"}
            </SaveButton>
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default RateDoctor;