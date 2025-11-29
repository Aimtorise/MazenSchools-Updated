import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log('Form submitted:', formData);
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    return (
        <div className="contact-page">
            {/* Contact Hero */}
            <div className="contact-hero">
                <div className="contact-hero-content">
                    <h1>Get in Touch</h1>
                    <p>We'd love to hear from you. Reach out to us for any queries or to schedule a visit.</p>
                </div>
            </div>

            <div className="container">
                <div className="contact-wrapper">
                    {/* Contact Info */}
                    <div className="contact-info">
                        <h2>Contact Information</h2>
                        <p className="info-subtitle">Find us at our campus or contact us via phone or email.</p>

                        <div className="info-item">
                            <div className="info-icon">📍</div>
                            <div className="info-details">
                                <h3>Address</h3>
                                <p>Building 834, Street 801, G-14/4, Islamabad</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="info-icon">📞</div>
                            <div className="info-details">
                                <h3>Phone</h3>
                                <p>+92 331 6293601</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="info-icon">📧</div>
                            <div className="info-details">
                                <h3>Email</h3>
                                <p>info@mazenschools.edu.pk</p>
                            </div>
                        </div>

                        <div className="social-connect">
                            <h3>Connect With Us</h3>
                            <div className="social-icons">
                                <a href="#" className="social-icon">FB</a>
                                <a href="#" className="social-icon">IG</a>
                                <a href="#" className="social-icon">TW</a>
                                <a href="#" className="social-icon">YT</a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-container">
                        <h2>Send us a Message</h2>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="John Doe"
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+92 300 1234567"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="subject">Subject</label>
                                <select
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select a subject</option>
                                    <option value="Admissions">Admissions Inquiry</option>
                                    <option value="General">General Inquiry</option>
                                    <option value="Careers">Careers</option>
                                    <option value="Feedback">Feedback</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary btn-block">Send Message</button>
                        </form>
                    </div>
                </div>

                {/* Map Section */}
                <div className="map-section">
                    <h2>Our Location</h2>
                    <div className="map-container">
                        <iframe
                            title="Mazen Schools Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.308894892646!2d72.9567!3d33.6491!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM4JzU2LjgiTiA3MsKwNTcnMjQuMSJF!5e0!3m2!1sen!2s!4v1635765432109!5m2!1sen!2s"
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
