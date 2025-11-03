import React from "react";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { HashLink } from "react-router-hash-link";
import { BackButton} from "../components/buttons";
import { FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../main.css";
import "../Doctor/managepatients.css";

function Consultation() {
  const navigate = useNavigate();

  return (
    <Layout role="superdoctor">
      <Navbar title="Super Doctor Dashboard" username="Dr. Mohamed" />

      <div className="dashboard">

        <div className="dashtop">
          <h2 id="title">Consultations</h2>
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Search consultations by patient name or ID..."
            className="search-input"
          />
        </div>

        <table className="patienttable">
          <thead>
            <tr>
              <th>Consultation ID</th>
              <th>Patient Name</th>
              <th>Date</th>
              <th>Diagnosis</th>
              <th>Prescription</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr id="row">
              <td><span id="pid">C001</span></td>
              <td>John Doe</td>
              <td>2025-10-31</td>
              <td>Flu</td>
              <td>Paracetamol</td>
              <td id="actions">
                  <button
                      id="more"
                      className="btn-icon"
                      title="View Consultation"
                        onClick={() => navigate("/SuperDoctor/Viewconsultation/C001")}
                                >
                                  <FaEye />
                                </button>
              </td>
            </tr>

            <tr>
              <td><span id="pid">C002</span></td>
              <td>Jane Smith</td>
              <td>2025-10-29</td>
              <td>Headache</td>
              <td>Ibuprofen</td>
              <td id="actions">
                  <button
                      id="more"
                      className="btn-icon"
                      title="View Consultation"
                        onClick={() => navigate("/SuperDoctor/Viewconsultation/C002")}
                                >
                                  <FaEye />
                                </button>
              </td>
            </tr>

            <tr>
              <td><span id="pid">C003</span></td>
              <td>Robert Johnson</td>
              <td>2025-10-25</td>
              <td>Back Pain</td>
              <td>Muscle Relaxant</td>
              <td id="actions">
                                <button
                      id="more"
                      className="btn-icon"
                      title="View Consultation"
                        onClick={() => navigate("/SuperDoctor/Viewconsultation/C003")}
                                >
                                  <FaEye />
                                </button>

              </td>
            </tr>
          </tbody>
        </table>

        <div className="dashtop" style={{ marginTop: "25px" }}>
  
          <HashLink to="/SuperDoctor/Managepatients">
            <BackButton />
          </HashLink>
          <HashLink to="/SuperDoctor/Addconsultation">
            <button id="add">➕ Add Consultation</button>
          </HashLink>
        </div>

      </div>
    </Layout>
  );
}

export default Consultation;
