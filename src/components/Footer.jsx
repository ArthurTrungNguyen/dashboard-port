import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="footer-content">
                <div className="footer-logo">DataViz</div>
                <p className="footer-text">Copyright © 2026. All rights reserved.</p>
                <div className="footer-links">
                    <a href="#">Twitter</a>
                    <a href="#">LinkedIn</a>
                    <a href="#">GitHub</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
