import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Hero } from '@/components/hive/sections/Hero';

describe('Hero', () => {
  it('renders the wordmark', () => {
    render(<Hero />);
    expect(screen.getByText('HIVE')).toBeInTheDocument();
    expect(screen.getByText('AI FILM FEST')).toBeInTheDocument();
  });

  it('renders the tagline', () => {
    render(<Hero />);
    expect(screen.getByText('Cine de autor en la era de la IA.')).toBeInTheDocument();
  });

  it('renders both CTAs as anchors with valid hrefs', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: 'Soy creador' }).getAttribute('href')).toBe('#creator');
    expect(screen.getByRole('link', { name: 'Sumar a la lista' }).getAttribute('href')).toBe('#audience');
  });
});
