import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { FaPlus, FaCalendarPlus } from "react-icons/fa";
import api from "../api";
import "../main.css";
import "./assistant.css";

function PatientsList() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = async () => {
        setLoading(true);
        try {
            const response = await api.get('/Backend/Assistant/get_patients.php');
            setPatients(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            console.error("Error fetching patients:", error);
        } finally {
            setLoading(false);
        }
    };

    const filteredPatients = patients.filter(patient =>
        (patient.name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (patient.last_name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (patient.email?.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (patient.pn?.includes(searchTerm))
    );

    return (
        <Layout role="assistant">
            <Navbar title="Patients List" username="Assistant" />
            <div className="dashboard-container">
                <div className="page-header">
                    <h2 className="page-title">Patients List</h2>
                    <button className="btn btn-add" onClick={() => navigate("/assistant/patients/add")}>
                        <FaPlus /> Add New Patient
                    </button>
                </div>

                <div className="search-container">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search by name, email or phone..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {loading ? (
                    <p className="loading-text">Loading patients...</p>
                ) : (
                    <div className="table-container">
                        <style>{`
                            .action-btn {
                                background: none !important;
                                border: none !important;
                                padding: 8px !important;
                                cursor: pointer;
                                transition: transform 0.2s;
                                display: inline-flex;
                                align-items: center;
                                justify-content: center;
                                border-radius: 4px;
                                margin: 0 4px;
                            }
                            .action-btn:hover {
                                transform: scale(1.1);
                                background-color: rgba(0,0,0,0.05) !important;
                            }
                            .appointment-btn { color: #27ae60; }
                            .patients-table td.actions {
                                display: flex;
                                justify-content: center;
                                align-items: center;
                                border: none;
                            }
                        `}</style>
                        <table className="patients-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th style={{ textAlign: 'center' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredPatients.length > 0 ? (
                                    filteredPatients.map(p => (
                                        <tr key={p.id}>
                                            <td>{p.id}</td>
                                            <td>{p.name} {p.last_name}</td>
                                            <td>{p.email}</td>
                                            <td>{p.pn}</td>
                                            <td className="actions">
                                                <button
                                                    className="action-btn appointment-btn"
                                                    title="Add Appointment"
                                                    onClick={() => navigate(`/assistant/appointments/add?patientId=${p.id}&patientName=${p.name} ${p.last_name}`)}
                                                >
                                                    <FaCalendarPlus size={20} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="no-data">No patients found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </Layout>
    );
}

export default PatientsList;