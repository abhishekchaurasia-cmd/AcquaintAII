import React from 'react';
import './Testimonials.css';

const testimonials = [
    {
        id: 1,
        name: 'Sarah Johnson',
        role: 'Cybersecurity Analyst',
        content: 'The CISM training was exceptional. The instructor was knowledgeable and the course material was very relevant to my job.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
    },
    {
        id: 2,
        name: 'Michael Chen',
        role: 'Project Manager',
        content: 'I passed my PMP exam on the first try thanks to AcquaintAlls comprehensive preparation course. Highly recommended!',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
    },
    {
        id: 3,
        name: 'Emily Davis',
        role: 'IT Director',
        content: 'We faced a significant skills gap in our IT department. AcquaintAll provided tailored training that boosted our teams efficiency.',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150'
    }
];

const Testimonials = () => {
    return (
        <section className="testimonials section">
            <div className="container">
                <div className="section-title">
                    <h2>Success Stories</h2>
                    <p>Hear from professionals who have advanced their careers with us.</p>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((item) => (
                        <div key={item.id} className="testimonial-card">
                            <div className="testimonial-header">
                                <img src={item.image} alt={item.name} className="testimonial-img" />
                                <div>
                                    <h4>{item.name}</h4>
                                    <p className="role">{item.role}</p>
                                </div>
                            </div>
                            <p className="testimonial-content">"{item.content}"</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
