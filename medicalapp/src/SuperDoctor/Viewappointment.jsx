import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton } from "../components/buttons";
import axios from "axios";
import "../Doctor/modifypatient.css";

function ViewAppointmentSD() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const response = await axios.get(`http://localhost/Backend/SuperDoctor/GetViewAppointment.php?id=${id}`, {
          withCredentials: true
        });
        const res = response.data;
        if (res.success) {
          setAppointment(res.data);
        } else {
          console.error("Backend Error:", res.error);
        }
      } catch (err) {
        console.error("Network Error:", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchAppointment();
  }, [id]);

  if (loading) return <Layout role="superdoctor"><Navbar title="Super Doctor Dashboard" username="Super Doctor" /></Layout>;

  return (
    <Layout role="superdoctor">
      <Navbar title="Super Doctor Dashboard" username="Super Doctor" />
      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Appointment Details</h2>

          {!appointment ? (
            <div style={{ padding: "40px", textAlign: "center" }}>
              <p>No appointment found for ID: <strong>{id}</strong></p>
              <div id="btn" style={{ justifyContent: "center", marginTop: "20px" }}>
                <BackButton onClick={() => navigate(-1)} />
              </div>
            </div>
          ) : (
            <form id="modifyform">
              <h3 style={{ color: "#1d3557", marginBottom: "15px" }}>Appointment Info</h3>
              <div id="grp">
                <label>Date:</label>
                <input type="text" value={appointment.date || ""} readOnly />
              </div>
              <div id="grp">
                <label>Time:</label>
                <input type="text" value={appointment.time || ""} readOnly />
              </div>
              <div id="grp">
                <label>Status:</label>
                <input type="text" value={appointment.status || ""} readOnly />
              </div>

              <hr style={{ margin: "25px 0", borderColor: "#cbd5e1" }} />

              <h3 style={{ color: "#1d3557", marginBottom: "15px" }}>Patient Info</h3>
              <div id="grp">
                <label>Full Name:</label>
                <input type="text" value={appointment.patient?.name || ""} readOnly />
              </div>
              <div id="grp">
                <label>Birthday:</label>
                <input type="text" value={appointment.patient?.birthday || ""} readOnly />
              </div>
              <div id="grp">
                <label>Email:</label>
                <input type="email" value={appointment.patient?.email || ""} readOnly />
              </div>
              <div id="grp">
                <label>Phone:</label>
                <input type="text" value={appointment.patient?.phone || ""} readOnly />
              </div>

              <div id="btn">
                <BackButton onClick={() => navigate(-1)} />
              </div>
            </form>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default ViewAppointmentSD;