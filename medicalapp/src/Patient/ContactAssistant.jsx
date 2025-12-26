import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import axios from "axios";
import "../main.css";

function ContactAssistant() {
  const [assistants, setAssistants] = useState([]);
  const [loading, setLoading] = useState(true);
  // On garde l'état error pour la logique, mais on ne l'affichera plus en rouge
  const [error, setError] = useState(false); 

  const fetchAssistants = async () => {
    try {
      setLoading(true);
      setError(false);

      const res = await axios.get("http://localhost/Backend/patient/ContactAssistants.php", {
        withCredentials: true 
      });

      if (Array.isArray(res.data)) {
        setAssistants(res.data);
      } else {
        setError(true);
      }
    } catch (err) {
      console.error("Erreur de chargement silencieuse");
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssistants();
  }, []);

  return (
    <Layout role="patient">
      <Navbar title="Contact Assistants" username="Walid" />
      
      <div className="dashboard-container">
        <h2 className="page-title">Nos Assistants Médicaux</h2>

        <div className="assistant-content" style={{ marginTop: "20px" }}>
          {loading ? (
            <div className="loading">Chargement...</div>
          ) : assistants.length === 0 ? (
            /* Si erreur ou liste vide, on affiche juste ce message neutre */
            <p>Aucun assistant n'est disponible pour le moment.</p>
          ) : (
            <div className="assistants-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
              {assistants.map((ast) => (
                <div key={ast.user_id} className="assistant-card" style={{
                  padding: "20px",
                  borderRadius: "10px",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                  backgroundColor: "white"
                }}>
                  <h3>{ast.nom} {ast.prenom}</h3>
                  <p>📧 {ast.email}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="button-group" style={{ marginTop: "30px" }}>
          <HashLink to="/Patient/Dashboard">
            <BackButton />
          </HashLink>
        </div>
      </div>
    </Layout>
  );
}

export default ContactAssistant;