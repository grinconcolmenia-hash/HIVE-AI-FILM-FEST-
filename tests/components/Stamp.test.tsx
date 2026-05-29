import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Stamp } from '@/components/hive/Stamp';

describe('Stamp', () => {
  it('renders the label text', () => {
    render(<Stamp>EDITION 01 / 2026 / CO</Stamp>);
    expect(screen.getByText('EDITION 01 / 2026 / CO')).toBeInTheDocument();
  });

  it('uses the display VT323 font by default', () => {
    render(<Stamp>OPEN CALL</Stamp>);
    const el = screen.getByText('OPEN CALL');
    expect(el.className).toMatch(/font-display/);
  });
});
