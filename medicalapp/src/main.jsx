import React from "react"; 
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import SuperAdminDashboard from "./SuperAdmin/Dashboard";
import ManageDoctors from "./SuperAdmin/ManageDoctors";
import ManageAssistants from "./SuperAdmin/ManageAssistants";
import EditDoctor from "./SuperAdmin/EditDoctor";
import EditAssistant from "./SuperAdmin/EditAssistant";
import Profile from "./SuperAdmin/Profile";
import EditProfile from "./SuperAdmin/EditProfile";
import Homepage from "./Home";
import HomeSignup from "./Access/Signup"
import HomeLogin from "./Access/Login"
import Login from "./Doctor/login";
import DoctorDashboard from "./Doctor/Dashboard";
import Availability from "./Doctor/availability";
import ManagePatients from "./Doctor/Managepatients";
import Modifypatient from "./Doctor/Modifypatient";
import Addpatient from "./Doctor/Addpatient";
import Appointment from "./Doctor/Appointment";
import Addappointment from "./Doctor/Addappointment";
import Consultation from "./Doctor/Consultations";
import AddConsultation from "./Doctor/Addconsultation";
import Medicalrecord from "./Doctor/Medicalrecord";
import Appointmentcalendar from "./Doctor/Appointmentcalendar";
import Profile from "./Doctor/profile";
import EditProfile from "./Doctor/editprofile";
import AssistantLogin from "./Assistant/login";
import AssistantDashboard from "./Assistant/Dashboard";
import PatientsList from "./Assistant/PatientsList";
import AddPatient from "./Assistant/AddPatient";
import EditPatient from "./Assistant/EditPatient";
import PatientMedicalRecord from "./Assistant/PatientMedicalRecord";
import AddAppointment from "./Assistant/AddAppointment";
import AppointmentCalendar from "./Assistant/AppointmentCalendar";
import patientsList from "./Assistant/PatientsList";
import EditAppointment from "./Assistant/EditAppointment";
import AppointmentInfo from "./Assistant/AppointmentInfo";
import SDoctorDashboard from "./SuperDoctor/Dashboard";
import SDoctorLogin from "./SuperDoctor/Getaccess/Login";

import SDoctorManageDoctors from "./SuperDoctor/ManageDoctors"
import SDoctorEditDoctors from "./SuperDoctor/EditDoctor"
import SDoctorManageAssistants from "./SuperDoctor/ManageAssistants"
import SDoctorEditAssistants from "./SuperDoctor/EditAssistant"
import SDoctorManagepatients from "./SuperDoctor/Managepatients"
import SDoctorAppointment from "./SuperDoctor/Appointment"
import SDoctorAddappointment from "./SuperDoctor/Addappointment"
import SDoctorConsultations from "./SuperDoctor/Consultations"
import SDoctorAddConsultation from "./SuperDoctor/Addconsultation"
import SDoctorMedicalrecord from "./SuperDoctor/Medicalrecord"
import SDoctorModifypatient from "./SuperDoctor/Modifypatient"
import SDoctorAddpatient from "./SuperDoctor/Addpatient"
import SDoctorAvailability from "./SuperDoctor/availability"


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
        <Route path="/Access/Signup" element={<HomeSignup />} />
        <Route path="/Access/Login" element={<HomeLogin />} />
        <Route path="/Doctor/login" element={<Login />} />
        <Route path="/Doctor/Dashboard" element={<DoctorDashboard />} />
        <Route path="/Doctor/availability" element={<Availability />} />
        <Route path="/Doctor/Managepatients" element={<ManagePatients />} />
        <Route path="/Doctor/Modifypatient" element={<Modifypatient />} />
        <Route path="/Doctor/Addpatient" element={<Addpatient />} />
        <Route path="/Doctor/Appointment" element={<Appointment />} />
        <Route path="/Doctor/Addappointment" element={<Addappointment />} />
        <Route path="/Doctor/Consultations" element={<Consultation />} />
        <Route path="/Doctor/Addconsultation" element={<AddConsultation />} />
        <Route path="/Doctor/Medicalrecord" element={<Medicalrecord />} />
        <Route path="/Doctor/Appointmentcalendar" element={<Appointmentcalendar />} />
        <Route path="/Doctor/profile" element={<Profile />} />
        <Route path="/Doctor/editprofile" element={<Editprofile />} />
        
    
        <Route path="/super-admin" element={<SuperAdminDashboard />} />
        <Route path="/super-admin/manage-doctors" element={<ManageDoctors />} />
        <Route path="/super-admin/manage-assistants" element={<ManageAssistants />} />
        <Route path="/super-admin/edit-doctor" element={<EditDoctor />} />
        <Route path="/super-admin/edit-assistant" element={<EditAssistant />} />
        <Route path="/super-admin/profile" element={<Profile />} />
        <Route path="/super-admin/edit-profile" element={<EditProfile />} />
        <Route path="/Assistant/login" element={<AssistantLogin />} />
        <Route path="/Assistant/dashboard" element={<AssistantDashboard />} />
        <Route path="/Assistant/PatientsList" element={<PatientsList />} />
        <Route path="/Assistant/patients/AddPatient" element={<AddPatient />} />
        <Route path="/Assistant/patients/:id/edit" element={<EditPatient />} />
        <Route path="/Assistant/patients/:id/medical-record" element={<PatientMedicalRecord />} />
        <Route path="/Assistant/AppointmentCalendar" element={<AppointmentCalendar />} />
        <Route path="/Assistant/appointments/AddAppointment" element={<AddAppointment />} />
        <Route path="/Assistant/appointments/:id/edit" element={<EditAppointment />} />
        <Route path="/Assistant/appointments/:id/view" element={<AppointmentInfo />} />
        <Route path="/SuperDoctor/Dashboard" element={<SDoctorDashboard />} />
        <Route path="/SuperDoctor/Getaccess/Login" element={<SDoctorLogin />} />
        <Route path="/SuperDoctor/ManageDoctors" element={<SDoctorManageDoctors/>}/>
        <Route path="/SuperDoctor/EditDoctor" element={<SDoctorEditDoctors/>}/>
        <Route path="/SuperDoctor/ManageAssistants" element={<SDoctorManageAssistants/>}/>
        <Route path="/SuperDoctor/EditAssistant" element={<SDoctorEditAssistants/>}/>
        <Route path="/SuperDoctor/Managepatients" element={<SDoctorManagepatients/>}/>
        <Route path="/SuperDoctor/Appointment" element={<SDoctorAppointment/>}/>
        <Route path="/SuperDoctor/Addapponitment" element={<SDoctorAddappointment/>}/>
        <Route path="/SuperDoctor/Consultations" element={<SDoctorConsultations/>}/>
        <Route path="/SuperDoctor/Addconsultation" element={<SDoctorAddConsultation/>}/>
        <Route path="/SuperDoctor/Medicalrecord" element={<SDoctorMedicalrecord/>}/>
        <Route path="/SuperDoctor/Modifypatient" element={<SDoctorModifypatient/>}/>
        <Route path="/SuperDoctor/Addpatient" element={<SDoctorAddpatient/>}/>
        <Route path="/SuperDoctor/availability" element={<SDoctorAvailability/>}/>
      </Routes>
    </Router>
  );
}

export default App;