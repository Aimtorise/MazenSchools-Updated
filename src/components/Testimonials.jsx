import React, { useState, useEffect } from 'react';
import './Testimonials.css';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        {
            name: "Ayesha Khan",
            role: "Parent of Grade 5 Student",
            text: "Mazen Schools has transformed my daughter's learning experience. The Turkish architecture and modern facilities create an inspiring environment. The teachers are dedicated and the TTBL system is exceptional!",
            rating: 5
        },
        {
            name: "Muhammad Ali",
            role: "Parent of Grade 8 Student",
            text: "The Ethical Leadership Program has made a remarkable difference in my son's character development. The affordable fees combined with international standards make Mazen Schools the best choice.",
            rating: 5
        },
        {
            name: "Fatima Ahmed",
            role: "Parent of Grade 3 Student",
            text: "I love the Teneffüs break system! My child comes home energized and excited about learning. The Open System approach keeps us well-informed about our child's progress.",
            rating: 5
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [testimonials.length]);

    return (
        <section className="testimonials">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Testimonials</span>
                    <h2>What Parents Say About Us</h2>
                    <p>Hear from families who trust Mazen Schools for their children's education</p>
                </div>

                <div className="testimonials-carousel">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className={`testimonial-card ${index === currentIndex ? 'active' : ''}`}
                        >
                            <div className="quote-icon">"</div>
                            <p className="testimonial-text">{testimonial.text}</p>
                            <div className="testimonial-rating">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <span key={i} className="star">⭐</span>
                                ))}
                            </div>
                            <div className="testimonial-author">
                                <h4>{testimonial.name}</h4>
                                <p>{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="carousel-dots">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => setCurrentIndex(index)}
                        ></button>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
