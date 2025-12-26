import React, { useState, useRef, useEffect } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";
import "../main.css";

axios.defaults.withCredentials = true;

function Dashboard() {
  const navigate = useNavigate();

  // States pour les données
  const [doctors, setDoctors] = useState([]);
  const [nextAppointment, setNextAppointment] = useState(null);
  const [loading, setLoading] = useState(true);

  // States pour filtres et UI
  const [search, setSearch] = useState("");
  const [primaryFilter, setPrimaryFilter] = useState("");
  const [secondaryFilters, setSecondaryFilters] = useState([]);
  const [sortMethod, setSortMethod] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const criteria = ["distance", "price", "reception", "place", "hygiene", "punctuality", "equipment", "competence"];
  const baseWeights = { distance: 3, price: 2, reception: 3, place: 2, hygiene: 4, punctuality: 5, equipment: 3, competence: 5 };

  // Chargement des données
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost/Backend/Patient/Dashboard.php");
        if (res.data.success) {
          // Transformer les données pour correspondre à la structure attendue par vos algos
          const formattedDoctors = res.data.doctors.map(doc => ({
            ...doc,
            ratings: {
              reception: parseFloat(doc.reception) || 0,
              place: parseFloat(doc.place) || 0,
              hygiene: parseFloat(doc.hygiene) || 0,
              punctuality: parseFloat(doc.punctuality) || 0,
              equipment: parseFloat(doc.equipment) || 0,
              competence: parseFloat(doc.competence) || 0,
            }
          }));
          setDoctors(formattedDoctors);
          setNextAppointment(res.data.nextAppointment);
        }
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // --- LOGIQUE ALGORITHMIQUE (WSM & TOPSIS) ---
  const normalizedWeights = () => {
    const total = secondaryFilters.reduce((s, c) => s + baseWeights[c], 0);
    return secondaryFilters.reduce((acc, c) => {
      acc[c] = baseWeights[c] / (total || 1);
      return acc;
    }, {});
  };

  const valueOf = (doc, c) => (c === "distance" || c === "price" ? doc[c] : doc.ratings[c]);

  const normalize = (v, min, max, cost) => 
    max === min ? 1 : cost ? (max - v) / (max - min) : (v - min) / (max - min);

  const wsmScore = (doc) => {
    const w = normalizedWeights();
    let score = 0;
    secondaryFilters.forEach(c => {
      const values = doctors.map(d => valueOf(d, c));
      score += normalize(valueOf(doc, c), Math.min(...values), Math.max(...values), c === "distance" || c === "price") * w[c];
    });
    return score;
  };

  const topsisScore = (doc) => {
    const w = normalizedWeights();
    const matrix = doctors.map(d => secondaryFilters.map(c => valueOf(d, c)));
    const denom = secondaryFilters.map((_, j) => Math.sqrt(matrix.reduce((s, r) => s + r[j] ** 2, 0)) || 1);
    const weighted = matrix.map(r => r.map((v, j) => (v / denom[j]) * w[secondaryFilters[j]]));
    
    const ideal = secondaryFilters.map((c, j) => (c === "distance" || c === "price" ? Math.min(...weighted.map(r => r[j])) : Math.max(...weighted.map(r => r[j]))));
    const negative = secondaryFilters.map((c, j) => (c === "distance" || c === "price" ? Math.max(...weighted.map(r => r[j])) : Math.min(...weighted.map(r => r[j]))));
    
    const i = doctors.indexOf(doc);
    const dPlus = Math.sqrt(weighted[i].reduce((s, v, j) => s + (v - ideal[j]) ** 2, 0));
    const dMinus = Math.sqrt(weighted[i].reduce((s, v, j) => s + (v - negative[j]) ** 2, 0));
    return dMinus / ((dPlus + dMinus) || 1);
  };

  // --- FILTRAGE ET TRI ---
  const specialities = [...new Set(doctors.map(d => d.speciality))];

  const filteredDoctors = doctors
    .filter(d => !search || d.name.toLowerCase().includes(search.toLowerCase()) || d.speciality.toLowerCase().includes(search.toLowerCase()))
    .filter(d => !primaryFilter || d.speciality === primaryFilter)
    .sort((a, b) => {
      if (sortMethod === "WSM") return wsmScore(b) - wsmScore(a);
      if (sortMethod === "TOPSIS") return topsisScore(b) - topsisScore(a);
      return 0;
    });

  if (loading) return <Layout role="patient"><div className="loader">Loading Dashboard...</div></Layout>;

  return (
    <Layout role="patient">
      <Navbar title="Patient Dashboard" username="Walid Rez" />
      <div className="patient-dashboard">
        <h2 className="page-title">Welcome back</h2>

        <div className="dashboard-grid">
          <div className="card appointment-card">
            <h3>Next Appointment</h3>
            {nextAppointment ? (
              <>
                <p><strong>Doctor:</strong> {nextAppointment.fullname}</p>
                <p><strong>Date:</strong> {nextAppointment.appointment_date} — {nextAppointment.appointment_time}</p>
              </>
            ) : <p>No upcoming appointments</p>}
          </div>
          <div className="card help-card">
            <h3>Need Help?</h3>
            <p>Our assistants are ready to help you.</p>
            <button className="view-btn" onClick={() => navigate("/Patient/ContactAssistant")}>Contact Assistant</button>
          </div>
        </div>

        {/* --- Section Filtres (Code existant identique) --- */}
        <div className="search-box">
            <input 
                type="text" 
                placeholder="Search doctor..." 
                className="search-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
          <select className="filter-select" value={primaryFilter} onChange={e => setPrimaryFilter(e.target.value)}>
            <option value="">All Specialities</option>
            {specialities.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {/* Multi-select dropdown ici... */}
        </div>

        <div className="decision-buttons">
          <button className={`decision-btn ${sortMethod === "WSM" ? "active" : ""}`} onClick={() => setSortMethod("WSM")}>WSM</button>
          <button className={`decision-btn ${sortMethod === "TOPSIS" ? "active" : ""}`} onClick={() => setSortMethod("TOPSIS")}>TOPSIS</button>
          <button className="decision-btn clear" onClick={() => {setSortMethod(null); setSecondaryFilters([]);}}>Clear</button>
        </div>

        <div className="doctors-grid">
          {filteredDoctors.map((d, i) => (
            <div key={i} className="doctor-card">
              <h3>{d.name}</h3>
              <p><strong>Speciality:</strong> {d.speciality}</p>
              <p><strong>Cabinet:</strong> {d.cabinet}</p>
              <p><strong>Distance:</strong> {d.distance} km</p>
              <p><strong>Price:</strong> {d.price} DA</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;