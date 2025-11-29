import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = ({ onNavigate }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleEnrollClick = (e) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate('enroll-selector');
        }
    };

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <div className="logo">
                    <a href="/" onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('home'); }}>
                        <span className="logo-text">Mazen<span className="highlight">Schools</span></span>
                    </a>
                </div>

                <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
                    <ul className="nav-list">
                        <li><a href="#home" onClick={(e) => { e.preventDefault(); setIsMenuOpen(false); if (onNavigate) onNavigate('home'); }}>Home</a></li>
                        <li><a href="#about" onClick={(e) => { e.preventDefault(); setIsMenuOpen(false); if (onNavigate) onNavigate('about'); }}>About</a></li>
                        <li><a href="#features" onClick={(e) => { e.preventDefault(); setIsMenuOpen(false); if (onNavigate) onNavigate('features'); }}>Features</a></li>
                        <li><a href="#campuses" onClick={(e) => { e.preventDefault(); setIsMenuOpen(false); if (onNavigate) onNavigate('campuses'); }}>Campuses</a></li>
                        <li><a href="#media" onClick={(e) => { e.preventDefault(); setIsMenuOpen(false); if (onNavigate) onNavigate('media'); }}>Media</a></li>
                        <li><a href="#blog" onClick={(e) => { e.preventDefault(); setIsMenuOpen(false); if (onNavigate) onNavigate('blog'); }}>Blog</a></li>
                        <li><a href="#contact" onClick={(e) => { e.preventDefault(); setIsMenuOpen(false); if (onNavigate) onNavigate('contact'); }}>Contact</a></li>
                    </ul>
                    <div className="nav-cta-mobile">
                        <a href="#enroll" className="btn btn-primary" onClick={handleEnrollClick}>Enroll Now</a>
                    </div>
                </nav>

                <div className="header-actions">
                    <a href="#enroll" className="btn btn-primary desktop-only" onClick={handleEnrollClick}>Enroll Now</a>
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
