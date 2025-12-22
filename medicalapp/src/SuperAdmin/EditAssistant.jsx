import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../main.css";
import "./superadmin.css";
import { BackButton, SaveButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import { useParams } from "react-router-dom";

function EditAssistant() {
  const { id } = useParams(); // get assistant ID from URL
  const [cabinets, setCabinets] = useState([]);
  const [allDoctors, setAllDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);

  const [assistant, setAssistant] = useState({
    name: "",
    email: "",
    phone: "",
    cabinet_id: "",
    doctor_ids: []
  });

  const [limit, setLimit] = useState(10);

  // INPUT HANDLER
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Check limit if selecting cabinet
    if (name === 'cabinet_id' && value !== "") {
      const selectedCab = cabinets.find(c => c.cabinet_id === Number(value));
      if (selectedCab && Number(value) !== Number(assistant.cabinet_id)) {
        if (selectedCab.assistant_count >= limit) {
          alert(`This cabinet is full (Max ${limit} assistants).`);
          return;
        }
      }
    }

    setAssistant({ ...assistant, [name]: value });
  };

  const handleDoctorSelect = (e) => {
    const options = e.target.options;
    const selected = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selected.push(Number(options[i].value));
      }
    }
    setAssistant({ ...assistant, doctor_ids: selected });
  };

  // VALIDATIONS
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validateName = (name) => /^[A-Za-z\s]+$/.test(name);
  const validatePhone = (phone) => /^[0-9+\-\s]{7,15}$/.test(phone);

  // FETCH ASSISTANT DATA + CABINETS
  useEffect(() => {
    axios.get(`http://localhost/medicalapp/Backend/SuperAdmin/edit_assistant.php?id=${id}`, { withCredentials: true })
      .then(res => {
        if (!res.data.success) {
          alert(res.data.error || "Failed to load assistant data");
          return;
        }

        // Convert cabinet_id and doctor_ids to numbers
        const assistantData = {
          name: res.data.assistant.name || "",
          email: res.data.assistant.email || "",
          phone: res.data.assistant.phone || "",
          cabinet_id: res.data.assistant.cabinet_id ? Number(res.data.assistant.cabinet_id) : "",
          doctor_ids: (res.data.assistant.doctor_ids || []).map(Number)
        };

        setAssistant(assistantData);

        const cabinetsData = (res.data.cabinets || []).map(c => ({
          ...c,
          cabinet_id: Number(c.cabinet_id),
          assistant_count: Number(c.assistant_count)
        }));

        setCabinets(cabinetsData);

        const doctorsData = (res.data.doctors || []).map(d => ({
          ...d,
          id: Number(d.id),
          cabinet_id: d.cabinet_id ? Number(d.cabinet_id) : null
        }));

        setAllDoctors(doctorsData);

        setLimit(res.data.limit || 10);
      })
      .catch(() => alert("Failed to load assistant data"));
  }, [id]);

  // Filter doctors when cabinet changes
  useEffect(() => {
    if (assistant.cabinet_id && allDoctors.length > 0) {
      const docs = allDoctors.filter(d => d.cabinet_id === assistant.cabinet_id);
      setFilteredDoctors(docs);
    } else {
      setFilteredDoctors([]);
    }
  }, [assistant.cabinet_id, allDoctors]);

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!assistant.name || !assistant.email || !assistant.phone || !assistant.cabinet_id) {
      alert("Please fill in all fields!");
      return;
    }
    if (!validateName(assistant.name)) { alert("Name can only contain letters and spaces"); return; }
    if (!validateEmail(assistant.email)) { alert("Invalid email address"); return; }
    if (!validatePhone(assistant.phone)) { alert("Invalid phone number"); return; }

    try {
      const res = await axios.post(
        `http://localhost/medicalapp/Backend/SuperAdmin/edit_assistant.php?id=${id}`,
        assistant,
        { withCredentials: true }
      );

      if (res.data.success) {
        alert("Assistant updated successfully");
      } else {
        alert(res.data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <Layout role="superadmin">
      <Navbar title="Edit Assistant" username="Super Admin" />
      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Edit Assistant</h2>
          <form className="edit-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" value={assistant.name} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" value={assistant.email} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" name="phone" value={assistant.phone} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Assign to Cabinet</label>
              <select name="cabinet_id" value={assistant.cabinet_id} onChange={handleChange}>
                <option value="">-- Select Cabinet --</option>
                {cabinets.map(c => (
                  <option key={c.cabinet_id} value={c.cabinet_id}>{c.cabinet_name}</option>
                ))}
              </select>
            </div>

            {filteredDoctors.length > 0 && (
              <div className="form-group">
                <label>Assign to Doctors (Hold Ctrl to select multiple)</label>
                <select multiple name="doctor_ids" value={assistant.doctor_ids} onChange={handleDoctorSelect} style={{ height: '100px' }}>
                  {filteredDoctors.map(d => (
                    <option key={d.id} value={d.id}>{d.fullname}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="form-button">
              <SaveButton onClick={handleSubmit} />
              <HashLink to="/super-admin/manage-assistants"><BackButton /></HashLink>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default EditAssistant;
