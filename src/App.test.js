import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AMLBOT landing page in English', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /verification service/i })).toBeInTheDocument();
  expect(screen.getByText(/AML BOT offers reliable tools/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Reliable AML verification tools/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Common questions/i })).toBeInTheDocument();
});
