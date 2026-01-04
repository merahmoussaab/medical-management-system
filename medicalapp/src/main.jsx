
import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import SuperAdminDashboard from "./SuperAdmin/Dashboard";
import ManageDoctors from "./SuperAdmin/ManageDoctors";
import ManageAssistants from "./SuperAdmin/ManageAssistants";
import EditDoctor from "./SuperAdmin/EditDoctor";
import EditAssistant from "./SuperAdmin/EditAssistant";
import Profile from "./SuperAdmin/Profile";
import EditProfile from "./SuperAdmin/EditProfile";
import AddDoctor from "./SuperAdmin/AddDoctor";
import AddAssistant from "./SuperAdmin/AddAssistant";
import Cabinets from "./SuperAdmin/Cabinets";
import AddCabinet from "./SuperAdmin/AddCabinet";
import EditCabinet from "./SuperAdmin/EditCabinet";

import Homepage from "./Home";
import HomeSignup from "./Access/Signup";
import HomeLogin from "./Access/Login";
import Resetpass from "./Access/Resetpass";
import Verifyemail from "./Access/Verifyemail";
import Verifycode from "./Access/Verifycode";
import DoctorDashboard from "./Doctor/Dashboard";

import DoctorMedicalRecord from "./Doctor/Medicalrecord";
import Availability from "./Doctor/availability";
import ManagePatients from "./Doctor/Managepatients";
import Modifypatient from "./Doctor/Modifypatient";
import Addpatient from "./Doctor/Addpatient";
import Appointment from "./Doctor/Appointment";
import Addappointment from "./Doctor/Addappointment";
import Consultation from "./Doctor/Consultations";
import AddConsultation from "./Doctor/Addconsultation";
import ProfileD from "./Doctor/profile";
import Editprofile from "./Doctor/editprofile";
import AppointmentcalendarD from "./Doctor/Appointmentcalendar";
import ViewConsultation from "./Doctor/Viewconsultation";
import ModifyAppointment from "./Doctor/Modifyappointment";
import ViewAppointment from "./Doctor/Viewappointment";
import ModifyConsultation from "./Doctor/Modifyconsultation";
import AssistantDashboard from "./Assistant/Dashboard";
import PatientsList from "./Assistant/PatientsList";
import AddPatient from "./Assistant/AddPatient";
import EditPatient from "./Assistant/EditPatient";
import PatientMedicalRecord from "./Assistant/PatientMedicalRecord";
import AddAppointment from "./Assistant/AddAppointment";
import AppointmentCalendar from "./Assistant/AppointmentCalendar";
import EditAppointment from "./Assistant/EditAppointment";
import AppointmentInfo from "./Assistant/AppointmentInfo";
import SDoctorDashboard from "./SuperDoctor/Dashboard";
import SDoctorManageDoctors from "./SuperDoctor/ManageDoctors";
import SDoctorEditDoctors from "./SuperDoctor/EditDoctor";
import SDoctorManageAssistants from "./SuperDoctor/ManageAssistants";
import SDoctorEditAssistants from "./SuperDoctor/EditAssistant";
import SDoctorManagepatients from "./SuperDoctor/Managepatients";
import SDoctorAppointment from "./SuperDoctor/Appointment";
import SDoctorAddappointment from "./SuperDoctor/Addappointment";
import SDoctorConsultations from "./SuperDoctor/Consultations";
import SDoctorAddConsultation from "./SuperDoctor/Addconsultation";
import SDoctorMedicalrecord from "./SuperDoctor/Medicalrecord";
import SDoctorModifypatient from "./SuperDoctor/Modifypatient";
import SDoctorAddpatient from "./SuperDoctor/Addpatient";
import SDoctorAvailability from "./SuperDoctor/availability";
import SDoctorAddDoctor from "./SuperDoctor/AddDoctor";
import SDoctorAddAssistant from "./SuperDoctor/AddAssistant"
import ProfileSD from "./SuperDoctor/profile";
import EditProfileSD from "./SuperDoctor/Editprofile";
import AppointmentcalendarSD from "./SuperDoctor/Appointmentcalendar";
import ViewConsultationSD from "./SuperDoctor/Viewconsultation";
import ModifyAppointmentSD from "./SuperDoctor/Modifyappointment";
import ViewAppointmentSD from "./SuperDoctor/Viewappointment";
import SModifyConsultaion from "./SuperDoctor/Modifyconsultation";

import Appointement from "./Patient/Appointement";
import ConsultationPatient from "./Patient/Consultation";
import ViewConsultationPatient from "./Patient/Viewconsultation";
import ContactAssistant from "./Patient/ContactAssistant";
import Medicalrecord from "./Patient/Medicalrecord";
import PatientDashboard from "./Patient/Dashboard";
import Addappointement from "./Patient/Addappointement";


import PatientFeedback from "./Patient/Feedback";
import RateDoctor from "./Patient/RateDoctor";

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
        <Route path="/Access/Resetpass" element={<Resetpass />} />
        <Route path="/Access/Verifyemail" element={<Verifyemail />} />
        <Route path="/Access/Verifycode" element={<Verifycode />} />
        <Route path="/Doctor/Dashboard" element={<DoctorDashboard />} />
        <Route path="/Doctor/availability" element={<Availability />} />
        <Route path="/Doctor/ViewMedicalRecords/:id" element={<Medicalrecord />} />
        <Route path="/Doctor/Managepatients" element={<ManagePatients />} />
        <Route path="/Doctor/Modifypatient/:id" element={<Modifypatient />} />
        <Route path="/Doctor/Addpatient" element={<Addpatient />} />
        <Route path="/Doctor/Appointment/:id" element={<Appointment />} />
        <Route path="/Doctor/Addappointment/:id" element={<Addappointment />} />
        <Route path="/Doctor/Consultations/:id" element={<Consultation />} />

        <Route path="/Doctor/Addconsultation" element={<AddConsultation />} />
        <Route path="/Doctor/profile" element={<ProfileD />} />
        <Route path="/Doctor/edit-profile/:id" element={<Editprofile />} />
        <Route path="/Doctor/Appointmentcalendar" element={<AppointmentcalendarD />} />
        <Route path="/Doctor/Viewconsultation/:id" element={<ViewConsultation />} />
        <Route path="/Doctor/Modifyappointment/:id" element={<ModifyAppointment />} />
        <Route path="/Doctor/Viewappointment/:id" element={<ViewAppointment />} />
        <Route path="/Doctor/ModifyConsultation/:consultation_id" element={<ModifyConsultation />} />



        <Route path="/super-admin" element={<SuperAdminDashboard />} />
        <Route path="/super-admin/manage-doctors" element={<ManageDoctors />} />
        <Route path="/super-admin/manage-assistants" element={<ManageAssistants />} />
        <Route path="/super-admin/edit-doctor/:id" element={<EditDoctor />} />
        <Route path="/super-admin/edit-assistant/:id" element={<EditAssistant />} />
        <Route path="/super-admin/profile" element={<Profile />} />
        <Route path="/super-admin/edit-profile" element={<EditProfile />} />
        <Route path="/super-admin/add-doctor" element={<AddDoctor />} />
        <Route path="/super-admin/add-assistant" element={<AddAssistant />} />
        <Route path="/super-admin/cabinets" element={<Cabinets />} />
        <Route path="/super-admin/add-cabinet" element={<AddCabinet />} />
        <Route path="/super-admin/edit-cabinet/:id" element={<EditCabinet />} />

        <Route path="/assistant/dashboard" element={<AssistantDashboard />} />
        <Route path="/assistant/patients" element={<PatientsList />} />
        <Route path="/assistant/patients/add" element={<AddPatient />} />
        <Route path="/assistant/patients/:id/edit" element={<EditPatient />} />
        <Route path="/assistant/patients/:id/medical-record" element={<PatientMedicalRecord />} />
        <Route path="/assistant/appointments" element={<AppointmentCalendar />} />
        <Route path="/assistant/appointments/add" element={<AddAppointment />} />
        <Route path="/assistant/appointments/:id/edit" element={<EditAppointment />} />
        <Route path="/assistant/appointments/:id/view" element={<AppointmentInfo />} />
        <Route path="/Assistant/PatientsList" element={<assistantpatientsList />} />

        <Route path="/SuperDoctor/Dashboard" element={<SDoctorDashboard />} />
<<<<<<< HEAD
        <Route path="/SuperDoctor/ManageDoctors" element={<SDoctorManageDoctors />} />
        <Route path="/SuperDoctor/edit-doctor/:id" element={<SDoctorEditDoctors />} />
=======
        <Route path="/SuperDoctor/edit-doctor/:id" element={<SDoctorManageDoctors />} />
        <Route path="/SuperDoctor/EditDoctor" element={<SDoctorEditDoctors />} />
>>>>>>> 64d9d6f97ee3dcbbf93359865d86b556bc2f6ce2
        <Route path="/SuperDoctor/ManageAssistants" element={<SDoctorManageAssistants />} />
        <Route path="/SuperDoctor/edit-assistant/:id" element={<SDoctorEditAssistants />} />
        <Route path="/SuperDoctor/Managepatients" element={<SDoctorManagepatients />} />
        <Route path="/SuperDoctor/Appointment" element={<SDoctorAppointment />} />
        <Route path="/SuperDoctor/Addapponitment" element={<SDoctorAddappointment />} />
        <Route path="/SuperDoctor/Consultations/:id" element={<SDoctorConsultations />} />
        <Route path="/SuperDoctor/Addconsultation" element={<SDoctorAddConsultation />} />
        <Route path="/SuperDoctor/Medicalrecord" element={<SDoctorMedicalrecord />} />
        <Route path="/SuperDoctor/Modifypatient" element={<SDoctorModifypatient />} />
        <Route path="/SuperDoctor/Addpatient" element={<SDoctorAddpatient />} />
        <Route path="/SuperDoctor/availability" element={<SDoctorAvailability />} />
        <Route path="/SuperDoctor/profile" element={<ProfileSD />} />
        <Route path="/SuperDoctor/Modifyconsultation/:id" element={<SModifyConsultaion />} />
        <Route path="/SuperDoctor/edit-profile" element={<EditProfileSD />} />
        <Route path="/SuperDoctor/Appointmentcalendar" element={<AppointmentcalendarSD />} />
        <Route path="/SuperDoctor/Viewconsultation/:id" element={<ViewConsultationSD />} />
        <Route path="/SuperDoctor/edit-profile/:id" element={<EditProfileSD />} />
        <Route path="/SuperDoctor/add-doctor" element={<SDoctorAddDoctor />} />
        <Route path="/SuperDoctor/add-assistant" element={<SDoctorAddAssistant />} />
        <Route path="/SuperDoctor/Modifyappointment" element={<ModifyAppointmentSD />} />
        <Route path="/SuperDoctor/Viewappointment/:id" element={<ViewAppointmentSD />} />



        <Route path="/Patient/Appointement/:id" element={<Appointement />} />
        <Route path="/Patient/Consultation/:id" element={<ConsultationPatient />} />
        <Route path="/Patient/ViewConsultation/:id" element={<ViewConsultationPatient />} />
        <Route path="/Patient/ContactAssistant" element={<ContactAssistant />} />
        <Route path="/Patient/Medicalrecord" element={<Medicalrecord />} />
        <Route path="/Patient/Dashboard" element={<PatientDashboard />} />
        <Route path="/Patient/Addappointement" element={<Addappointement />} />
        <Route path="/Patient/Feedback" element={<PatientFeedback />} />
        <Route path="/Patient/RateDoctor/:doctorId" element={<RateDoctor />} />



      </Routes>
    </Router>
  );
}

export default App;
