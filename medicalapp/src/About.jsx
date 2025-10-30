import React from "react";
import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import logo from "./assets/image.png";
import "./Home.css";

function About() {
  return (
    <>
    <section className="top" style={{backgroundImage: 'none' , backgroundColor: '#f9f9f9'}}>
            <div id="navtop" style={{backgroundColor: '#f9f9f9' , borderBottom: '1px solid #ddd'}}>
                <div id="left">
                <img src={logo} style={{height: "40px" , width : "40px" }}></img>
                <h3>Medical app</h3>
                </div>
                <div id="right">
                <nav>
                    <ul>
                    <li><HashLink smooth to="/">Home</HashLink></li>
                    <li><HashLink smooth to="#">About</HashLink></li>
                    <li><HashLink smooth to="#bottom">Contact</HashLink></li>
                    <button id="login">Login</button>
                    <button id="signup">Sign Up</button>
                    </ul>
                </nav>
                </div>
            </div>
        </section>

        <section className="about">
            <div className="about-header">
                <h2>About Us</h2>
                <p>
                We are a trusted healthcare platform dedicated to improving access to
                quality medical care through technology. Our mission is to connect
                patients with qualified doctors and advanced medical facilities in a
                simple and efficient way.
                </p>
            </div>

            <div className="about-content">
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


        <section id="bottom" className="bottom" >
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
                        <li><HashLink smooth to="/">Home</HashLink></li>
                        <li><HashLink smooth to="#">About</HashLink></li>
                        <li><HashLink smooth to='/#services'>Services</HashLink></li>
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

export default About;
