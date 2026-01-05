import React, { useState, useEffect } from "react";
import Sidebar from "../components/sidebar";
import Navbar from "../components/navbar";
import "./AddAppointement.css";
import "../main.css";
import { HashLink } from "react-router-hash-link";
import { BackButton } from "../components/buttons";
import { useNavigate } from "react-router-dom";
import axios from "axios";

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
  const [loadingCabinets, setLoadingCabinets] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  // 1. Récupérer les cabinets au montage du composant
  useEffect(() => {
    const fetchCabinets = async () => {
      setLoadingCabinets(true);
      try {
        const res = await axios.get("http://localhost/Backend/Patient/GetCabinets.php");
        if (res.data.success) {
          setCabinets(res.data.cabinets);
        } else {
          console.error("Erreur Backend:", res.data.error);
          alert("Erreur lors du chargement des cabinets.");
        }
      } catch (err) {
        alert("Erreur de connexion. Vérifiez que XAMPP (Apache/MySQL) est lancé.");
        console.error(err);
      } finally {
        setLoadingCabinets(false);
      }
    };
    fetchCabinets();
  }, []);

  // 2. Récupérer les docteurs quand un cabinet est sélectionné
  useEffect(() => {
    if (formData.cabinet_id) {
      const fetchDoctors = async () => {
        try {
          const res = await axios.get(
            `http://localhost/Backend/Patient/GetDoctors.php?cabinet_id=${formData.cabinet_id}`
          );
          // Le PHP renvoie directement le tableau des docteurs
          setDoctors(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
          console.error("Erreur lors du chargement des docteurs", err);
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

    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;
    const userId = user?.user_id || user?.id;

    if (!userId) {
      alert("Veuillez vous reconnecter.");
      navigate("/Access/Login");
      return;
    }

    setSubmitting(true);
    try {
      const res = await axios.post("http://localhost/Backend/patient/AddAppointment.php", {
        patient_id: userId,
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
        alert("Erreur: " + res.data.error);
      }
    } catch (err) {
      alert("Erreur lors de l'envoi de la demande.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="patient-layout">
      <Sidebar role="patient" />
      <div className="main-content">
        <Navbar title="Add Appointment" username="Patient" />

        <div className="appointment-container">
          <h2 className="page-title">Request a New Appointment</h2>
          <form className="appointment-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Choose Cabinet</label>
              <select
                name="cabinet_id"
                value={formData.cabinet_id}
                onChange={handleChange}
                required
              >
                <option value="">
                  {loadingCabinets ? "Loading..." : "Select a cabinet"}
                </option>
                {cabinets.map((cab) => (
                  <option key={cab.cabinet_id} value={cab.cabinet_id}>
                    {cab.cabinet_name} - {cab.cabinet_location}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Choose Doctor</label>
              <select
                name="doctor_id"
                value={formData.doctor_id}
                onChange={handleChange}
                required
                disabled={!formData.cabinet_id}
              >
                <option value="">Select a doctor</option>
                {doctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} ({doc.specialty})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Date</label>
              <input type="date" name="date" onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Time</label>
              <input type="time" name="time" onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Reason</label>
              <textarea name="reason" rows="4" onChange={handleChange} required></textarea>
            </div>

            <div id="btns">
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