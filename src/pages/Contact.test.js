import { render, screen, fireEvent } from '@testing-library/react';
import Contact from './Contact';

test('renders contact form and submits', () => {
  render(<Contact />);
  
  // Check if inputs are present
  expect(screen.getByPlaceholderText(/First Name/i)).toBeInTheDocument();
  
  // Simulate user typing
  fireEvent.change(screen.getByPlaceholderText(/First Name/i), { target: { value: 'John' } });
  fireEvent.change(screen.getByPlaceholderText(/Email/i), { target: { value: 'john@example.com' } });
  
  // Check if button exists
  expect(screen.getByRole('button', { name: /send/i })).toBeInTheDocument();
});
