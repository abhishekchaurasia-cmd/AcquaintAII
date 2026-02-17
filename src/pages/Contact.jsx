import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission here
        console.log(formData);
        alert('Message sent!');
    };

    return (
        <div className="contact-page">
            <PageHeader
                title="Contact Us"
                subtitle="Have questions? Reach out to us for a demo or course inquiry."
                image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80&w=1600"
            />

            <div className="container contact-container section">
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <h3>Get in Touch</h3>
                        <p>We are here to answer any questions you may have about our training programs.</p>

                        <div className="info-item">
                            <h4>Email</h4>
                            <p>info@acquaintall.com</p>
                        </div>
                        <div className="info-item">
                            <h4>Phone</h4>
                            <p>+1 234 567 890</p>
                        </div>
                        <div className="info-item">
                            <h4>Address</h4>
                            <p>123 Education Lane, Tech City, TC 90210</p>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your Name"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Your Email"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="subject">Subject</label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Inquiry Subject"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="5"
                                placeholder="How can we help you?"
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
