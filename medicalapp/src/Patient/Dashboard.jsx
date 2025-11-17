import React, { useState } from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";
import "../main.css";

function Dashboard() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const doctors = [
    { name: "Dr. Ahmed", speciality: "Cardiology", cabinet: "Cabinet A", distance: 2.4, price: 2500, rating: 4.8 },
    { name: "Dr. Yasmine", speciality: "ORL", cabinet: "Cabinet B", distance: 5.1, price: 2000, rating: 4.5 },
    { name: "Dr. Walid", speciality: "Dentist", cabinet: "Cabinet C", distance: 1.8, price: 3000, rating: 4.9 },
    { name: "Dr. Sarah", speciality: "Dermatology", cabinet: "Cabinet D", distance: 3.2, price: 2200, rating: 4.6 },
    { name: "Dr. Karim", speciality: "Neurology", cabinet: "Cabinet E", distance: 4.0, price: 3500, rating: 4.7 }
  ];

  const filteredDoctors = doctors
    .filter((d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.speciality.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (filter === "distance") return a.distance - b.distance;
      if (filter === "price") return a.price - b.price;
      if (filter === "rating") return b.rating - a.rating;
      return 0;
    });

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
              Have questions, want to cancel an appointment, or need quick support?
              Our assistants are always here to help.
            </p>
            <button className="view-btn" onClick={() => navigate("/Patient/ContactAssistant")}>
              Contact Assistant
            </button>
          </div>
        </div>
        
        <div className="search-section">
          <input
            type="text"
            className="search-bar"
            placeholder="Search doctor or speciality..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="distance">Distance</option>
            <option value="rating">Rating</option>
            <option value="price">Price</option>
          </select>
        </div>

        <div className="doctors-grid">
          {filteredDoctors.map((doc, index) => (
            <div key={index} className="doctor-card">
              <h3>{doc.name}</h3>
              <p><strong>Speciality:</strong> {doc.speciality}</p>
              <p><strong>Cabinet:</strong> {doc.cabinet}</p>
              <p><strong>Distance:</strong> {doc.distance} km</p>
              <p><strong>Price:</strong> {doc.price} DA</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
