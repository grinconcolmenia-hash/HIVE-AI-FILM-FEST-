import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConsentCheckbox } from '@/components/hive/forms/ConsentCheckbox';

describe('ConsentCheckbox', () => {
  it('renders unchecked and links to the policy in a new tab', () => {
    render(<ConsentCheckbox checked={false} onChange={() => {}} />);
    expect(screen.getByRole('checkbox')).not.toBeChecked();
    const link = screen.getByRole('link', { name: /Política de Tratamiento de Datos/i });
    expect(link).toHaveAttribute('href', '/politica-de-datos');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('calls onChange when toggled', async () => {
    const onChange = vi.fn();
    render(<ConsentCheckbox checked={false} onChange={onChange} />);
    await userEvent.click(screen.getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('shows an error message when provided', () => {
    render(<ConsentCheckbox checked={false} onChange={() => {}} error="Debes aceptar" />);
    expect(screen.getByText('Debes aceptar')).toBeInTheDocument();
  });
});
