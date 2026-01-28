import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Projects from '../components/Projects';

describe('Projects', () => {
  it('renders projects section', () => {
    render(<Projects />);
    expect(screen.getByText(/Projects/i)).toBeInTheDocument();
  });

  it('displays all three projects', () => {
    render(<Projects />);
    
    expect(screen.getByRole('heading', { name: /E-Commerce Platform/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Task Management App/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Weather Dashboard/i })).toBeInTheDocument();
  });

  it('opens modal when View Details is clicked', () => {
    render(<Projects />);
    
    const viewDetailsButtons = screen.getAllByText(/View Details/i);
    fireEvent.click(viewDetailsButtons[0]);
    
    // Modal should now be visible with detailed content
    expect(screen.getByText(/Technologies Used:/i)).toBeInTheDocument();
  });

  it('closes modal when close button is clicked', () => {
    render(<Projects />);
    
    // Open modal
    const viewDetailsButtons = screen.getAllByText(/View Details/i);
    fireEvent.click(viewDetailsButtons[0]);
    
    // Close modal
    const closeButton = screen.getByLabelText(/Close modal/i);
    fireEvent.click(closeButton);
    
    // Modal content should not be visible
    expect(screen.queryByText(/Technologies Used:/i)).not.toBeInTheDocument();
  });
});
