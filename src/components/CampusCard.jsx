import React from 'react';
import './CampusCard.css';

const CampusCard = ({ campus }) => {
    return (
        <div className="campus-card">
            <div className="campus-image-container">
                <img src={campus.image} alt={campus.name} className="campus-image" />
                <div className="campus-badge">{campus.city}</div>
            </div>
            <div className="campus-content">
                <h3 className="campus-name">{campus.name}</h3>
                <div className="campus-details">
                    <div className="detail-item">
                        <span className="icon">📍</span>
                        <span className="text">{campus.address}</span>
                    </div>
                    <div className="detail-item">
                        <span className="icon">📞</span>
                        <span className="text">{campus.phone}</span>
                    </div>
                    <div className="detail-item">
                        <span className="icon">✉️</span>
                        <span className="text">{campus.email}</span>
                    </div>
                </div>
                <div className="campus-features">
                    {campus.features.slice(0, 3).map((feature, index) => (
                        <span key={index} className="feature-tag">{feature}</span>
                    ))}
                </div>
                <button className="btn btn-outline btn-sm btn-block">View Details</button>
            </div>
        </div>
    );
};

export default CampusCard;
