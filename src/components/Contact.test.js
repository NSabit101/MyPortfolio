import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import Contact from './Contact';

describe('Contact component', () => {
  test('renders contact form and submits', () => {
    render(<Contact />);
    
    // Check inputs exist
    expect(screen.getByPlaceholderText(/First Name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Email/i)).toBeInTheDocument();
    
    // Simulate user typing
    fireEvent.change(screen.getByPlaceholderText(/First Name/i), { target: { value: 'John' } });
    fireEvent.change(screen.getByPlaceholderText(/Email/i), { target: { value: 'john@example.com' } });
    
    // Check if submit button exists
    const button = screen.getByRole('button', { name: /send/i });
    expect(button).toBeInTheDocument();
    
    // Submit form
    fireEvent.click(button);
  });
});
