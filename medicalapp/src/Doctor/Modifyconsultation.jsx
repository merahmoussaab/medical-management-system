import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { BackButton, SaveButton } from "../components/buttons";
import { useNavigate, useParams } from "react-router-dom";
import "./modifypatient.css";

function ModifyConsultation() {
  const navigate = useNavigate();
  const { consultation_id } = useParams(); // matches route :consultation_id

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    patient_id: "",
    patient_name: "",
    consultation_date: "",
    diagnosis: "",
    prescription: "",
    notes: "",
  });

  // Fetch consultation from server
  useEffect(() => {
    if (!consultation_id) {
      alert("Consultation ID missing");
      navigate("/Doctor/Managepatients");
      return;
    }

    axios
      .get(`http://localhost/Backend/Doctor/GetConsultation.php?id=${consultation_id}`)
      .then((res) => {
        if (res.data.success) {
          const c = res.data.consultation;
          setFormData({
            patient_id: c.patient_id,
            patient_name: c.patient_name || "",
            consultation_date: c.consultation_date,
            diagnosis: c.consultation_diagnosis,
            prescription: c.consultation_prescription,
            notes: c.consultation_notes || "",
          });
        } else {
          alert(res.data.error || "Failed to fetch consultation");
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Server error fetching consultation");
      });
  }, [consultation_id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = {
      consultation_id,
      patient_id: formData.patient_id,
      consultation_date: formData.consultation_date,
      diagnosis: formData.diagnosis,
      prescription: formData.prescription,
      notes: formData.notes,
      doctor_id: 1, // TEMP: replace with session later
    };

    if (!data.patient_id || !data.consultation_date || !data.diagnosis || !data.prescription) {
      alert("Please fill all required fields.");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost/Backend/Doctor/ModifyConsultation.php",
        data,
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data.success) {
        alert("✅ Consultation updated successfully!");
        navigate(`/Doctor/Consultations/${data.patient_id}`);
      } else {
        alert(res.data.error || "Failed to update consultation");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout role="doctor">
      <Navbar title="Doctor Dashboard" username="Dr. Rayan" />

      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Modify Consultation</h2>

          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>Patient</label>
              <input type="text" value={formData.patient_name} disabled />
              <input type="hidden" name="patient_id" value={formData.patient_id} />
            </div>

            <div id="grp">
              <label>Date *</label>
              <input
                type="date"
                name="date"
                value={formData.consultation_date}
                onChange={(e) =>
                  setFormData({ ...formData, consultation_date: e.target.value })
                }
                required
              />
            </div>

            <div id="grp">
              <label>Diagnosis *</label>
              <input
                type="text"
                name="diagnosis"
                value={formData.diagnosis}
                onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                required
              />
            </div>

            <div id="grp">
              <label>Prescription *</label>
              <textarea
                name="prescription"
                value={formData.prescription}
                onChange={(e) =>
                  setFormData({ ...formData, prescription: e.target.value })
                }
                required
              />
            </div>

            <div id="grp">
              <label>Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>

            <div id="btn">
              <BackButton onClick={() => navigate(-1)} />
              <SaveButton type="submit" disabled={loading} />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default ModifyConsultation;
