import React from "react";  
import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import logo from "./assets/image.png";
import doc1 from "./assets/doc1.png";
import doc2 from "./assets/doc2.png";
import doc3 from "./assets/doc3.png";
import doc4 from "./assets/doc4.png";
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
          <span><p id="boxdescription">Our medical team consists of highly qualified specialists across multiple fields — including cardiology, pediatrics, neurology, and dermatology — all working together to provide the best possible care with compassion and expertise.</p></span>
        </div>

        <div id="box">
          <h4 id="boxtitle">Advanced Technology</h4>
          <span><p id="boxdescription">Our clinic integrates the latest medical innovations and digital tools to ensure accurate diagnoses, efficient treatments, and a smoother patient experience.</p></span>
        </div>

        <div id="box">
          <h4 id="boxtitle">Our Cabinet</h4>
          <span><p id="boxdescription">Equipped with modern diagnostic tools and advanced medical technology, our cabinet ensures precise evaluations and effective treatments in a clean, comfortable, and patient-friendly environment.</p></span>
        </div>

      </div>

      <h3 id="titlefordocs">Our Doctors & Services</h3>

      <div id="docs">
        
        <div id="box">
          <h4 id="boxtitle">Dr. Adam Bensalem</h4>
          <div id="docpic"><img src={doc1}></img> </div>
          <span><p id="docdescription">A dedicated cardiologist committed to diagnosing and treating heart-related conditions with precision and care. Dr. Bensalem combines advanced cardiac knowledge with a calm, reassuring approach, helping patients manage cardiovascular health through preventive care, lifestyle guidance, and innovative treatments.</p></span>
        </div>
      
        <div id="box">
          <h4 id="boxtitle">Dr. Karim Haddad</h4>
          <div id="docpic"><img src={doc2}></img> </div>
          <span><p id="docdescription">A highly analytical neurologist with a passion for understanding the complexities of the human brain and nervous system. Dr. Haddad excels in diagnosing neurological disorders and developing tailored treatment plans that improve patients’ cognitive and physical functions while maintaining dignity and quality of life.</p></span>
        </div>        
      
        <div id="box">
          <h4 id="boxtitle">Dr. Lina Mokrani</h4>
          <div id="docpic"><img src={doc3}></img> </div>
          <span><p id="docdescription">A warm and attentive pediatrician who focuses on the holistic well-being of children. Dr. Mokrani is known for her gentle communication and ability to build trust with both young patients and their families, ensuring that every child receives compassionate, personalized healthcare from infancy through adolescence.</p></span>
        </div>          
      
        <div id="box">
          <h4 id="boxtitle">Dr. Sarah Amrane</h4>
          <div id="docpic"><img src={doc4}></img> </div>
          <span><p id="docdescription">A detail-oriented dermatologist specializing in skin health, aesthetics, and preventive care. Dr. Amrane combines medical expertise with a creative touch, helping patients enhance their confidence through evidence-based treatments that promote healthy, radiant skin and long-term dermatological wellness.</p></span>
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
