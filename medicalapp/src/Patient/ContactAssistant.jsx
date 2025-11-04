import React from "react";
import "./ContactAssistant.css";
import Sidebar from "../components/sidebar";
import Layout from "../components/layout";
import Navbar from "../components/navbar";

const assistants = [
  { id: 1, nom: "Ali Ben Salah", email: "ali.bensalah@gmail.com", tel: "+213 661 123 456", Specialite: "Cardiologie" },
  { id: 2, nom: "Sara Mansouri", email: "sara.mansouri@gmail.com", tel: "+213 662 789 123", Specialite: "Neurologie" },
  { id: 3, nom: "Khaled Amara", email: "khaled.amara@gmail.com", tel: "+213 663 555 222", Specialite: "ORL" },
  { id: 4, nom: "Nadia Bouzid", email: "nadia.bouzid@gmail.com", tel: "+213 664 987 654" , Specialite: "Dermatologie" },
];

 function ContactAssistant() {
  return (
     <Layout role="patient">
     
      <Navbar title="Patient Dashboard" username="Rezzoug Walid" />

    <div className="contact-page">
      <h1 className="title"> Contact Assistants</h1>
      <div className="assistant-list">
        {assistants.map((a) => (
          <div className="assistant-card" key={a.id}>
            <h3>{a.nom}</h3>
            <p><strong>Phone :</strong> {a.tel}</p>
            <p><strong>Email :</strong> <a href={`mailto:${a.email}`}>{a.email}</a></p>
            <p><strong>Speciality :</strong> {a.Specialite}</p>
          </div>
        ))}
      </div>
    </div>
    </Layout>
  );
}
export default ContactAssistant;