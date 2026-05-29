import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Footer } from '@/components/hive/sections/Footer';

describe('Footer', () => {
  it('renders the COLMEN IA byline', () => {
    render(<Footer />);
    expect(screen.getByText('by COLMEN IA')).toBeInTheDocument();
  });

  it('renders the edition label', () => {
    render(<Footer />);
    expect(screen.getByText('Edición 01 · 2026 · Colombia')).toBeInTheDocument();
  });

  it('renders the contact email as mailto link', () => {
    render(<Footer />);
    const link = screen.getByRole('link', { name: 'hive@colmenia.co' });
    expect(link.getAttribute('href')).toBe('mailto:hive@colmenia.co');
  });
});
