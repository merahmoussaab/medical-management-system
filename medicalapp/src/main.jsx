import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SuperAdminDashboard from "./SuperAdmin/Dashboard";
import ManageDoctors from "./SuperAdmin/ManageDoctors";
import ManageAssistants from "./SuperAdmin/ManageAssistants";
import EditDoctor from "./SuperAdmin/EditDoctor";
import EditAssistant from "./SuperAdmin/EditAssistant";
import Homepage from "./Home";
import Login from "./Doctor/login";
import DoctorDashboard from "./Doctor/Dashboard";
import Availability from "./Doctor/availability ";
import ManagePatients from "./Doctor/Managepatients";
import PatientInfo from "./Doctor/patientinfo";
import ModifyPatient from "./Doctor/Modifypatient";






function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h2>Select Role</h2>
      <button onClick={() => navigate("/super-admin")} style={btnStyle}>Super Admin</button>
      <button onClick={() => navigate("/Doctor/login")} style={btnStyle}>Doctor</button>
    </div>
  );
}

const btnStyle = {
  margin: "10px",
  padding: "10px 20px",
  fontSize: "16px",
  cursor: "pointer"
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/Doctor/login" element={<Login />} />
        <Route path="/Doctor/Dashboard" element={<DoctorDashboard />} />
        <Route path="/Doctor/availability" element={<Availability />} />
        <Route path="/Doctor/Managepatients" element={<ManagePatients />} />
        <Route path="/Doctor/patientinfo" element={<PatientInfo />} />
        <Route path="/Doctor/Modifypatient" element={<ModifyPatient />} />
        <Route path="/super-admin" element={<SuperAdminDashboard />} />
        <Route path="/super-admin/manage-doctors" element={<ManageDoctors />} />
        <Route path="/super-admin/manage-assistants" element={<ManageAssistants />} />
        <Route path="/super-admin/edit-doctor" element={<EditDoctor />} />
        <Route path="/super-admin/edit-assistant" element={<EditAssistant />} />
       

      </Routes>
    </Router>
  );
}

export default App;