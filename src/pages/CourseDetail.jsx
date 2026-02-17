import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { coursesData } from '../data/courses';
import { Clock, BarChart, CheckCircle, DollarSign } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import './CourseDetail.css';

const CourseDetail = () => {
    const { id } = useParams();
    const course = coursesData.find(c => c.id === parseInt(id));

    if (!course) {
        return (
            <div className="container section text-center">
                <h2>Course not found</h2>
                <Link to="/courses" className="btn btn-primary">Back to Courses</Link>
            </div>
        );
    }

    return (
        <div className="course-detail-page">
            <PageHeader
                title={course.title}
                subtitle={`Category: ${course.category}`}
                image="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1600"
            />

            <div className="container section">
                <div className="course-detail-grid">
                    <div className="course-main">
                        <div className="course-info-card">
                            <h2>About this Course</h2>
                            <p>{course.longDescription}</p>

                            <div className="course-meta">
                                <div className="meta-item">
                                    <Clock size={20} />
                                    <span>{course.duration}</span>
                                </div>
                                <div className="meta-item">
                                    <BarChart size={20} />
                                    <span>{course.level}</span>
                                </div>
                            </div>
                        </div>

                        <div className="course-syllabus">
                            <h3>What You'll Learn</h3>
                            <ul>
                                {course.syllabus.map((item, index) => (
                                    <li key={index}>
                                        <CheckCircle size={18} className="check-icon" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="course-sidebar">
                        <div className="enrollment-card">
                            <h3>Enroll Now</h3>
                            <div className="price-tag">
                                <DollarSign size={24} />
                                <span>{course.price}</span>
                            </div>
                            <p>Secure your spot in the upcoming batch.</p>
                            <button className="btn btn-primary btn-block">Register</button>
                            <Link to="/contact" className="btn btn-secondary btn-block">Contact Sales</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
