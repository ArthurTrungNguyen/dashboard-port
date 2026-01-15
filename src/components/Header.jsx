import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="logo">
                <span className="logo-text">Data</span>
                <span className="logo-highlight">Viz</span>
            </div>

            <nav className="nav-menu">
                <a href="#hero" className="nav-link active">Home</a>
                <a href="#dashboards" className="nav-link">Dashboards</a>
                <a href="#about" className="nav-link">About</a>
                <button className="cta-button">Contact Me</button>
            </nav>
        </header>
    );
};

export default Header;
