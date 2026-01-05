import React, { useState, useEffect, useMemo } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import axios from "axios";
import "./Dashboard.css";
import "../main.css";

axios.defaults.withCredentials = true;

function Dashboard() {

  // ===================== STATES =====================
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filtres
  const [primaryFilter, setPrimaryFilter] = useState("");
  const [secondaryFilters, setSecondaryFilters] = useState([]);
  const [sortMethod, setSortMethod] = useState(null);

  // ===================== CRITÈRES =====================
  const criteria = [

    "distance", "experience", "reception", "place", 
    "hygiene", "punctuality", "equipment", "competence", 
    "price", "disponibilite"

  ];

  const baseWeights = {
    distance: 3, experience: 2, reception: 3, place: 2,
    hygiene: 4, punctuality: 5, equipment: 3, competence: 5,
    price: 4, disponibilite: 5
  };

  const criteriaConfig = {
    distance: "cost",
    experience: "benefit",
    reception: "benefit",
    place: "benefit",
    hygiene: "benefit",
    punctuality: "benefit",
    equipment: "benefit",
    competence: "benefit",
    price: "cost",
    disponibilite: "benefit"
  };

  // ===================== FETCH (Donnees) =====================
  useEffect(() => {
    // Ajout d'un timestamp pour eviter le cache (?t=...)
    axios.get("http://localhost/Backend/Patient/Dashboard.php?t=" + new Date().getTime())
      .then(res => {
        if (res.data.success) {
          const processedDocs = res.data.doctors.map(d => {
            // Nettoyage des donnees + Fallback si l'API est ancienne
            let exp = Number(d.experience);
            let price = Number(d.price);
            
            // Si experience est vide mais price semble etre l'experience (fix bug affichage)
            if (!exp && price > 0 && price < 100) {
                 exp = price;
                 price = exp * 100 + 1000;
            }

            return {
              ...d,
              experience: exp || 0,
              price: price || 0,
              distance: Number(d.distance) || 0,
              disponibilite: Number(d.disponibilite) || 0,
              ratings: {
                reception: +d.reception || 0,
                place: +d.place || 0,
                hygiene: +d.hygiene || 0,
                punctuality: +d.punctuality || 0,
                equipment: +d.equipment || 0,
                competence: +d.competence || 0
              }
            };
          });
          setDoctors(processedDocs);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // ===================== HELPERS =====================
  const valueOf = (doc, key) => {
    if (["distance", "experience", "price", "disponibilite"].includes(key)) {
      return Number(doc[key]) || 0;
    }
    return Number(doc.ratings?.[key]) || 0;
  };

  const weights = useMemo(() => {
    const total = secondaryFilters.reduce((s, c) => s + baseWeights[c], 0);
    return secondaryFilters.reduce((a, c) => {
      a[c] = baseWeights[c] / (total || 1);
      return a;
    }, {});
  }, [secondaryFilters]);

  // ===================== FILTRE D'ABORD, SCORING APRÈS =====================
  
  // 1. D'abord on filtre la liste (Ex: Seulement les Psychologues)
  const availableDoctors = useMemo(() => {
     return doctors.filter(d => !primaryFilter || d.speciality === primaryFilter);
  }, [doctors, primaryFilter]);

  // 2. Ensuite on calcule les scores SUR LA LISTE FILTRÉE
  const scores = useMemo(() => {
    const list = availableDoctors;
    // Pas assez de donnees ou pas de filtres selectionnes
    if (secondaryFilters.length < 2 || list.length === 0) return Array(list.length).fill({wsm: 0, topsis: 0});
    
    // Cas special: 1 seul medecin = Score 1.0 (Sinon division par 0)
    if (list.length === 1) return [{ wsm: 1.0, topsis: 1.0 }];

    const keys = secondaryFilters;

    // --- WSM ---
    const wsm = list.map(doc => {
      let score = 0;
      keys.forEach(k => {
        const vals = list.map(d => valueOf(d, k));
        const min = Math.min(...vals);
        const max = Math.max(...vals);
        const range = max - min || 1; 

        let norm = 0;
        if (criteriaConfig[k] === "cost") {
           norm = (max - valueOf(doc, k)) / range;
        } else {
           norm = (valueOf(doc, k) - min) / range;
        }
        score += norm * weights[k];
      });
      return score;
    });

    // --- TOPSIS ---
    const matrix = list.map(d => keys.map(k => valueOf(d, k)));
    
    // Normalisation Vectorielle
    const denom = keys.map((_, j) =>
      Math.sqrt(matrix.reduce((s, r) => s + r[j] ** 2, 0)) || 1
    );

    const weighted = matrix.map(r =>
      r.map((v, j) => (v / denom[j]) * weights[keys[j]])
    );

    // Solutions Ideales
    const ideal = keys.map((k, j) =>
      criteriaConfig[k] === "benefit" // Benefit: Max is Ideal
        ? Math.max(...weighted.map(r => r[j]))
        : Math.min(...weighted.map(r => r[j]))
    );

    const anti = keys.map((k, j) =>
      criteriaConfig[k] === "benefit" // Benefit: Min is Anti-Ideal
        ? Math.min(...weighted.map(r => r[j]))
        : Math.max(...weighted.map(r => r[j]))
    );
     // Note: Si Cost, Ideal est Min, Anti est Max (C'est inversé)

    const topsis = weighted.map(r => {
      const dPlus = Math.sqrt(r.reduce((s, v, j) => s + (v - ideal[j]) ** 2, 0));
      const dMinus = Math.sqrt(r.reduce((s, v, j) => s + (v - anti[j]) ** 2, 0));
      return dMinus / ((dPlus + dMinus) || 1);
    });

    return list.map((_, i) => ({
      wsm: wsm[i],
      topsis: topsis[i]
    }));

  }, [availableDoctors, secondaryFilters, weights]);

  // 3. Enfin on combine et on trie
  const sortedDoctors = useMemo(() => {
    let list = availableDoctors.map((d, i) => ({ 
        ...d, 
        score: scores[i] || { wsm: 0, topsis: 0 } 
    }));

    if (sortMethod === "WSM")
      list.sort((a, b) => b.score.wsm - a.score.wsm);

    if (sortMethod === "TOPSIS")
      list.sort((a, b) => b.score.topsis - a.score.topsis);

    return list;
  }, [availableDoctors, scores, sortMethod]);


  // ===================== RENDER =====================
  // (Le reste de l'affichage reste similaire)
  if (loading) return <Layout role="patient"><div className="loader">Chargement...</div></Layout>;

  // extraction des specialites pour le select
  const specialities = [...new Set(doctors.map(d => d.speciality))];

  return (
    <Layout role="patient">
      <Navbar title="Tableau de Bord Patient" username="Walid Rez" />

      <div className="patient-dashboard">
        <h2 className="page-title">Bienvenue</h2>

        <div className="search-box">
          <select
            className="filter-select"
            value={primaryFilter}
            onChange={e => setPrimaryFilter(e.target.value)}
          >
            <option value="">Toutes les Spécialités</option>
            {specialities.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <div className="criteria-select" style={{marginTop:'10px'}}>
             <strong>Critères (Min 2): </strong>
            {criteria.map(c => (
              <label key={c} style={{ marginRight: "12px", display:'inline-block' }}>
                <input
                  type="checkbox"
                  checked={secondaryFilters.includes(c)}
                  onChange={e =>
                    setSecondaryFilters(p =>
                      e.target.checked ? [...p, c] : p.filter(x => x !== c)
                    )
                  }
                /> {c}
              </label>
            ))}
          </div>
        </div>

        <div className="decision-buttons">
          <button
            className={`decision-btn ${sortMethod === "WSM" ? "active" : ""}`}
            disabled={secondaryFilters.length < 2}
            onClick={() => setSortMethod("WSM")}
          >WSM Sort</button>

          <button
            className={`decision-btn ${sortMethod === "TOPSIS" ? "active" : ""}`}
            disabled={secondaryFilters.length < 2}
            onClick={() => setSortMethod("TOPSIS")}
          >TOPSIS Sort</button>

          <button
            className="decision-btn clear"
            onClick={() => {
              setSortMethod(null);
              setSecondaryFilters([]);
            }}
          >Clear</button>
        </div>

        <div className="doctors-grid">
          {sortedDoctors.map((d, i) => (
            <div key={i} className="doctor-card">
              <h3>{d.name}</h3>
              {sortMethod && (
                 <div style={{color: '#27ae60', fontWeight:'bold', marginBottom:'5px'}}>
                    Score: {sortMethod === "WSM" ? d.score.wsm.toFixed(4) : d.score.topsis.toFixed(4)}
                 </div>
              )}
              <p><strong>Spécialité:</strong> {d.speciality}</p>
              <p><strong>Cabinet:</strong> {d.cabinet}</p>
              <p><strong>Distance:</strong> {d.distance} km</p>
              <p><strong>Expérience:</strong> {d.experience} ans</p>
              <p><strong>Prix:</strong> {d.price} DA</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;