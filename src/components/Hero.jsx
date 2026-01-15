import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="hero-content">
                <h1 className="hero-title">
                    Turn Data into <span className="highlight">Decisions</span>
                </h1>
                <p className="hero-subtitle">
                    Expert Power BI solutions that transform complex data into clear,
                    actionable insights for your business.
                </p>
                <div className="hero-actions">
                    <a href="#dashboards" className="primary-btn">View Dashboards</a>
                    <a href="#about" className="secondary-btn">Learn More</a>
                </div>
            </div>
            <div className="hero-visual">
                <div className="glow-orb orb-1"></div>
                <div className="glow-orb orb-2"></div>
            </div>
        </section>
    );
};

export default Hero;
