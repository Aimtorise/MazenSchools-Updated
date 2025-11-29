import React, { useEffect } from 'react';
import './Features.css';
import turkishInfraImg from '../../Image/img/mazen-students-classroom.png';
import techLearningImg from '../../Image/img/stat_card_students_2_1764232270124.png';
import teneffusImg from '../../Image/img/stat_card_students_4_1764232308919.png';
import holisticDevImg from '../../Image/img/stat_card_students_3_1764232287522.png';
import ethicalLeadershipImg from '../../Image/img/mazen_students_leadership_1764328038791.png';
import openSystemImg from '../../Image/img/mazen_students_collaboration_1764328053462.png';

const featuresData = [
    {
        id: 1,
        title: "Turkish Based Infra-Structure",
        description: "Our campuses are architectural masterpieces designed by renowned Turkish architects. We believe that the environment shapes the mind, which is why our facilities are built to inspire creativity and foster a love for learning. From spacious, well-lit classrooms to modern recreational areas, every corner of Mazen Schools is crafted to provide a premium educational experience.",
        image: turkishInfraImg,
        align: "left"
    },
    {
        id: 2,
        title: "Total Technology Based Learning",
        description: "We prepare our students for the future by integrating cutting-edge technology into every aspect of their education. Our smart classrooms, advanced computer labs, and digital learning platforms ensure that students are not just consumers of technology, but creators and innovators. Interactive learning tools make complex concepts easy to grasp and keep students engaged.",
        image: techLearningImg,
        align: "right"
    },
    {
        id: 3,
        title: "Teneffüs (Active Breaks)",
        description: "Inspired by the Turkish education model, 'Teneffüs' is a 10-minute active break after every 40 minutes of class. This scientifically proven approach refreshes the mind, reduces stress, and boosts concentration. Students return to class energized and ready to learn, making the academic day more productive and enjoyable.",
        image: teneffusImg,
        align: "left"
    },
    {
        id: 4,
        title: "Holistic Child Development",
        description: "At Mazen Schools, we look beyond grades. Our in-house clinical psychologists and counselors work closely with students to support their emotional, social, and psychological well-being. We nurture confidence, empathy, and resilience, ensuring that every child grows into a well-balanced and happy individual.",
        image: holisticDevImg,
        align: "right"
    },
    {
        id: 5,
        title: "Ethical Leadership Program",
        description: "We are shaping the leaders of tomorrow. Our unique Ethical Leadership Program instills strong moral values, citizenship, and a sense of responsibility. Through debates, community service, and leadership roles, students learn to lead with integrity and make a positive impact on society.",
        image: ethicalLeadershipImg,
        align: "left"
    },
    {
        id: 6,
        title: "Open System Approach",
        description: "Education is a partnership. Our Open System Approach fosters deep collaboration between the school and families. We maintain transparent communication about student progress and involve parents in the learning journey. Additionally, our joint ventures with professional organizations provide students with real-world exposure.",
        image: openSystemImg,
        align: "right"
    }
];

const Features = () => {
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.2 });

        document.querySelectorAll('.feature-row').forEach(row => {
            observer.observe(row);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="features-page">
            <div className="features-hero">
                <div className="features-hero-content">
                    <h1>Our Prime Features</h1>
                    <p>Discover the six pillars that make Mazen Schools a world-class institution</p>
                </div>
            </div>

            <div className="container">
                <div className="features-list">
                    {featuresData.map((feature) => (
                        <div key={feature.id} className={`feature-row ${feature.align}`}>
                            <div className="feature-content">
                                <div className="feature-number">0{feature.id}</div>
                                <h2>{feature.title}</h2>
                                <p>{feature.description}</p>
                            </div>
                            <div className="feature-image-wrapper">
                                <img src={feature.image} alt={feature.title} className="feature-image" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Features;
