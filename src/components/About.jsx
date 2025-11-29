import React, { useState, useEffect } from 'react';
import './About.css';
import studentImg1 from '../../Image/img/stat_card_students_1_1764232250888.png';
import studentImg2 from '../../Image/img/stat_card_students_2_1764232270124.png';
import studentImg3 from '../../Image/img/stat_card_students_3_1764232287522.png';
import studentImg4 from '../../Image/img/stat_card_students_4_1764232308919.png';

const About = () => {
    const [counters, setCounters] = useState({
        years: 0,
        cities: 0,
        campuses: 0,
        students: 0
    });

    useEffect(() => {
        const targets = { years: 8, cities: 5, campuses: 12, students: 5000 };
        const duration = 2000;
        const steps = 60;
        const interval = duration / steps;

        const timer = setInterval(() => {
            setCounters(prev => {
                const newCounters = { ...prev };
                let allComplete = true;

                Object.keys(targets).forEach(key => {
                    if (prev[key] < targets[key]) {
                        const increment = Math.ceil(targets[key] / steps);
                        newCounters[key] = Math.min(prev[key] + increment, targets[key]);
                        allComplete = false;
                    }
                });

                if (allComplete) clearInterval(timer);
                return newCounters;
            });
        }, interval);

        // Scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.2 });

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });

        return () => {
            clearInterval(timer);
            observer.disconnect();
        };
    }, []);

    return (
        <section className="about-section" id="about">
            {/* Hero Section */}
            <div className="about-hero">
                <div className="about-hero-overlay"></div>
                <div className="container">
                    <div className="about-hero-content">
                        <div className="about-badge">About Mazen Schools</div>
                        <h1 className="about-hero-title">
                            Nurturing <span className="gradient-text">Pure Minds</span> for a Brighter Tomorrow
                        </h1>
                        <p className="about-hero-subtitle">
                            The word "MAZEN" is derived from The Holy Qur'an, meaning "pure raindrops."
                            Our philosophy is to bring pure practices in the field of education to nourish students' minds.
                        </p>
                    </div>
                </div>
            </div>

            {/* Mission & Vision */}
            <div className="about-mission-vision">
                <div className="container">
                    <div className="mission-vision-grid">
                        <div className="mission-card animate-on-scroll">
                            <div className="mission-icon">🎯</div>
                            <h2>Our Mission</h2>
                            <p>
                                Since 2017, Mazen Schools has served as a distinguished institution in education,
                                dedicated to developing future leaders who act as responsible citizens of the community
                                rather than individual experts. We combine academic excellence with character development
                                to create well-rounded individuals ready to face global challenges.
                            </p>
                        </div>
                        <div className="vision-card animate-on-scroll">
                            <div className="vision-icon">🌟</div>
                            <h2>Our Vision</h2>
                            <p>
                                To be a premier educational institution that sets the standard for holistic learning,
                                where every student discovers their potential and develops into ethical leaders.
                                We envision a future where Mazen graduates are recognized globally for their academic
                                excellence, moral integrity, and commitment to positive social change.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Statistics Section */}
            <div className="about-stats animate-on-scroll">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-number">{counters.years}+</div>
                            <div className="stat-label">Years of Excellence</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">{counters.cities}+</div>
                            <div className="stat-label">Cities</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">{counters.campuses}+</div>
                            <div className="stat-label">Campuses</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">{counters.students.toLocaleString()}+</div>
                            <div className="stat-label">Students</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Core Pillars */}
            <div className="about-pillars animate-on-scroll">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Our Educational Pillars</h2>
                        <p className="section-subtitle">Three foundational programs that define excellence at Mazen Schools</p>
                    </div>

                    <div className="pillars-grid">
                        <div className="pillar-card">
                            <div className="pillar-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                    <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
                                </svg>
                            </div>
                            <h3>Holistic Child Development (HCD)</h3>
                            <p>
                                A comprehensive approach focusing on intellectual, emotional, social, physical,
                                and spiritual growth. We nurture every aspect of a child's personality through
                                integrated learning experiences.
                            </p>
                            <ul className="pillar-features">
                                <li>✓ Character Building Programs</li>
                                <li>✓ Sports & Physical Education</li>
                                <li>✓ Arts & Creative Expression</li>
                                <li>✓ In-House Counseling Services</li>
                            </ul>
                        </div>

                        <div className="pillar-card featured">
                            <div className="pillar-badge">Featured</div>
                            <div className="pillar-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            </div>
                            <h3>Ethical Leadership Program (ELP)</h3>
                            <p>
                                Developing tomorrow's leaders with strong moral values and ethical principles.
                                Our program instills responsibility, integrity, and compassion in every student.
                            </p>
                            <ul className="pillar-features">
                                <li>✓ Leadership Skills Training</li>
                                <li>✓ Community Service Projects</li>
                                <li>✓ Ethical Decision Making</li>
                                <li>✓ Public Speaking & Debate</li>
                            </ul>
                        </div>

                        <div className="pillar-card">
                            <div className="pillar-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="2" y="3" width="20" height="14" rx="2" />
                                    <line x1="8" y1="21" x2="16" y2="21" />
                                    <line x1="12" y1="17" x2="12" y2="21" />
                                </svg>
                            </div>
                            <h3>Total Technology Based Learning (TTBL)</h3>
                            <p>
                                State-of-the-art digital infrastructure with interactive learning tools,
                                smart classrooms, and innovative teaching methodologies preparing students
                                for the digital age.
                            </p>
                            <ul className="pillar-features">
                                <li>✓ Smart Interactive Classrooms</li>
                                <li>✓ Digital Learning Platforms</li>
                                <li>✓ STEM & Robotics Labs</li>
                                <li>✓ Coding & Programming</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Infrastructure Highlight */}
            <div className="about-infrastructure">
                <div className="container">
                    <div className="infrastructure-content">
                        <div className="infrastructure-text">
                            <h2>World-Class Infrastructure</h2>
                            <p>
                                Our campuses are designed by renowned Turkish architects, featuring modern
                                facilities that create an optimal learning environment. Every detail is
                                crafted to inspire creativity, collaboration, and academic excellence.
                            </p>

                            <div className="infrastructure-features">
                                <div className="feature-item">
                                    <img src={studentImg1} alt="Turkish Architecture" className="feature-icon-img" />
                                    <div>
                                        <h4>Turkish Architecture</h4>
                                        <p>Beautifully designed campuses</p>
                                    </div>
                                </div>
                                <div className="feature-item">
                                    <img src={studentImg2} alt="Modern Labs" className="feature-icon-img" />
                                    <div>
                                        <h4>Modern Labs</h4>
                                        <p>Science, computer & innovation labs</p>
                                    </div>
                                </div>
                                <div className="feature-item">
                                    <img src={studentImg3} alt="Resource Centers" className="feature-icon-img" />
                                    <div>
                                        <h4>Resource Centers</h4>
                                        <p>Extensive libraries & learning spaces</p>
                                    </div>
                                </div>
                                <div className="feature-item">
                                    <img src={studentImg4} alt="Sports Facilities" className="feature-icon-img" />
                                    <div>
                                        <h4>Sports Facilities</h4>
                                        <p>Indoor & outdoor athletic areas</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="infrastructure-visual">
                            <div className="visual-card card-1"></div>
                            <div className="visual-card card-2"></div>
                            <div className="visual-card card-3"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Call to Action */}
            <div className="about-cta">
                <div className="container">
                    <div className="cta-content">
                        <h2>Join the Mazen Family</h2>
                        <p>Discover how we can help your child reach their full potential</p>
                        <div className="cta-buttons">
                            <button className="btn btn-primary">Schedule a Visit</button>
                            <button className="btn btn-outline">Download Prospectus</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
