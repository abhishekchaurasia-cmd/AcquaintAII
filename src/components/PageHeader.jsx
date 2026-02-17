import React from 'react';
import './PageHeader.css';

const PageHeader = ({ title, subtitle, image }) => {
    const defaultImage = 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600';
    const bgImage = image || defaultImage;

    return (
        <div className="page-header" style={{ backgroundImage: `url(${bgImage})` }}>
            <div className="page-header-overlay"></div>
            <div className="container page-header-content">
                <h1 className="fade-in">{title}</h1>
                {subtitle && <p className="fade-in delay-100">{subtitle}</p>}
            </div>
        </div>
    );
};

export default PageHeader;
