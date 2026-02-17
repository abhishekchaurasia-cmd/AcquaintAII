import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
    it('renders the home page by default', () => {
        render(<App />);
        expect(screen.getByText(/Accelerate Your Career with AcquaintAll/i)).toBeInTheDocument();
    });

    it('renders the navigation bar', () => {
        render(<App />);
        const elements = screen.getAllByText(/AcquaintAll/i);
        expect(elements.length).toBeGreaterThan(0);
    });
});
