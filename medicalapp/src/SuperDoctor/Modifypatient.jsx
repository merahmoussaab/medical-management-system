import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BackButton, SaveButton } from "../components/buttons";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import "../Doctor/modifypatient.css";

function ModifyPatient() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    last_name: "",
    email: "",
    pn: "",
    address: "",
    dob: "",
    password: "",
  });

  useEffect(() => {
    if (!id) {
      setError("No patient ID provided.");
      setLoading(false);
      return;
    }

    fetch(`http://localhost/Backend/SuperDoctor/Modifypatient.php?id=${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch patient data.");
        return res.json();
      })
      .then((data) => {
        if (data && !data.error) {
          setFormData({
            name: data.name || "",
            last_name: data.last_name || "",
            email: data.email || "",
            pn: data.pn || "",
            address: data.address || "",
            dob: data.dob || "",
            password: "",
          });
        } else {
          setError(data.error || "Patient not found.");
        }
      })
      .catch((err) => {
        console.error("Error fetching patient:", err);
        setError("Error connecting to server.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.last_name || !formData.email || !formData.pn || !formData.dob) {
      return alert("Please fill in all required fields.");
    }

    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(formData.name) || !nameRegex.test(formData.last_name)) {
      return alert("Names can only contain letters and spaces.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return alert("Please enter a valid email address.");
    }

    const phoneRegex = /^[0-9]{6,15}$/;
    if (!phoneRegex.test(formData.pn)) {
      return alert("Phone number should contain 6-15 digits.");
    }

    // Prepare body (exclude password if empty)
    const body = { id, ...formData };
    if (!formData.password) delete body.password;

    fetch("http://localhost/Backend/SuperDoctor/Modifypatient.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert("✅ Patient information updated successfully!");
          navigate("/SuperDoctor/Managepatients");
        } else {
          alert("❌ Error: " + (data.error || "Update failed"));
        }
      })
      .catch((err) => {
        console.error("Error updating patient:", err);
        alert("❌ Error connecting to server.");
      });
  };

  if (loading) return <div className="loading">Loading patient data...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <Layout role="superdoctor">
      <Navbar title="SuperDoctor Dashboard" username="Dr. Mohamed" />
      <div className="modify-container">
        <div className="main">
          <h2 id="modifytitle">Modify Patient Information</h2>

          <form id="modifyform" onSubmit={handleSubmit}>
            <div id="grp">
              <label>First Name *</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>

            <div id="grp">
              <label>Last Name *</label>
              <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} required />
            </div>

            <div id="grp">
              <label>Email *</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>

            <div id="grp">
              <label>Phone Number *</label>
              <input type="text" name="pn" value={formData.pn} onChange={handleChange} required />
            </div>

            <div id="grp">
              <label>Address</label>
              <input type="text" name="address" value={formData.address} onChange={handleChange} />
            </div>

            <div id="grp">
              <label>Birthdate *</label>
              <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
            </div>

            <div id="grp">
              <label>Password (Leave blank to keep unchanged)</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} />
            </div>

            <div id="btn">
              <BackButton onClick={() => navigate("/SuperDoctor/Managepatients")} />
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default ModifyPatient;
