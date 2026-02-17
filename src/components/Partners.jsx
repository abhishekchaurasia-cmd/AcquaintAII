import React from 'react';
import './Partners.css';

// Using text placeholders for logos to keep it lightweight and verifyable without assets
const partners = [
    'TechCorp', 'InnovateInc', 'GlobalSystems', 'FutureTech', 'CyberSafe', 'EduPro', 'SkillUp'
];

const Partners = () => {
    return (
        <section className="partners-section">
            <div className="container">
                <p className="partners-title">Trusted by leading companies</p>
                <div className="partners-carousel">
                    <div className="partners-track">
                        {[...partners, ...partners].map((partner, index) => (
                            <div key={index} className="partner-logo">
                                <span>{partner}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Partners;
