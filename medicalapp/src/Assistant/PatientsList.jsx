import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { FaPlus, FaCalendarPlus } from "react-icons/fa";
import axios from "axios";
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
            const response = await axios.get('http://localhost/Backend/Assistant/get_patients.php', {
                withCredentials: true
            });
            const data = Array.isArray(response.data) ? response.data : [];
            setPatients(data);
        } catch (error) {
            console.error("Error fetching patients:", error);
            setPatients([]);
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
                        <table className="patients-table">
                            <thead>
                                <tr>
                                    <th style={{ width: '60px' }}>#</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th style={{ textAlign: 'center' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredPatients.length > 0 ? (
                                    filteredPatients.map((p, index) => (
                                        <tr key={p.id}>
                                            {/* Logic ID: index + 1 ensures the list is always 1, 2, 3... */}
                                            <td style={{ fontWeight: 'bold', color: '#64748b' }}>
                                                {index + 1}
                                            </td>
                                            <td>{p.name} {p.last_name}</td>
                                            <td>{p.email}</td>
                                            <td>{p.pn}</td>
                                            <td className="actions-cell" style={{ textAlign: 'center' }}>
                                                <button
                                                    className="action-btn appointment-btn"
                                                    title="Add Appointment"
                                                    onClick={() => navigate(`/assistant/appointments/add?patientId=${p.id}&patientName=${p.name} ${p.last_name}`)}
                                                >
                                                    <FaCalendarPlus size={20} color="#27ae60" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="no-data" style={{ textAlign: 'center', padding: '20px' }}>
                                            No patients found.
                                        </td>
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