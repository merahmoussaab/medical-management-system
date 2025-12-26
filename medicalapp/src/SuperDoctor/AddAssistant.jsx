import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton, BackButton } from "../components/buttons";
import { useNavigate } from "react-router-dom";

function SDoctorAddAssistant() {
  const navigate = useNavigate();
  const [cabinets, setCabinets] = useState([]);
  const [allDoctors, setAllDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [assistant, setAssistant] = useState({
    name: "", email: "", phone: "", password: "", cabinet_id: "", doctor_ids: []
  });

  useEffect(() => {
    axios.get("http://localhost/Backend/SuperDoctor/add_assistant.php", { withCredentials: true })
      .then(res => {
        if (res.data.success) {
          setCabinets(res.data.cabinets);
          setAllDoctors(res.data.doctors);
        }
      });
  }, []);

  useEffect(() => {
    if (assistant.cabinet_id) {
      setFilteredDoctors(allDoctors.filter(d => d.cabinet_id == assistant.cabinet_id));
      setAssistant(prev => ({ ...prev, doctor_ids: [] }));
    }
  }, [assistant.cabinet_id, allDoctors]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'cabinet_id' && value !== "") {
      const cab = cabinets.find(c => c.cabinet_id == value);
      if (cab && cab.assistant_count >= cab.cabinet_limit) {
        alert(`Cabinet Full! Max is ${cab.cabinet_limit}`);
        return;
      }
    }
    setAssistant(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost/Backend/SuperDoctor/add_assistant.php", assistant, { withCredentials: true });
      if (res.data.success) {
        alert("Assistant added!");
        navigate("/SuperDoctor/ManageAssistants");
      } else {
        alert(res.data.error);
      }
    } catch (err) {
      alert("Error saving assistant.");
    }
  };

  return (
    <Layout role="superdoctor">
      <Navbar title="Add Assistant" username="SuperDoctor" />
      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">New Assistant</h2>
          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" value={assistant.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={assistant.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" value={assistant.password} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Cabinet</label>
              <select name="cabinet_id" value={assistant.cabinet_id} onChange={handleChange} required>
                <option value="">-- Select --</option>
                {cabinets.map(c => (
                  <option key={c.cabinet_id} value={c.cabinet_id}>
                    {c.cabinet_name} ({c.assistant_count}/{c.cabinet_limit})
                  </option>
                ))}
              </select>
            </div>
            {assistant.cabinet_id && filteredDoctors.length > 0 && (
              <div className="form-group">
                <label>Doctors (Ctrl+Click)</label>
                <select multiple value={assistant.doctor_ids} onChange={(e) => setAssistant({ ...assistant, doctor_ids: Array.from(e.target.selectedOptions, o => o.value) })} className="multi-select">
                  {filteredDoctors.map(d => <option key={d.id} value={d.id}>{d.fullname}</option>)}
                </select>
              </div>
            )}
            <div className="form-button">
              <BackButton onClick={() => navigate("/SuperDoctor/ManageAssistants")} />
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default SDoctorAddAssistant;