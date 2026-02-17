import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-section">
                    <h3>AcquaintAll</h3>
                    <p>Empowering professionals with top-tier training and certification programs.</p>
                </div>
                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/about">About</a></li>
                        <li><a href="/courses">Courses</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Connect</h4>
                    <p>Email: info@acquaintall.com</p>
                    <p>Phone: +1 234 567 890</p>

                    <div className="newsletter">
                        <h5>Subscribe to our Newsletter</h5>
                        <div className="input-group">
                            <input type="email" placeholder="Enter your email" />
                            <button className="btn btn-secondary btn-sm">Subscribe</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} AcquaintAll. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
