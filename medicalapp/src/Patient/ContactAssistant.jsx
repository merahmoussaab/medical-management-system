import React from "react";
import "./ContactAssistant.css";
import Sidebar from "../components/sidebar";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function ContactAssistant() {
  const [assistants, setAssistants] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAssistants = async () => {
      try {
        const res = await axios.get("http://localhost/Backend/patient/ContactAssistants.php");
        setAssistants(res.data.assistants);
      } catch (err) {
        alert("Erreur lors du chargement des assistants");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAssistants();
  }, []);
  return (
    <Layout role="patient">

      <Navbar title="Contact Assistant" username="Rezzoug Walid" />

      <div className="contact-page">
        <h1 className="title"> Contact Assistants</h1>
        <div className="assistant-list">
          {assistants.map((a) => (
            <div className="assistant-card" key={a.id}>
              <h3>{a.nom}</h3>
              <p><strong>Phone :</strong> {a.tel}</p>
              <p><strong>Email :</strong> <a href={`mailto:${a.email}`}>{a.email}</a></p>
              <p><strong>Speciality :</strong> {a.Specialite}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
export default ContactAssistant;


