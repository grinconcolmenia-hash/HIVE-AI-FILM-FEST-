import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ChromaticText } from '@/components/hive/ChromaticText';

describe('ChromaticText', () => {
  it('renders children inside the requested heading tag', () => {
    render(<ChromaticText as="h1">HIVE</ChromaticText>);
    const el = screen.getByText('HIVE');
    expect(el.tagName).toBe('H1');
  });

  it('defaults to h2 when no `as` provided', () => {
    render(<ChromaticText>HIVE</ChromaticText>);
    expect(screen.getByText('HIVE').tagName).toBe('H2');
  });

  it('applies chromatic style via inline style + class', () => {
    render(<ChromaticText as="h1">HIVE</ChromaticText>);
    const el = screen.getByText('HIVE');
    expect(el.className).toContain('font-display');
    expect(el.getAttribute('style') || '').toMatch(/text-shadow/);
  });

  it('allows extra classes via className', () => {
    render(<ChromaticText as="h2" className="text-4xl">HIVE</ChromaticText>);
    expect(screen.getByText('HIVE').className).toContain('text-4xl');
  });
});
