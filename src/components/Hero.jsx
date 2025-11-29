import React, { useState, useEffect } from 'react';
import './Hero.css';
import heroIllustration from '../assets/images/hero-illustration.png';

const Hero = ({ onNavigate }) => {
    const [typedText, setTypedText] = useState('');
    const [currentStat, setCurrentStat] = useState({ campuses: 0, students: 0, results: 0 });
    const fullText = "International Standard";

    useEffect(() => {
        // Typing effect
        let currentIndex = 0;
        const typingInterval = setInterval(() => {
            if (currentIndex <= fullText.length) {
                setTypedText(fullText.substring(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(typingInterval);
            }
        }, 100);

        // Counter animation
        const duration = 2000;
        const steps = 60;
        const stepDuration = duration / steps;

        const targets = { campuses: 12, students: 3000, results: 100 };
        let step = 0;

        const counterInterval = setInterval(() => {
            step++;
            const progress = step / steps;

            setCurrentStat({
                campuses: Math.floor(targets.campuses * progress),
                students: Math.floor(targets.students * progress),
                results: Math.floor(targets.results * progress)
            });

            if (step >= steps) {
                clearInterval(counterInterval);
                setCurrentStat(targets);
            }
        }, stepDuration);

        return () => {
            clearInterval(typingInterval);
            clearInterval(counterInterval);
        };
    }, []);

    return (
        <section className="hero" id="home">
            <div className="hero-overlay"></div>
            <div className="hero-particles"></div>
            <div className="container hero-content">
                <div className="hero-text">
                    <span className="hero-badge">
                        <span className="badge-icon">🎓</span>
                        Admissions Open 2025
                    </span>
                    <h1 className="hero-title">
                        Pakistan's 1st <span className="text-primary typing-text">{typedText}<span className="cursor">|</span></span> School
                    </h1>
                    <p className="hero-subtitle">
                        Providing quality education and holistic development with affordable fees.
                        Join the best school chain in your area.
                    </p>
                    <div className="hero-buttons">
                        <button onClick={() => onNavigate('enroll-selector')} className="btn btn-primary btn-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                            </svg>
                            Apply Now
                        </button>
                        <button onClick={() => onNavigate('campuses')} className="btn btn-outline btn-lg text-white">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            Find Campus
                        </button>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <span className="stat-number">{currentStat.campuses}+</span>
                            <span className="stat-label">Campuses</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">{currentStat.students}+</span>
                            <span className="stat-label">Students</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">{currentStat.results}%</span>
                            <span className="stat-label">Results</span>
                        </div>
                    </div>
                </div>
                <div className="hero-image-container">
                    <div className="image-glow"></div>
                    <img src={heroIllustration} alt="Students learning" className="hero-image" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
