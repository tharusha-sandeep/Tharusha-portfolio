import { render, screen } from '@testing-library/react';
import App from '../src/App.jsx';

describe('App Phase 2 baseline', () => {
  it('renders verified developer identity', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Tharusha Sandeep Ranasinghe/i })
    ).toBeInTheDocument();
  });
});
