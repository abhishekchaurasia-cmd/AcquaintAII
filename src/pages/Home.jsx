import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Book, Users, TrendingUp } from 'lucide-react';
import Testimonials from '../components/Testimonials';
import Stats from '../components/Stats';
import Partners from '../components/Partners';
import './Home.css';

const Home = () => {
    return (
        <div className="home">
            <section className="hero">
                <div className="container hero-content">
                    <h1 className="fade-in">Accelerate Your Career with AcquaintAll</h1>
                    <p className="hero-subtitle fade-in delay-100">
                        Industry-leading training and certification programs designed to help you succeed in the digital age.
                    </p>
                    <div className="hero-buttons fade-in delay-200">
                        <Link to="/courses" className="btn btn-primary">Explore Courses</Link>
                        <Link to="/contact" className="btn btn-secondary">Request Demo</Link>
                    </div>
                </div>
            </section>

            <Partners />

            <section className="features section">
                <div className="container">
                    <div className="section-title">
                        <h2>Why Choose Us?</h2>
                        <p>We provide comprehensive learning solutions for individuals and enterprises.</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <Award className="feature-icon" />
                            <h3>Certified Value</h3>
                            <p>Gain globally recognized certifications that validate your expertise.</p>
                        </div>
                        <div className="feature-card">
                            <Users className="feature-icon" />
                            <h3>Expert Trainers</h3>
                            <p>Learn from industry veterans with years of practical experience.</p>
                        </div>
                        <div className="feature-card">
                            <TrendingUp className="feature-icon" />
                            <h3>Career Growth</h3>
                            <p>Unlock new opportunities and higher earning potential.</p>
                        </div>
                        <div className="feature-card">
                            <Book className="feature-icon" />
                            <h3>Comprehensive Curriculum</h3>
                            <p>Up-to-date content covering the latest industry standards.</p>
                        </div>
                    </div>
                </div>
            </section>

            <Stats />

            <Testimonials />
        </div>
    );
};

export default Home;
