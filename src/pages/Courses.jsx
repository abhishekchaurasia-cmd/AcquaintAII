import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { coursesData } from '../data/courses';
import { Search, Filter } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import './Courses.css';

const Courses = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', ...new Set(coursesData.map(course => course.category))];

    const filteredCourses = useMemo(() => {
        return coursesData.filter(course => {
            const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                course.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    return (
        <div className="courses-page">
            <PageHeader
                title="Our Courses"
                subtitle="Explore our wide range of professional certification programs."
                image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1600"
            />

            <div className="container section">
                <div className="filters-container">
                    <div className="search-box">
                        <Search className="search-icon" size={20} />
                        <input
                            type="text"
                            placeholder="Search courses..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="category-filter">
                        <Filter className="filter-icon" size={20} />
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            {categories.map(category => (
                                <option key={category} value={category}>{category}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {filteredCourses.length > 0 ? (
                    <div className="courses-grid">
                        {filteredCourses.map((course) => (
                            <div key={course.id} className="course-card">
                                <div className="course-header">
                                    <span className="course-category">{course.category}</span>
                                    <h3>{course.title}</h3>
                                </div>
                                <div className="course-body">
                                    <p>{course.description}</p>
                                </div>
                                <div className="course-footer">
                                    <span className="course-duration">Duration: {course.duration}</span>
                                    <Link to={`/courses/${course.id}`} className="btn btn-primary btn-sm">View Details</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="no-results">
                        <h3>No courses found</h3>
                        <p>Try adjusting your search or filter to find what you're looking for.</p>
                        <button
                            className="btn btn-secondary"
                            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Courses;
