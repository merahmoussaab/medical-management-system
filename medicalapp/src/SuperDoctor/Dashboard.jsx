import React from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/sidebar";
import Layout from "../components/layout";
import Navbar from "../components/navbar"
import "./Dashboard.css";


function getToday() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const name = "Dr. mohamed";

function Dashboard() {
  return (
    <Layout role="superdoctor">
        <Navbar title="Super Doctor Dashboard" username="Dr. mohamed" />

        <div className="dash">

                <div className="dashtop">
                    <h2 id="title">Welcome, Dr. Mohamed</h2>
                    <p id="today-date">{getToday()}</p>
                </div>

            
                <div className="dashmid">
                    
                    <div id="card">
                        <h3>Today's Appointments</h3>
                        <p>5</p>
                    </div>

                    <div id="card">
                        <h3>Next Appointment</h3>
                        <p>John Doe — 09:00 AM</p>
                    </div>
                    
                    <div id="card">
                        <h3>Pending Confirmations</h3>
                        <p>2</p>
                    </div>

                </div>

            
                <div className="todayapp">
                    <h3>Upcoming Appointments</h3>
                    <table>
                        <thead>
                            <tr>
                            <th>Time</th>
                            <th>Patient</th>
                            <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                            <td>09:00 AM</td>
                            <td>John Doe</td>
                            <td>Confirmed</td>
                            </tr>
                            <tr>
                            <td>10:30 AM</td>
                            <td>Sarah Smith</td>
                            <td>Pending</td>
                            </tr>
                            <tr>
                            <td>12:00 PM</td>
                            <td>Alex Johnson</td>
                            <td>pending</td>
                            </tr>
                        </tbody>
                    </table>
                </div>


                <div className="dashbottom">
                    <div className="dashmid">
                        <div id="card" >
                            <h3>Total Patients</h3>
                            <p>34</p>
                        </div>
                        <div id="card">
                            <h3>Total Assistants</h3>
                            <p>5</p>
                        </div>

                        <div id="card">
                            <h3>Total Doctors</h3>
                            <p>4</p>
                        </div>
                    </div>  
                </div>

        </div>
    </Layout>
  );
}
export default Dashboard;
