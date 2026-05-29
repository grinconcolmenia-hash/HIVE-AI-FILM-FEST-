import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PixelLogo } from '@/components/hive/PixelLogo';

describe('PixelLogo', () => {
  it('renders an img with the M4 source by default', () => {
    render(<PixelLogo alt="HIVE logo" />);
    const img = screen.getByRole('img', { name: 'HIVE logo' });
    expect(img.getAttribute('src')).toContain('logo-m4');
  });

  it('uses M2 when variant="m2"', () => {
    render(<PixelLogo alt="HIVE logo" variant="m2" />);
    expect(screen.getByRole('img').getAttribute('src')).toContain('logo-m2');
  });

  it('applies pixelated image-rendering via class', () => {
    render(<PixelLogo alt="HIVE logo" />);
    const img = screen.getByRole('img');
    expect(img.className).toMatch(/\[image-rendering:pixelated\]/);
  });
});
