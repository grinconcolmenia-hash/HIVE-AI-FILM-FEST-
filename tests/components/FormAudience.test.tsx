import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormAudience } from '@/components/hive/forms/FormAudience';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 })));
});

describe('FormAudience', () => {
  it('renders required fields and submit button', () => {
    render(<FormAudience />);
    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /suscribirme/i })).toBeInTheDocument();
  });

  it('shows error when submitting empty form', async () => {
    render(<FormAudience />);
    await userEvent.click(screen.getByRole('button', { name: /suscribirme/i }));
    expect(await screen.findByText(/nombre requerido/i)).toBeInTheDocument();
  });

  it('posts valid input with role=audience', async () => {
    render(<FormAudience />);
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Carlos');
    await userEvent.type(screen.getByLabelText(/email/i), 'carlos@example.com');
    await userEvent.click(screen.getByLabelText(/política de tratamiento/i));
    await userEvent.click(screen.getByRole('button', { name: /suscribirme/i }));

    const body = JSON.parse((fetch as any).mock.calls[0][1].body);
    expect(body).toMatchObject({ role: 'audience', name: 'Carlos', email: 'carlos@example.com' });
  });

  it('shows success message after submit', async () => {
    render(<FormAudience />);
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Carlos');
    await userEvent.type(screen.getByLabelText(/email/i), 'carlos@example.com');
    await userEvent.click(screen.getByLabelText(/política de tratamiento/i));
    await userEvent.click(screen.getByRole('button', { name: /suscribirme/i }));
    expect(await screen.findByText(/te avisaremos cuando tengamos novedades/i)).toBeInTheDocument();
  });
});
