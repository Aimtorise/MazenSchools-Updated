import React, { useState } from 'react';
import './CampusFinder.css';

const CampusFinder = ({ onNavigate }) => {
    const [searchLocation, setSearchLocation] = useState('');

    const handleSearch = () => {
        if (onNavigate) {
            onNavigate('campuses');
        }
    };

    return (
        <section className="campus-finder section">
            <div className="container">
                <div className="finder-content">
                    <div className="finder-text">
                        <h2 className="section-title">Find a Campus Near You</h2>
                        <p className="section-subtitle">
                            With campuses across Pakistan, there's a Mazen School in your neighborhood.
                            Discover world-class education close to home.
                        </p>
                        <div className="finder-stats">
                            <div className="stat">
                                <span className="stat-number">5</span>
                                <span className="stat-label">Cities</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">12+</span>
                                <span className="stat-label">Campuses</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">3000+</span>
                                <span className="stat-label">Students</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">400+</span>
                                <span className="stat-label">Employees</span>
                            </div>
                        </div>
                    </div>
                    <div className="finder-search">
                        <h3>Search by Location</h3>
                        <div className="search-box">
                            <input
                                type="text"
                                placeholder="Enter your city or area..."
                                value={searchLocation}
                                onChange={(e) => setSearchLocation(e.target.value)}
                            />
                            <button className="btn btn-primary" onClick={handleSearch}>
                                Find Campus
                            </button>
                        </div>
                        <div className="quick-links">
                            <p>Popular locations:</p>
                            <button className="location-tag" onClick={handleSearch}>Islamabad</button>
                            <button className="location-tag" onClick={handleSearch}>Rawalpindi</button>
                            <button className="location-tag" onClick={handleSearch}>Lahore</button>
                            <button className="location-tag" onClick={handleSearch}>Sargodha</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CampusFinder;
