import React from "react";  
import logo from "./assets/image.png";
import "./Home.css";



function Home() {
  return (
    <>

    <section className="top">
      <div id="left">
        <img src={logo} style={{height: "40px" , width : "40px" }}></img>
        <h3>Medical app</h3>
      </div>
      <div id="right">
        <nav>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <button id="login">Login</button>
            <button id="signup">Sign Up</button>
          </ul>
        </nav>
        
      </div>
    </section>

    <section className="midd">
      <div id="mainpic">
          <div id="firstmsg">
            <h4>
              24/7 urgent care and online doctors available
            </h4>
            <p>Get convenient , high quality virtual care including everyday urgent , and mental health care  </p>
          </div>
      </div>
      <div id="boxes">
        <div id="box">
          <h4>Our Doctors</h4>
          <p>the cabinet includes 4 official doctors , each one has been chosen carefully and with experience</p>
        </div>
        <div id="box">
          <h4>Our Cabinet</h4>
        </div>
        <div id="box">
          <h4>Online Appointment</h4>
        </div>
      </div>


    </section>

    <section className="bottom">
      <footer>
        <nav id="footernav">
          <ul>
            <li></li>
          </ul>
        </nav>
        <p>&copy; 2025 All Rights Are Reserved</p>
      </footer>
    </section>

    <div>
      <h1>Welcome to the Medical App</h1>
      <p>Your health is our priority. Use this app to manage your medical records, appointments, and more.</p>

      

    </div>
    </>
  );
}
export default Home;