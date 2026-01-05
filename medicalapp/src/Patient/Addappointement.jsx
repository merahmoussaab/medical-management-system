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
       axios.post('http://localhost/Backend/patient/AddAppointment.php', data, {
        withCredentials: true
       });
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
          const fetchCabinets = async () => {
            try {
              const response = await axios.get(
                "http://localhost/Backend/patient/patient_appointment.php",
                { withCredentials: true }
              );

              if (response.data.success) {
                setCabinets(response.data.cabinets);
              }
            } catch (err) {
              console.error(err);
            }
          };

          // Le PHP renvoie directement le tableau des docteurs
          setDoctors(Array.isArray(response.data) ? response.data : []);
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

    if (!formData.cabinet_id || !formData.doctor_id || !formData.date || !formData.time) {
    alert("Veuillez remplir tous les champs obligatoires.");
    return;
  }

 setSubmitting(true);
  try {
    const payload = {
      patient_id: parseInt(userId),
      cabinet_id: parseInt(formData.cabinet_id),
      doctor_id: parseInt(formData.doctor_id),
      date: formData.date,
      time: formData.time,
      reason: formData.reason.trim() || "Non spécifié",
    };

    console.log("Envoi des données:", payload); 

    const res = await axios.post(
      "http://localhost/Backend/patient/GetCabinets.php", 
      payload,
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    console.log("Reponse recue:", res.data); // Pour deboguer   

    if (res.data.success) {
      alert("Rendez-vous créé avec succès !");
      navigate("/Patient/Appointement");
    } else {
      alert("Erreur: " + (res.data.error || "Erreur inconnue"));
    }
  } catch (err) {
    console.error("Erreur complète:", err);
    
    if (err.response) {
      
      console.error("Reponse d'erreur:", err.response.data);
      alert("Erreur serveur: " + (err.response.data.error || err.response.statusText));
    } else if (err.request) {
      
      console.error("Pas de reponse:", err.request);
      alert("Impossible de contacter le serveur. Vérifiez que XAMPP est lancé.");
    } else {
      
      console.error("Erreur:", err.message);
      alert("Erreur: " + err.message);
    }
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
                  <option key={doc.doctor_id} value={doc.doctor_id}>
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