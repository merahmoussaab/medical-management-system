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

  const [primaryFilter, setPrimaryFilter] = useState("");
  const [secondaryFilters, setSecondaryFilters] = useState([]);
  const [sortMethod, setSortMethod] = useState(null);

  // ===================== CRITERIA =====================
  const criteria = [
    "distance",
    "experience",
    "reception",
    "place",
    "hygiene",
    "punctuality",
    "equipment",
    "competence"
  ];

  const baseWeights = {
    distance: 3,
    price: 2,
    reception: 3,
    place: 2,
    hygiene: 4,
    punctuality: 5,
    equipment: 3,
    competence: 5
  };

  const criteriaConfig = {
    distance: "cost",
    price: "cost",
    reception: "benefit",
    place: "benefit",
    hygiene: "benefit",
    punctuality: "benefit",
    equipment: "benefit",
    competence: "benefit"
  };

  // ===================== FETCH =====================
  useEffect(() => {
    axios.get("http://localhost/Backend/Patient/Dashboard.php")
      .then(res => {
        if (res.data.success) {
          setDoctors(res.data.doctors.map(d => ({
            ...d,
            ratings: {
              reception: +d.reception || 0,
              place: +d.place || 0,
              hygiene: +d.hygiene || 0,
              punctuality: +d.punctuality || 0,
              equipment: +d.equipment || 0,
              competence: +d.competence || 0
            }
          })));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  // ===================== HELPERS =====================
  const valueOf = (doc, c) =>
    c === "distance" || c === "price"
      ? +doc[c]
      : +doc.ratings[c];

  const weights = useMemo(() => {
    const total = secondaryFilters.reduce((s, c) => s + baseWeights[c], 0);
    return secondaryFilters.reduce((a, c) => {
      a[c] = baseWeights[c] / (total || 1);
      return a;
    }, {});
  }, [secondaryFilters]);

  // ===================== SCORES =====================
  const scores = useMemo(() => {
    if (secondaryFilters.length < 2) return [];

    const keys = secondaryFilters;

    // ---------- WSM ----------
    const wsm = doctors.map(doc => {
      let score = 0;
      keys.forEach(k => {
        const vals = doctors.map(d => valueOf(d, k));
        const min = Math.min(...vals);
        const max = Math.max(...vals);
        const norm =
          criteriaConfig[k] === "cost"
            ? (max - valueOf(doc, k)) / (max - min || 1)
            : (valueOf(doc, k) - min) / (max - min || 1);

        score += norm * weights[k];
      });
      return score;
    });

    // ---------- TOPSIS ----------
    const matrix = doctors.map(d => keys.map(k => valueOf(d, k)));
    const denom = keys.map((_, j) =>
      Math.sqrt(matrix.reduce((s, r) => s + r[j] ** 2, 0)) || 1
    );

    const weighted = matrix.map(r =>
      r.map((v, j) => (v / denom[j]) * weights[keys[j]])
    );

    const ideal = keys.map((k, j) =>
      criteriaConfig[k] === "cost"
        ? Math.min(...weighted.map(r => r[j]))
        : Math.max(...weighted.map(r => r[j]))
    );

    const anti = keys.map((k, j) =>
      criteriaConfig[k] === "cost"
        ? Math.max(...weighted.map(r => r[j]))
        : Math.min(...weighted.map(r => r[j]))
    );

    const topsis = weighted.map(r => {
      const dPlus = Math.sqrt(r.reduce((s, v, j) => s + (v - ideal[j]) ** 2, 0));
      const dMinus = Math.sqrt(r.reduce((s, v, j) => s + (v - anti[j]) ** 2, 0));
      return dMinus / ((dPlus + dMinus) || 1);
    });

    return doctors.map((_, i) => ({
      wsm: wsm[i],
      topsis: topsis[i]
    }));
  }, [doctors, secondaryFilters, weights]);

  // ===================== FILTER + SORT =====================
  const filteredDoctors = useMemo(() => {
    let list = doctors
      .map((d, i) => ({ ...d, score: scores[i] }))
      .filter(d => !primaryFilter || d.speciality === primaryFilter);

    if (sortMethod === "WSM")
      list.sort((a, b) => b.score?.wsm - a.score?.wsm);

    if (sortMethod === "TOPSIS")
      list.sort((a, b) => b.score?.topsis - a.score?.topsis);

    return list;
  }, [doctors, scores, primaryFilter, sortMethod]);

  // ===================== RENDER =====================
  if (loading) {
    return (
      <Layout role="patient">
        <div className="loader">Loading Dashboard...</div>
      </Layout>
    );
  }

  const specialities = [...new Set(doctors.map(d => d.speciality))];

  return (
    <Layout role="patient">
      <Navbar title="Patient Dashboard" username="Walid Rez" />

      <div className="patient-dashboard">
        <h2 className="page-title">Welcome back</h2>

        <div className="search-box">
          <select
            className="filter-select"
            value={primaryFilter}
            onChange={e => setPrimaryFilter(e.target.value)}
          >
            <option value="">All Specialities</option>
            {specialities.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <div className="criteria-select">
            {criteria.map(c => (
              <label key={c} style={{ marginRight: "12px" }}>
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
          >WSM</button>

          <button
            className={`decision-btn ${sortMethod === "TOPSIS" ? "active" : ""}`}
            disabled={secondaryFilters.length < 2}
            onClick={() => setSortMethod("TOPSIS")}
          >TOPSIS</button>

          <button
            className="decision-btn clear"
            onClick={() => {
              setSortMethod(null);
              setSecondaryFilters([]);
            }}
          >Clear</button>
        </div>

        <div className="doctors-grid">
          {filteredDoctors.map((d, i) => (
            <div key={i} className="doctor-card">
              <h3>{d.name}</h3>
              <p><strong>Speciality:</strong> {d.speciality}</p>
              <p><strong>Cabinet:</strong> {d.cabinet}</p>
              <p><strong>Distance:</strong> {d.distance} km</p>
              <p><strong>Experience:</strong> {d.experience} years</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
