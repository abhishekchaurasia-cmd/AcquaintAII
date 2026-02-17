import PageHeader from '../components/PageHeader';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <PageHeader
                title="About Us"
                subtitle="Empowering professionals and organizations through world-class training."
                image="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1600"
            />

            <section className="about-content section">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-text fade-in delay-200">
                            <h2>About AcquaintAll</h2>
                            <h5>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</h5>
                            <p>
                                It is time to be agile and deliver services what the customers are really looking for as the IT and communication industry is advancing at an exceptionally great pace. We help individuals and organization build up a highly trained, experienced workforce.
                            </p>
                            <p>
                                There is an obligation to combat the needs of these advanced technologies and the industry's requirements so It is crucial to stay up to date with certifications and courses. We know and understands the significance of certified professionals in the industry. Therefore, we aim to fulfil this particular need by imparting quality training.
                            </p>
                            <p>
                                We at Acquaintall aim to be the most preferred training organization globally and be agile in making professionals adapt to the landscape of a highly challenging IT industry environment. Acquaintall is one of the finest IT training organization. We believe in delivering quality training and customer retention with the same. Our forte is experienced and professional trainers who have industry wide experience and are all certified trainers. We offer more the latest training courses and prepare you for the in Demand skills.
                            </p>
                        </div>
                        <div className="about-image fade-in delay-300">
                            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" alt="Team working together" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="values-section section">
                <div className="container">
                    <div className="section-title">
                        <h2>Our Values</h2>
                        <p>The core principles that guide our work and commitment to you.</p>
                    </div>
                    <div className="values-grid">
                        <div className="value-card">
                            <h3>Customer Focus</h3>
                            <p>We at Acquaintall are focussed at understanding customers requirement and giving them the best of services to deliver value to them.</p>
                        </div>
                        <div className="value-card">
                            <h3>Accountability</h3>
                            <p>We take the onus of the work expected from us and do not involve ourself in the blame game.</p>
                        </div>
                        <div className="value-card">
                            <h3>Honesty and Integrity</h3>
                            <p>We work on the pedal of honesty and strong moral principles. Hence, we aim to deliver our work with utmost honesty and transparency. Our team works with the principles of Integrity, Sincerity and Trust.</p>
                        </div>
                        <div className="value-card">
                            <h3>Respect all Religion</h3>
                            <p>We do not judge individuals based on religion, we just help them grow by educating them.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
