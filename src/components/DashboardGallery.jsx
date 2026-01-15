import React from 'react';
import './DashboardGallery.css';
import dash1 from '../assets/dashboard-1.png';
import dash2 from '../assets/dashboard-2.png';

const projects = [
    {
        id: 1,
        title: 'Global Sales Tracker',
        category: 'Sales',
        image: dash1,
        description: 'Real-time sales monitoring across international markets.'
    },
    {
        id: 2,
        title: 'Marketing ROI Analytics',
        category: 'Marketing',
        image: dash2,
        description: 'Campaign performance tracking and conversion analysis.'
    },
    {
        id: 3,
        title: 'Financial Health Monitor',
        category: 'Finance',
        image: dash1, // Reusing for demo
        description: 'Cash flow statements and P&L visualizations.'
    },
    {
        id: 4,
        title: 'Executive Overview',
        category: 'Management',
        image: dash2, // Reusing for demo
        description: 'High-level KPI summary for executive decision making.'
    },
];

const DashboardGallery = () => {
    return (
        <section id="dashboards" className="gallery-section">
            <div className="section-header">
                <h2 className="section-title">Featured <span className="highlight-text">Dashboards</span></h2>
                <p className="section-subtitle">Explore interactive data experiences designed for clarity.</p>
            </div>

            <div className="gallery-grid">
                {projects.map((project) => (
                    <div key={project.id} className="gallery-card">
                        <div className="card-image-wrapper">
                            <img src={project.image} alt={project.title} className="card-image" />
                            <div className="card-overlay">
                                <button className="view-btn">View Interactive</button>
                            </div>
                        </div>
                        <div className="card-content">
                            <span className="card-category">{project.category}</span>
                            <h3 className="card-title">{project.title}</h3>
                            <p className="card-desc">{project.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default DashboardGallery;
