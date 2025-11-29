import React, { useEffect } from 'react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.feature-card').forEach(el => {
            observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const features = [
        {
            icon: '🏛️',
            title: 'Turkish Architecture',
            description: 'State-of-the-art campuses designed by renowned Turkish architects'
        },
        {
            icon: '💻',
            title: 'TTBL System',
            description: 'Total Technology Based Learning for modern education'
        },
        {
            icon: '☕',
            title: 'Teneffüs Breaks',
            description: '10-minute breaks every 40 minutes for better concentration'
        },
        {
            icon: '👨‍🎓',
            title: 'Ethical Leadership',
            description: 'Building responsible citizens with strong moral values'
        },
        {
            icon: '🤝',
            title: 'Open System',
            description: 'Transparent communication between parents and teachers'
        },
        {
            icon: '💰',
            title: 'Affordable Fees',
            description: 'International standard education at accessible prices'
        }
    ];

    return (
        <section className="why-choose-us">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Why Choose Us</span>
                    <h2>What Makes Mazen Schools Different</h2>
                    <p>Experience education that combines international standards with local values</p>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="feature-icon">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                            <div className="feature-arrow">→</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
