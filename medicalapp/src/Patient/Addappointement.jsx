import React, { useState } from "react";
import Sidebar from "../components/sidebar";
import Navbar from "../components/navbar";
import "./AddAppointement.css";
import "../main.css";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";


function Addappointement() {
  const [formData, setFormData] = useState({
    cabinet_id: "",
    doctor_id: "",
    date: "",
    time: "",
    reason: "",
  });

  const [cabinets, setCabinets] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();


  const [loadingCabinets, setLoadingCabinets] = useState(true);

  useEffect(() => {
    const fetchCabinets = async () => {
      setLoadingCabinets(true);
      try {
        const res = await axios.get("http://localhost/Backend/Patient/GetCabinets.php");
        if (res.data.success) {
          setCabinets(res.data.cabinets);
        } else {
          alert("Erreur : " + (res.data.error || "Impossible de charger les cabinets"));
        }
      } catch (err) {
        alert("Erreur de connexion au serveur. Vérifie que ton backend est lancé !");
        console.error(err);
      } finally {
        setLoadingCabinets(false);
      }
    };

    fetchCabinets();
  }, []);

  useEffect(() => {
    if (formData.cabinet_id) {
      const fetchDoctors = async () => {
        try {
          const res = await axios.get(
            `http://localhost/Backend/Patient/GetDoctors.php?cabinet_id=${formData.cabinet_id}` // 3nd Doctor 
          );
          setDoctors(res.data);
        } catch (err) {
          setDoctors([]);
        }
      };
      fetchDoctors();
    } else {
      setDoctors([]);
    }
  }, [formData.cabinet_id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.user_id) {
      alert("User not logged in");
      navigate("/Access/Login");
      return;
    }

    if (!formData.cabinet_id || !formData.doctor_id || !formData.date || !formData.time || !formData.reason.trim()) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    setSubmitting(true);
    try {
      const res = await axios.post("http://localhost/Backend/patient/AddAppointment.php", {
        patient_id: user.user_id,
        cabinet_id: parseInt(formData.cabinet_id),
        doctor_id: parseInt(formData.doctor_id),
        date: formData.date,
        time: formData.time,
        reason: formData.reason.trim(),
      });

      if (res.data.success) {
        alert(res.data.message);
        navigate("/Patient/Appointement");
      } else {
        alert("Error: " + res.data.error);
      }
    } catch (err) {
      const msg = err.response?.data?.error || "Erreur lors de l'envoi de la demande";
      alert("Erreur : " + msg);
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="patient-layout">
      <Sidebar role="patient" />
      <div className="main-content">
        <Navbar title="Add Appointment" username="Walid" />

        <div className="appointment-container">
          <h2 className="page-title">Request a New Appointment</h2>
          <p className="page-subtitle">
            Fill in the details below to request an appointment with one of our doctors.
          </p>

          <form className="appointment-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Choose Cabinet</label>
              <select
                name="cabinet_id"
                value={formData.cabinet_id}
                onChange={handleChange}
                required
                disabled={loadingCabinets}
              >
                <option value="">
                  {loadingCabinets ? "Chargement des cabinets..." : "Sélectionner un cabinet"}
                </option>
                {cabinets.map((cab) => (
                  <option key={cab.cabinet_id} value={cab.cabinet_id}>
                    {cab.cabinet_name} ({cab.doctor_count} docteur{cab.doctor_count > 1 ? 's' : ''})
                    {cab.cabinet_location && ` - ${cab.cabinet_location}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="doctor">Choose Doctor</label>
              <select
                name="doctor_id"
                id="doctor"
                value={formData.doctor_id}
                onChange={handleChange}
                required
              >
                <option value="">Select a doctor</option>
                {doctors.map((doc) => (
                  <option key={doc.doctor_id} value={doc.doctor_id}>
                    {doc.name} - {doc.specialty}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="time">Time</label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reason">Reason for Appointment</label>
              <textarea
                id="reason"
                name="reason"
                rows="4"
                placeholder="Describe your symptoms or reason..."
                value={formData.reason}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div id="btns" >
              <HashLink to="/Patient/Appointement">
                <BackButton />
              </HashLink>
              <button type="submit" className="submit-btn" disabled={submitting}>
                {submitting ? "Sending..." : "Request Appointment"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Addappointement;
