import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Manifesto } from '@/components/hive/sections/Manifesto';

describe('Manifesto', () => {
  it('renders the section label', () => {
    render(<Manifesto />);
    // SectionLabel renders MANIFIESTO uppercase; matches case-insensitively
    expect(screen.getByText(/manifiesto/i)).toBeInTheDocument();
  });

  it('renders the anchor phrase', () => {
    render(<Manifesto />);
    expect(screen.getByText('Hecho por máquinas. Dirigido por humanos.')).toBeInTheDocument();
  });

  it('renders the body paragraphs', () => {
    render(<Manifesto />);
    expect(screen.getByText(/primer festival colombiano/)).toBeInTheDocument();
    expect(screen.getByText(/Reunimos cineastas/)).toBeInTheDocument();
  });
});
