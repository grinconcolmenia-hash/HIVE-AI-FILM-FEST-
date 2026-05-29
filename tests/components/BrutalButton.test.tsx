import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrutalButton } from '@/components/hive/BrutalButton';

describe('BrutalButton', () => {
  it('renders a button when no href is provided', () => {
    render(<BrutalButton variant="primary" onClick={() => {}}>Inscribirme</BrutalButton>);
    expect(screen.getByRole('button', { name: 'Inscribirme' })).toBeInTheDocument();
  });

  it('renders an anchor when href is provided', () => {
    render(<BrutalButton variant="primary" href="#creators">Soy creador</BrutalButton>);
    const a = screen.getByRole('link', { name: 'Soy creador' });
    expect(a.getAttribute('href')).toBe('#creators');
  });

  it('fires onClick', async () => {
    const onClick = vi.fn();
    render(<BrutalButton variant="ghost" onClick={onClick}>Sumar</BrutalButton>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('applies primary vs ghost styles', () => {
    const { rerender } = render(<BrutalButton variant="primary">A</BrutalButton>);
    const primary = screen.getByText('A').className;
    rerender(<BrutalButton variant="ghost">A</BrutalButton>);
    const ghost = screen.getByText('A').className;
    expect(primary).not.toBe(ghost);
  });
});
