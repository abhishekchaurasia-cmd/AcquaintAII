import '@testing-library/jest-dom';

// Mock scrollTo since it's not implemented in jsdom
Object.defineProperty(window, 'scrollTo', { value: () => { }, writable: true });
