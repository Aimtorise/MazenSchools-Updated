import React, { useState } from 'react';
import CampusCard from './CampusCard';
import './Campuses.css';
import schoolBuilding from '../assets/images/school-building.png';

// Dummy data for campuses
const campusesData = [
    {
        id: 1,
        name: 'Mazen Schools E-11 Campus',
        city: 'Islamabad',
        address: 'Street 1, E-11/4, Islamabad',
        phone: '+92 51 1234567',
        email: 'e11@mazenschools.edu.pk',
        image: schoolBuilding,
        features: ['Swimming Pool', 'Robotics Lab', 'Turf Ground']
    },
    {
        id: 2,
        name: 'Mazen Schools G-13 Campus',
        city: 'Islamabad',
        address: 'Service Road West, G-13/1, Islamabad',
        phone: '+92 51 7654321',
        email: 'g13@mazenschools.edu.pk',
        image: schoolBuilding,
        features: ['Auditorium', 'Science Lab', 'Library']
    },
    {
        id: 3,
        name: 'Mazen Schools PWD Campus',
        city: 'Islamabad',
        address: 'Main PWD Road, Islamabad',
        phone: '+92 51 9876543',
        email: 'pwd@mazenschools.edu.pk',
        image: schoolBuilding,
        features: ['Computer Lab', 'Art Studio', 'Cafeteria']
    },
    {
        id: 4,
        name: 'Mazen Schools Soan Garden',
        city: 'Islamabad',
        address: 'Soan Garden, Islamabad Expressway',
        phone: '+92 51 4567890',
        email: 'soan@mazenschools.edu.pk',
        image: schoolBuilding,
        features: ['Playground', 'Music Room', 'Transport']
    },
    {
        id: 5,
        name: 'Mazen Schools Satellite Town',
        city: 'Rawalpindi',
        address: 'Block B, Satellite Town, Rawalpindi',
        phone: '+92 51 5555555',
        email: 'satellite@mazenschools.edu.pk',
        image: schoolBuilding,
        features: ['Gymnasium', 'Library', 'Science Lab']
    },
    {
        id: 6,
        name: 'Mazen Schools Westridge',
        city: 'Rawalpindi',
        address: 'Westridge 1, Rawalpindi',
        phone: '+92 51 4444444',
        email: 'westridge@mazenschools.edu.pk',
        image: schoolBuilding,
        features: ['Swimming Pool', 'Computer Lab', 'Transport']
    },
    {
        id: 7,
        name: 'Mazen Schools DHA Lahore',
        city: 'Lahore',
        address: 'Sector Y, DHA Phase 3, Lahore',
        phone: '+92 42 1112223',
        email: 'dha@mazenschools.edu.pk',
        image: schoolBuilding,
        features: ['Auditorium', 'Sports Complex', 'Robotics Lab']
    },
    {
        id: 8,
        name: 'Mazen Schools Wapda Town',
        city: 'Lahore',
        address: 'Block F2, Wapda Town, Lahore',
        phone: '+92 42 3334445',
        email: 'wapda@mazenschools.edu.pk',
        image: schoolBuilding,
        features: ['Library', 'Art Studio', 'Cafeteria']
    },
    {
        id: 9,
        name: 'Mazen Schools Sargodha Main',
        city: 'Sargodha',
        address: 'University Road, Sargodha',
        phone: '+92 48 1234567',
        email: 'sargodha@mazenschools.edu.pk',
        image: schoolBuilding,
        features: ['Large Playground', 'Science Lab', 'Transport']
    },
    {
        id: 10,
        name: 'Mazen Schools Sialkot Cantt',
        city: 'Sialkot',
        address: 'Aziz Shaheed Road, Sialkot Cantt',
        phone: '+92 52 1234567',
        email: 'sialkot@mazenschools.edu.pk',
        image: schoolBuilding,
        features: ['Swimming Pool', 'Auditorium', 'Computer Lab']
    }
];

const Campuses = () => {
    const [activeCity, setActiveCity] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const cities = ['All', 'Islamabad', 'Rawalpindi', 'Lahore', 'Sargodha', 'Sialkot'];

    const filteredCampuses = campusesData.filter(campus => {
        const matchesCity = activeCity === 'All' || campus.city === activeCity;
        const matchesSearch = campus.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            campus.address.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCity && matchesSearch;
    });

    return (
        <section className="campuses-page" id="campuses">
            <div className="campuses-hero">
                <div className="container">
                    <h1 className="campuses-title">Our Campuses</h1>
                    <p className="campuses-subtitle">Find a Mazen School near you and join our growing community of excellence.</p>

                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder="Search by campus name or location..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button className="btn btn-primary">Search</button>
                    </div>
                </div>
            </div>

            <div className="container campuses-content">
                <div className="city-filters">
                    {cities.map(city => (
                        <button
                            key={city}
                            className={`filter-btn ${activeCity === city ? 'active' : ''}`}
                            onClick={() => setActiveCity(city)}
                        >
                            {city}
                        </button>
                    ))}
                </div>

                <div className="campuses-grid">
                    {filteredCampuses.length > 0 ? (
                        filteredCampuses.map(campus => (
                            <CampusCard key={campus.id} campus={campus} />
                        ))
                    ) : (
                        <div className="no-results">
                            <h3>No campuses found</h3>
                            <p>Try adjusting your search or filter criteria.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Campuses;
