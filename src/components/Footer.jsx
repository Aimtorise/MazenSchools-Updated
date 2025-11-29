import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <div className="footer-logo">
                            <span className="logo-text text-white">Mazen<span className="highlight">Schools</span></span>
                        </div>
                        <p className="footer-desc">
                            Pakistan's 1st International Standard School with Affordable Fees.
                            Building the future leaders of tomorrow.
                        </p>
                        <div className="social-links">
                            <a href="#" aria-label="Facebook">FB</a>
                            <a href="#" aria-label="Instagram">IG</a>
                            <a href="#" aria-label="Twitter">TW</a>
                            <a href="#" aria-label="YouTube">YT</a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-title">Quick Links</h4>
                        <ul className="footer-links">
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#campuses">Campuses</a></li>
                            <li><a href="#admissions">Admissions</a></li>
                            <li><a href="#careers">Careers</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-title">Campuses</h4>
                        <ul className="footer-links">
                            <li><a href="#">Islamabad</a></li>
                            <li><a href="#">Rawalpindi</a></li>
                            <li><a href="#">Lahore</a></li>
                            <li><a href="#">Sargodha</a></li>
                            <li><a href="#">Sialkot</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-title">Contact Us</h4>
                        <ul className="contact-info">
                            <li>
                                <span className="icon">📞</span>
                                <span>+92 331 6293601</span>
                            </li>
                            <li>
                                <span className="icon">📧</span>
                                <span>info@mazenschools.edu.pk</span>
                            </li>
                            <li>
                                <span className="icon">📍</span>
                                <span>Building 834, Street 801, G-14/4, Islamabad</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Mazen Schools. All rights reserved.</p>
                    <div className="footer-legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms & Conditions</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
