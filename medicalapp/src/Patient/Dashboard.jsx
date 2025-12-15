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
  const [sortMethod, setSortMethod] = useState(null); 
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

  /* ======================= WSM ======================= */

  const wsmWeights = {
    distance: 0.15,
    price: 0.10,
    reception: 0.15,
    place: 0.15,
    hygiene: 0.20,
    punctuality: 0.25,
    equipment: 0.25,
    competence: 0.25,
  };

  const getCriterionValue = (doc, criterion) => {
    if (criterion === "distance" || criterion === "price") {
      return doc[criterion];
    }
    return doc.ratings[criterion] ?? 0;
  };

  const normalize = (value, min, max, isCost) => {
    if (max === min) return 1;
    return isCost
      ? (max - value) / (max - min)
      : (value - min) / (max - min);
  };

  const calculateWSM = (doc) => {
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

      score += normalized * (wsmWeights[crit] || 0);
    });

    return score;
  };

  /* ======================= FILTERING & SORTING ======================= */

  const filteredDoctors = doctors
    .filter((doc) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        doc.name.toLowerCase().includes(q) ||
        doc.speciality.toLowerCase().includes(q)
      );
    })
    .filter((doc) => {
      if (!primaryFilter) return true;
      return doc.speciality === primaryFilter;
    })
    .sort((a, b) => {
      if (sortMethod === "WSM" && secondaryFilters.length >= 2) {
        return calculateWSM(b) - calculateWSM(a);
      }
      return 0;
    });

  /* ======================= UI LOGIC ======================= */

  const toggleFilter = (filter) => {
    setSecondaryFilters((prev) => {
      if (prev.includes(filter)) {
        return prev.filter((f) => f !== filter);
      }
      return [...prev, filter]; 
    });
  };

  const handleWSM = () => {
    if (secondaryFilters.length < 2) {
      alert("Please select at least 2 criteria in Advanced Sort.");
      return;
    }
    setSortMethod("WSM");
  };

  const handleClearAll = () => {
    setSearch("");
    setPrimaryFilter("");
    setSecondaryFilters([]);
    setSortMethod(null);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ======================= RENDER ======================= */

  return (
    <Layout role="patient">
      <Navbar title="Patient Dashboard" username="Walid rez" />

      <div className="patient-dashboard">
        <h2 className="page-title">Welcome back, Walid</h2>

        
        <div className="dashboard-grid">
          <div className="card appointment-card">
            <h3>Next Appointment</h3>
            <p><strong>Doctor:</strong> Dr. Sarah Smith</p>
            <p><strong>Date:</strong> November 6, 2025 — 10:30 AM</p>
          </div>

          <div className="card help-card">
            <h3>Need Help?</h3>
            <p>
              Have questions, want to cancel an appointment, or need quick
              support? Our assistants are always here to help.
            </p>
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
            onChange={(e) => setPrimaryFilter(e.target.value)}
          >
            <option value="">Primary Filter</option>
            {specialities.map((spec) => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>

          <div className="multi-select" ref={dropdownRef}>
            <div
              className="multi-select-header"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {secondaryFilters.length > 0
                ? `Advanced Sort (${secondaryFilters.length} selected)`
                : "Advanced Sort"}
              <span className="arrow">{dropdownOpen ? "▲" : "▼"}</span>
            </div>

            {dropdownOpen && (
              <div className="multi-select-options">
                {filterOptions.map((filter) => (
                  <label key={filter} className="multi-select-option">
                    <input
                      type="checkbox"
                      checked={secondaryFilters.includes(filter)}
                      onChange={() => toggleFilter(filter)}
                    />
                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="decision-buttons">
          <button
            className="decision-btn"
            disabled={secondaryFilters.length < 2}
            onClick={handleWSM}
          >
            WSM
          </button>

          <button className="decision-btn" onClick={handleClearAll}>
            Clear
          </button>
        </div>

        <div className="doctors-grid">
          {filteredDoctors.map((doc, i) => (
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