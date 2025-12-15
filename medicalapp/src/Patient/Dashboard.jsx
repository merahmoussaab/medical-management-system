import React, { useState, useRef, useEffect } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import "../main.css";

function Dashboard() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [primaryFilter, setPrimaryFilter] = useState("");
  const [secondaryFilters, setSecondaryFilters] = useState([]);
  const [sortMethod, setSortMethod] = useState(null); // "WSM" | "TOPSIS"
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  /* ======================= DATA ======================= */

  const doctors = [
    {
      name: "Dr. Ahmed",
      speciality: "Cardiology",
      cabinet: "Cabinet A",
      distance: 2.4,
      price: 2500,
      availability: "day",
      disabledAccess: true,
      ratings: {
        reception: 4,
        place: 5,
        hygiene: 4,
        punctuality: 5,
        equipment: 4,
        competence: 5,
      },
    },
    {
      name: "Dr. Yasmine",
      speciality: "ORL",
      cabinet: "Cabinet B",
      distance: 5.1,
      price: 2000,
      availability: "night",
      disabledAccess: false,
      ratings: {
        reception: 3,
        place: 3,
        hygiene: 4,
        punctuality: 4,
        equipment: 3,
        competence: 4,
      },
    },
    {
      name: "Dr. Walid",
      speciality: "Dentist",
      cabinet: "Cabinet C",
      distance: 1.8,
      price: 3000,
      availability: "weekend",
      disabledAccess: true,
      ratings: {
        reception: 2,
        place: 5,
        hygiene: 5,
        punctuality: 5,
        equipment: 5,
        competence: 5,
      },
    },
    {
      name: "Dr. Samir",
      speciality: "Dentist",
      cabinet: "Cabinet A",
      distance: 2.4,
      price: 2500,
      availability: "weekend",
      disabledAccess: true,
      ratings: {
        reception: 5,
        place: 3,
        hygiene: 2,
        punctuality: 5,
        equipment: 3,
        competence: 3,
      },
    },
  ];

  const specialities = [...new Set(doctors.map(d => d.speciality))];

  const filterOptions = [
    "distance",
    "price",
    "reception",
    "place",
    "hygiene",
    "punctuality",
    "equipment",
    "competence",
  ];

  /* ======================= WEIGHTS ======================= */

  const baseWeights = {
    distance: 3,
    price: 2,
    reception: 3,
    place: 2,
    hygiene: 4,
    punctuality: 5,
    equipment: 3,
    competence: 5,
  };

  const getNormalizedWeights = () => {
    const total = secondaryFilters.reduce(
      (sum, c) => sum + (baseWeights[c] || 0),
      0
    );

    return secondaryFilters.reduce((acc, c) => {
      acc[c] = baseWeights[c] / total;
      return acc;
    }, {});
  };

  /* ======================= HELPERS ======================= */

  const getCriterionValue = (doc, crit) => {
    if (crit === "distance" || crit === "price") return doc[crit];
    return doc.ratings[crit];
  };

  const normalize = (val, min, max, isCost) => {
    if (max === min) return 1;
    return isCost ? (max - val) / (max - min) : (val - min) / (max - min);
  };

  /* ======================= WSM ======================= */

  const calculateWSM = (doc) => {
    const weights = getNormalizedWeights();
    let score = 0;

    secondaryFilters.forEach((crit) => {
      const values = doctors.map(d => getCriterionValue(d, crit));
      const min = Math.min(...values);
      const max = Math.max(...values);
      const value = getCriterionValue(doc, crit);

      const normalized = normalize(
        value,
        min,
        max,
        crit === "distance" || crit === "price"
      );

      score += normalized * weights[crit];
    });

    return score;
  };

  /* ======================= TOPSIS ======================= */

  const calculateTOPSIS = (doc) => {
    const weights = getNormalizedWeights();

    const matrix = doctors.map(d =>
      secondaryFilters.map(c => getCriterionValue(d, c))
    );

    const denom = secondaryFilters.map((_, j) =>
      Math.sqrt(matrix.reduce((sum, row) => sum + row[j] ** 2, 0))
    );

    const weighted = matrix.map(row =>
      row.map((val, j) => (val / denom[j]) * weights[secondaryFilters[j]])
    );

    const ideal = secondaryFilters.map((c, j) =>
      c === "distance" || c === "price"
        ? Math.min(...weighted.map(r => r[j]))
        : Math.max(...weighted.map(r => r[j]))
    );

    const negative = secondaryFilters.map((c, j) =>
      c === "distance" || c === "price"
        ? Math.max(...weighted.map(r => r[j]))
        : Math.min(...weighted.map(r => r[j]))
    );

    const index = doctors.indexOf(doc);

    const dPlus = Math.sqrt(
      weighted[index].reduce((s, v, j) => s + (v - ideal[j]) ** 2, 0)
    );

    const dMinus = Math.sqrt(
      weighted[index].reduce((s, v, j) => s + (v - negative[j]) ** 2, 0)
    );

    return dMinus / (dPlus + dMinus);
  };

  /* ======================= FILTER & SORT ======================= */

  const filteredDoctors = doctors
    .filter(d =>
      !search ||
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.speciality.toLowerCase().includes(search.toLowerCase())
    )
    .filter(d => !primaryFilter || d.speciality === primaryFilter)
    .sort((a, b) => {
      if (sortMethod === "WSM") return calculateWSM(b) - calculateWSM(a);
      if (sortMethod === "TOPSIS") return calculateTOPSIS(b) - calculateTOPSIS(a);
      return 0;
    });

  /* ======================= UI ======================= */

  const toggleFilter = (f) => {
    setSecondaryFilters(prev =>
      prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]
    );
  };

  const handleDecision = (method) => {
    if (secondaryFilters.length < 2) {
      alert("Select at least 2 criteria.");
      return;
    }
    setSortMethod(method);
  };

  const handleClear = () => {
    setSearch("");
    setPrimaryFilter("");
    setSecondaryFilters([]);
    setSortMethod(null);
  };

  useEffect(() => {
    const handler = e =>
      dropdownRef.current && !dropdownRef.current.contains(e.target) &&
      setDropdownOpen(false);

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  
  return (
    <Layout role="patient">
      <Navbar title="Patient Dashboard" username="Walid rez" />

      <div className="patient-dashboard">
        <h2 className="page-title">Welcome back, Walid</h2>

        {/* ===== KEEP APPOINTMENTS SECTION ===== */}
        <div className="dashboard-grid">
          <div className="card appointment-card">
            <h3>Next Appointment</h3>
            <p><strong>Doctor:</strong> Dr. Sarah Smith</p>
            <p><strong>Date:</strong> Nov 6, 2025 — 10:30</p>
          </div>

          <div className="card help-card">
            <h3>Need Help?</h3>
            <p>Our assistants are always here for you.</p>
            <button onClick={() => navigate("/Patient/ContactAssistant")}>
              Contact Assistant
            </button>
          </div>
        </div>

        {/* ===== SEARCH & FILTERS ===== */}
        <div className="search-box">
          <select 
            value={primaryFilter}
            onChange={e => setPrimaryFilter(e.target.value)}
          >
            <option value="">Primary Filter</option>
            {specialities.map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <div className="multi-select" ref={dropdownRef}>
            <div onClick={() => setDropdownOpen(!dropdownOpen)}>
              Advanced Sort ({secondaryFilters.length})
            </div>

            {dropdownOpen && (
              <div className="multi-select-options">
                {filterOptions.map(f => (
                  <label key={f}>
                    <input
                      type="checkbox"
                      checked={secondaryFilters.includes(f)}
                      onChange={() => toggleFilter(f)}
                    />
                    {f}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="decision-buttons"> 
          <button onClick={() => handleDecision("WSM")}>WSM</button>
          <button onClick={() => handleDecision("TOPSIS")}>TOPSIS</button>
          <button onClick={handleClear}>Clear</button>
        </div>
 
        <div className="doctors-grid"> 
          {filteredDoctors.map((d, i) => (
            <div key={i} className="doctor-card">
              <h3>{d.name}</h3>
              <p>{d.speciality}</p>
              <p>{d.cabinet}</p>
              <p>{d.distance} km</p>
              <p>{d.price} DA</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
