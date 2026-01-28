import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App', () => {
  it('renders the portfolio sections', () => {
    render(<App />);
    
    // Check if hero section exists
    expect(screen.getByText(/Hi, I'm/i)).toBeInTheDocument();
    
    // Check if about section exists
    expect(screen.getByRole('heading', { name: /About Me/i })).toBeInTheDocument();
    
    // Check if projects section exists
    expect(screen.getByRole('heading', { name: /^Projects$/i })).toBeInTheDocument();
    
    // Check if contact section exists
    expect(screen.getByRole('heading', { name: /Get In Touch/i })).toBeInTheDocument();
  });
});
