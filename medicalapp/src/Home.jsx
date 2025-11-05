import React from "react";  
import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import logo from "./assets/image.png";
import "./Home.css";


function Home() {
  return (
    <>
    
    <section className="top">
      <div id="navtop">
        <div id="left">
          <img src={logo} style={{height: "40px" , width : "40px" }}></img>
          <h3>Medical app</h3>
        </div>
        <div id="right">
          <nav>
            <ul>
              <li><HashLink smooth to="#">Home</HashLink></li>
              <li><HashLink smooth to="#services">Services</HashLink></li>
              <li><HashLink smooth to="#about">About</HashLink></li>
              <li><HashLink smooth to="#Pricing">Pricing</HashLink></li>


              <HashLink to="/Access/Login"><button id="login">Login</button></HashLink>
              <HashLink to="/Access/Signup"><button id="signup">Sign Up</button></HashLink>
            </ul>
          </nav>
        </div>
      </div>

      <div id="bottomoftop">
        <div id="txt">
          <h4 style={{fontWeight:"600"}}>
          24/7 urgent care and online doctors available
          </h4>
          <p>Get convenient , high quality virtual care including everyday urgent , and mental health care  </p>
      
        </div>
      </div>
    </section>


    <section id="services" className="midd">
      <div id="boxes">

        <div id="box">
          <h4 id="boxtitle">Our Doctors</h4>
          <span><p id="boxdescription">we have a group of the best doctors in various medical fields to serve you</p></span>
        </div>

        <div id="box">
          <h4 id="boxtitle">Our Cabinet</h4>
          <span><p id="boxdescription">the cabinet includes modern medical devices that help in diagnosing the case accurately</p></span>
        </div>

        <div id="box">
          <h4 id="boxtitle">Online Appointment</h4>
          <span><p id="boxdescription">you can book an appointment with one of our doctors online easily and quickly</p></span>
        </div>

      </div>

      <h3 id="titlefordocs">Our Doctors & Services</h3>

      <div id="docs">
        
        <div id="box">
          <h4 id="boxtitle">Doc 1</h4>
          <div id="docpic"><img src={logo}></img> </div>
          <span><p id="docdescription">A compassionate and skilled medical doctor specializing in patient-centered care, combining clinical expertise and empathy to provide effective diagnoses and treatments that promote overall health and recovery.</p></span>
        </div>
      
        <div id="box">
          <h4 id="boxtitle">Doc 2</h4>
          <div id="docpic"><img src={logo}></img> </div>
          <span><p id="docdescription">A compassionate and skilled medical doctor specializing in patient-centered care, combining clinical expertise and empathy to provide effective diagnoses and treatments that promote overall health and recovery.</p></span>
        </div>        
      
        <div id="box">
          <h4 id="boxtitle">Doc 3</h4>
          <div id="docpic"><img src={logo}></img> </div>
          <span><p id="docdescription">A compassionate and skilled medical doctor specializing in patient-centered care, combining clinical expertise and empathy to provide effective diagnoses and treatments that promote overall health and recovery.</p></span>
        </div>          
      
        <div id="box">
          <h4 id="boxtitle">Doc 4</h4>
          <div id="docpic"><img src={logo}></img> </div>
          <span><p id="docdescription">A compassionate and skilled medical doctor specializing in patient-centered care, combining clinical expertise and empathy to provide effective diagnoses and treatments that promote overall health and recovery.</p></span>
        </div>

      </div>


    </section>

    <section id="about" className="about">
      <h2>About Us</h2>
      <div className="about-header">
          
          <p>
          We are a trusted healthcare platform dedicated to improving access to
          quality medical care through technology. Our mission is to connect
          patients with qualified doctors and advanced medical facilities in a
          simple and efficient way.
          </p>
      </div><div className="about-content">
          <div className="about-box">
              <img src={logo} alt="Mission" />
              <h4>Our Mission</h4>
              <p>
                  To deliver exceptional healthcare by combining innovation, modern
                  equipment, and compassionate care for every patient.
              </p>
          </div>

          <div className="about-box">
              <img src={logo} alt="Vision" />
              <h4>Our Vision</h4>
              <p>
                  To become a leading digital medical platform that redefines how
                  patients and doctors connect, ensuring better outcomes and
                  accessibility for all.
              </p>
          </div>

          <div className="about-box">
              <img src={logo} alt="Values" />
              <h4>Our Values</h4>
              <p>
                  Compassion, trust, and excellence guide every service we offer to
                  ensure patients receive the best possible care.
              </p>
          </div>
      </div>
    </section>

    <section id="Pricing" className="pricing-section">
  <h2 className="pricing-title">Our Pricing Plans</h2>
  <p className="pricing-subtitle">
    Choose the plan that fits your needs. Transparent pricing — no hidden fees.
  </p>

  <div className="pricing-cards">

    <div className="pricing-card">
      <h3>Free</h3>
      <p className="price">$0<span>/month</span></p>
      <ul>
        <li>1 Doctor Consultation / month</li>
        <li>Access to medical reports</li>
        <li>24/7 chat support</li>
      </ul>
      <button className="pricing-btn">Choose Plan</button>
    </div>

    <div className="pricing-card popular">
      <div className="badge">Most Popular</div>
      <h3>Standard</h3>
      <p className="price">$59<span>/month</span></p>
      <ul>
        <li>5 Doctor Consultations / month</li>
        <li>Priority scheduling</li>
        <li>Medical file uploads</li>
        <li>24/7 chat & phone support</li>
      </ul>
      <button className="pricing-btn">Choose Plan</button>
    </div>

    <div className="pricing-card">
      <h3>Premium</h3>
      <p className="price">$99<span>/month</span></p>
      <ul>
        <li>Unlimited consultations</li>
        <li>Dedicated care assistant</li>
        <li>Advanced diagnostics access</li>
        <li>Full medical record history</li>
      </ul>
      <button className="pricing-btn">Choose Plan</button>
    </div>
  </div>
</section>

    <section id="bottom" className="bottom">
        <footer className="footer">
          <div className="footertop">
            
            <div className="footersec">
              <h3>Medical App</h3>
              <p>
                Providing reliable and accessible healthcare services through
                innovative technology and compassionate care.
              </p>
            </div>

            <div className="footersec">
              <h4>Contact Us</h4>
              <p>📍 Algiers, Algeria</p>
              <p>📧 contact@medicalapp.com</p>
              <p>📞 +213 555 123 456</p>
            </div>

            <div className="footersec">
              <h4>Quick Links</h4>
              <ul>
                <li><HashLink to="#">Home</HashLink></li>
                <li><HashLink smooth to="#about">About</HashLink></li>
                <li><HashLink smooth to="#services">Services</HashLink></li>
              </ul>
            </div>
          </div>

        <div className="footerbottom">
          <p>© 2025 Medical App. All rights reserved.</p>
        </div>
      </footer>


    </section>

    
    </>
  );
}
export default Home;
