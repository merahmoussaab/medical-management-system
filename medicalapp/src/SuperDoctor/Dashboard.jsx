import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "./Dashboard.css";

function getToday() {
    return new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

const name = "Dr. Mohamed";

function SDoctorDashboard() {
    const [data, setData] = useState({
        summary: { today: 0, next: "None", pending: 0, totalPatients: 0, totalAssistants: 0, totalDoctors: 0 },
        appointments: []
    });

    useEffect(() => {
        axios.get("http://localhost/Backend/SuperDoctor/Dashboard.php", { withCredentials: true })
            .then(res => {
                if (res.data.success) {
                    setData(res.data);
                }
            })
            .catch(err => console.error("Database connection error:", err));
    }, []);

    return (
        <Layout role="superdoctor">
            <Navbar title="SuperDoctor Dashboard" username="Dr. Mohamed" />
            <div className="dash">
                <div className="dashtop">
                    <h2 id="title">Welcome, {name}</h2>
                    <p id="today-date">{getToday()}</p>

                </div>

                <div className="dashmid">
                    <div id="card">
                        <h3>Today's Appointments</h3>
                        <p>{data.summary.today}</p>
                    </div>
                    <div id="card">
                        <h3>Next Appointment</h3>
                        <p>{data.summary.next}</p>
                    </div>
                    <div id="card">
                        <h3>Pending Confirmations</h3>
                        <p>{data.summary.pending}</p>
                    </div>
                </div>

                <div className="todayapp">
                    <h3>Upcoming Appointments (Max 6)</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Patient</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.appointments.length > 0 ? data.appointments.map((app, index) => (
                                <tr key={index}>
                                    <td>{new Date(app.appointment_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</td>
                                    <td>{app.appointment_time.substring(0, 5)}</td>
                                    <td>{app.name} {app.last_name}</td>
                                    <td>{app.appointment_status}</td>
                                </tr>
                            )) : (
                                <tr><td colSpan="4">No upcoming appointments</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="dashbottom">
                    <div className="dashmid">
                        <div id="card">
                            <h3>Total Patients</h3>
                            <p>{data.summary.totalPatients}</p>
                        </div>
                        <div id="card">
                            <h3>Total Assistants</h3>
                            <p>{data.summary.totalAssistants}</p>
                        </div>
                        <div id="card">
                            <h3>Total Doctors</h3>
                            <p>{data.summary.totalDoctors}</p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default SDoctorDashboard;