import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Home from './page';

describe('portfolio home page', () => {
  it('renders the hero, navigation, and project links', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /building digital things that work/i,
      }),
    ).toBeTruthy();
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeTruthy();
    expect(screen.getAllByRole('link', { name: /visit project/i })).toHaveLength(3);
  });
});
