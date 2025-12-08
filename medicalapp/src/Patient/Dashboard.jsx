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
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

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

 
  const wsmWeights = {
    reception: 0.15,
    place: 0.10,
    hygiene: 0.15,
    punctuality: 0.15,
    equipment: 0.20,
    competence: 0.25,
  };

  
  const calculateWSM = (ratings, weights) => {
    let total = 0;
    for (const crit in ratings) {
      const normalized = ratings[crit] / 5; 
      total += normalized * weights[crit];
    }
    return total;
  };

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


  const specialities = Array.from(new Set(doctors.map((d) => d.speciality)));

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

      if (specialities.includes(primaryFilter)) {
        return doc.speciality === primaryFilter;
      }

      if (primaryFilter === "availability") return !!doc.availability;

      if (primaryFilter === "disabled") return doc.disabledAccess === true;

      return true;
    })
    .sort((a, b) => {
      if (!secondaryFilters.length) return 0;
      for (let filter of secondaryFilters) {
        let diff = 0;
        if (filter === "distance") diff = a.distance - b.distance;
        else if (filter === "price") diff = a.price - b.price;
        else diff = b.ratings[filter] - a.ratings[filter];
        if (diff !== 0) return diff;
      }
      return 0;
    }); 

  
  const filteredDoctors = doctorsWithScore
  .filter((doc) =>
    doc.name.toLowerCase().includes(search.toLowerCase()) ||
    doc.speciality.toLowerCase().includes(search.toLowerCase())
  )
  .filter((doc) => {
    if (primaryFilter === "speciality") return doc.speciality;
    if (primaryFilter === "availability") return doc.availability;
    if (primaryFilter === "disabled") return doc.disabledAccess === true;
    return true;
  })
  .sort((a, b) => b.wsmScore - a.wsmScore);

 
  const toggleFilter = (filter) => {
<<<<<<< HEAD
    if (secondaryFilters.includes(filter)) {
      setSecondaryFilters(secondaryFilters.filter((f) => f !== filter));
    } else {
      setSecondaryFilters([...secondaryFilters, filter]);
    }
=======
    setSecondaryFilters((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    );
  };

  const clearAllFilters = () => {
    setSearch("");
    setPrimaryFilter("");
    setSecondaryFilters([]);
    setDropdownOpen(false);
>>>>>>> 3811a9794159c734c1cbbb0f3789bfb568e66a71
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <Layout role="patient">
      <Navbar title="Patient Dashboard" username="Walid rez" />

      <div className="patient-dashboard">
        <h2 className="page-title">Welcome back, Walid</h2>

        <div className="dashboard-grid">
          <div className="card appointment-card">
            <h3>Next Appointment</h3>
            <p>
              <strong>Doctor:</strong> Dr. Sarah Smith
            </p>
            <p>
              <strong>Date:</strong> November 6, 2025 — 10:30 AM
            </p>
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
            <input
              type="text"
              className="search-bar"
              placeholder="Search doctor or speciality..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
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
            <optgroup label="Specialities">
              {specialities.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </optgroup>
            <optgroup label="Other">
              <option value="availability">Availability</option>
              <option value="disabled">Disabled Access</option>
            </optgroup>
          </select>

          <div className="multi-select" ref={dropdownRef}>
            <div
              className="multi-select-header"
              onClick={() => setDropdownOpen((s) => !s)}
            >
              {secondaryFilters.length ? secondaryFilters.join(", ") : "Advanced Sort"}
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
                {secondaryFilters.length > 0 && (
                  <button
                    className="clear-dropdown"
                    onClick={() => setSecondaryFilters([])}
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>

          <button className="clear-all-btn" onClick={clearAllFilters}>
            Clear All
          </button>
        </div>

     
        <div className="doctors-grid">
          {filteredDoctors.map((doc, index) => (
            <div key={index} className="doctor-card">
<<<<<<< HEAD
              <h3>{index + 1}. {doc.name}</h3>
              <p><strong>Speciality:</strong> {doc.speciality}</p>
              <p><strong>Cabinet:</strong> {doc.cabinet}</p>
              <p><strong>Availability:</strong> {doc.availability}</p>
              <p><strong>Disabled Access:</strong> {doc.disabledAccess ? "Yes" : "No"}</p>
              <p><strong>Distance:</strong> {doc.distance} km</p>
              <p><strong>Price:</strong> {doc.price} DA</p>

              <p className="score"><strong>WSM Score:</strong> {(doc.wsmScore * 100).toFixed(1)}%</p>
=======
              <h3>{doc.name}</h3>
              <p>
                <strong>Speciality:</strong> {doc.speciality}
              </p>
              <p>
                <strong>Cabinet:</strong> {doc.cabinet}
              </p>
              <p>
                <strong>Availability:</strong> {doc.availability}
              </p>
              <p>
                <strong>Disabled Access:</strong> {doc.disabledAccess ? "Yes" : "No"}
              </p>
              <p>
                <strong>Distance:</strong> {doc.distance} km
              </p>
              <p>
                <strong>Price:</strong> {doc.price} DA
              </p>
>>>>>>> 3811a9794159c734c1cbbb0f3789bfb568e66a71
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
