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
  const [sortMethod, setSortMethod] = useState(null); // WSM | TOPSIS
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

  const criteria = [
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

  const normalizedWeights = () => {
    const total = secondaryFilters.reduce(
      (s, c) => s + baseWeights[c],
      0
    );
    return secondaryFilters.reduce((acc, c) => {
      acc[c] = baseWeights[c] / total;
      return acc;
    }, {});
  };

  /* ======================= HELPERS ======================= */

  const valueOf = (doc, c) =>
    c === "distance" || c === "price" ? doc[c] : doc.ratings[c];

  const normalize = (v, min, max, cost) =>
    max === min ? 1 : cost ? (max - v) / (max - min) : (v - min) / (max - min);

  /* ======================= WSM ======================= */

  const wsmScore = (doc) => {
    const w = normalizedWeights();
    let score = 0;

    secondaryFilters.forEach(c => {
      const values = doctors.map(d => valueOf(d, c));
      score +=
        normalize(
          valueOf(doc, c),
          Math.min(...values),
          Math.max(...values),
          c === "distance" || c === "price"
        ) * w[c];
    });

    return score;
  };

  /* ======================= TOPSIS ======================= */

  const topsisScore = (doc) => {
    const w = normalizedWeights();

    const matrix = doctors.map(d =>
      secondaryFilters.map(c => valueOf(d, c))
    );

    const denom = secondaryFilters.map((_, j) =>
      Math.sqrt(matrix.reduce((s, r) => s + r[j] ** 2, 0))
    );

    const weighted = matrix.map(r =>
      r.map((v, j) => (v / denom[j]) * w[secondaryFilters[j]])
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

    const i = doctors.indexOf(doc);

    const dPlus = Math.sqrt(
      weighted[i].reduce((s, v, j) => s + (v - ideal[j]) ** 2, 0)
    );

    const dMinus = Math.sqrt(
      weighted[i].reduce((s, v, j) => s + (v - negative[j]) ** 2, 0)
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
      if (sortMethod === "WSM") return wsmScore(b) - wsmScore(a);
      if (sortMethod === "TOPSIS") return topsisScore(b) - topsisScore(a);
      return 0;
    });

  /* ======================= UI ======================= */

  const decide = (method) => {
    if (secondaryFilters.length < 2) {
      alert("Select at least 2 criteria.");
      return;
    }
    setSortMethod(method);
  };

  const clearAll = () => {
    setSearch("");
    setPrimaryFilter("");
    setSecondaryFilters([]);
    setSortMethod(null);
  };

  useEffect(() => {
    const close = e =>
      dropdownRef.current &&
      !dropdownRef.current.contains(e.target) &&
      setDropdownOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  /* ======================= RENDER ======================= */

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost/Backend/Patient/Dashboard.php");
        const doctors = res.data.doctors.map(doc => ({
          ...doc,
          ratings: {
            reception: doc.reception,
            place: doc.place,
            hygiene: doc.hygiene,
            punctuality: doc.punctuality,
            equipment: doc.equipment,
            competence: doc.competence,
          }
        }));
        setData({
          doctors,
          nextAppointment: res.data.nextAppointment
        });
      } catch (err) {
        alert("Erreur lors du chargement du tableau de bord");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const close = e => dropdownRef.current && !dropdownRef.current.contains(e.target) && setDropdownOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);


  return (
    <Layout role="patient">
      <Navbar title="Patient Dashboard" username="Walid rez" />

      <div className="patient-dashboard">
        <h2 className="page-title">Welcome back, Walid</h2>

        {/* ===== TOP CARDS ===== */}
        <div className="dashboard-grid">
          <div className="card appointment-card">
            <h3>Next Appointment</h3>
            <p><strong>Doctor:</strong> Dr. Sarah Smith</p>
            <p><strong>Date:</strong> Nov 6, 2025 — 10:30</p>
          </div>

          <div className="card help-card">
            <h3>Need Help?</h3>
            <p>Questions or changes? Our assistants are ready.</p>
            <button
              className="view-btn"
              onClick={() => navigate("/Patient/ContactAssistant")}
            >
              Contact Assistant
            </button>
          </div>
        </div>


        <div className="search-box">
          <div className="search-container">

            {search && (
              <button className="clear-btn" onClick={() => setSearch("")}>
                ×
              </button>
            )}
          </div>


          <select
            className="filter-select"
            value={primaryFilter}
            onChange={e => setPrimaryFilter(e.target.value)}
          >
            <option value="">Primary Filter</option>
            {specialities.map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <div className="multi-select" ref={dropdownRef}>
            <div
              className="multi-select-header"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              Advanced Sort ({secondaryFilters.length})
              <span className="arrow">{dropdownOpen ? "▲" : "▼"}</span>
            </div>

            {dropdownOpen && (
              <div className="multi-select-options">
                {criteria.map(c => (
                  <label key={c} className="multi-select-option">
                    <input
                      type="checkbox"
                      checked={secondaryFilters.includes(c)}
                      onChange={() =>
                        setSecondaryFilters(prev =>
                          prev.includes(c)
                            ? prev.filter(x => x !== c)
                            : [...prev, c]
                        )
                      }
                    />
                    {c}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ===== DECISION ===== */}
        <div className="decision-buttons">
          <button
            className={`decision-btn wsm ${sortMethod === "WSM" ? "active" : ""}`}
            onClick={() => decide("WSM")}
          >
            WSM
          </button>

          <button
            className={`decision-btn topsis ${sortMethod === "TOPSIS" ? "active" : ""}`}
            onClick={() => decide("TOPSIS")}
          >
            TOPSIS
          </button>

          <button className="decision-btn clear" onClick={clearAll}>
            Clear
          </button>
        </div>

        {/* ===== DOCTORS ===== */}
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




