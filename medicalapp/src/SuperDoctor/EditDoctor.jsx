import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { SaveButton, BackButton } from "../components/buttons";
import { HashLink } from "react-router-hash-link";
import "../main.css";
import "../SuperAdmin/superadmin.css";

function SDoctorEditDoctors() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [cabinets, setCabinets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initialize with passed state for instant load
  const [doctor, setDoctor] = useState(location.state?.doctor || {
    name: "",
    email: "",
    phone: "",
    specialty: "",
    startDate: "",
    experience: { years: 0, months: 0 },
    cabinet_id: "",
    isSuperDoctor: false
  });

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        const res = await axios.get(`http://localhost/Backend/SuperDoctor/edit_doctor.php?id=${id}`, {
          withCredentials: true
        });

        if (res.data.success) {
          // This line fills the dropdown
          setCabinets(res.data.cabinets || []);

          // This ensures the form is filled even if you refresh the page
          if (res.data.doctor) {
            setDoctor(res.data.doctor);
          }
        }
      } catch (err) {
        console.error("Fetch error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPageData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDoctor(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `http://localhost/Backend/SuperDoctor/edit_doctor.php?id=${id}`,
        doctor,
        { withCredentials: true }
      );
      if (res.data.success) {
        alert("✅ Doctor updated successfully!");
        navigate("/SuperDoctor/ManageDoctors");
      } else {
        alert(res.data.error || "Update failed");
      }
    } catch (err) {
      alert("Server error during save");
    }
  };

  // If loading and we don't have doctor data yet, show loading
  if (loading && !doctor.name && cabinets.length === 0) {
    return (
      <Layout role="superdoctor">
        <Navbar title="Edit Doctor" />
        <div className="dashboard-container">Loading...</div>
      </Layout>
    );
  }

  return (
    <Layout role="superdoctor">
      <Navbar title="Edit Doctor" username="Super Doctor" />
      <div className="dashboard-container">
        <div className="edit-profile-card">
          <h2 className="edit-title">Edit Doctor Details</h2>
          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={doctor.name || doctor.fullname || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={doctor.email || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={doctor.phone || doctor.pn || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Specialty *</label>
              <input
                type="text"
                name="specialty"
                value={doctor.specialty || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Assign to Cabinet *</label>
              <select
                name="cabinet_id"
                value={doctor.cabinet_id || ""}
                onChange={handleChange}
                required
              >
                <option value="">-- Select Cabinet --</option>
                {cabinets.length > 0 ? (
                  cabinets.map(c => (
                    <option key={c.cabinet_id} value={c.cabinet_id}>
                      {c.cabinet_name}
                    </option>
                  ))
                ) : (
                  <option disabled>No cabinets found</option>
                )}
              </select>
            </div>

            <div className="form-button">
              <HashLink to="/SuperDoctor/ManageDoctors">
                <BackButton />
              </HashLink>
              <SaveButton type="submit" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default SDoctorEditDoctors;