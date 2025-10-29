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

    </section>

    <section className="bottom">

    </section>

    <div>
      <h1>Welcome to the Medical App</h1>
      <p>Your health is our priority. Use this app to manage your medical records, appointments, and more.</p>

      

    </div>
    </>
  );
}
export default Home;