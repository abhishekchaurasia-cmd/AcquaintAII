import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import './NotFound.css';

const NotFound = () => {
    return (
        <div className="not-found section">
            <div className="container text-center">
                <h1>404</h1>
                <h2>Page Not Found</h2>
                <p>The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
                <Link to="/" className="btn btn-primary">
                    <Home size={18} style={{ marginRight: '8px' }} />
                    Back to Home
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
