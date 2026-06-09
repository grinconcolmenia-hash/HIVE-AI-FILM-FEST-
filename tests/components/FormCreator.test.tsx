import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormCreator } from '@/components/hive/forms/FormCreator';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 })));
});

describe('FormCreator', () => {
  it('renders all required fields', () => {
    render(<FormCreator />);
    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/ciudad/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/nivel/i)).toBeInTheDocument();
  });

  it('shows error when submitting empty form', async () => {
    render(<FormCreator />);
    await userEvent.click(screen.getByRole('button', { name: /inscribirme/i }));
    expect(await screen.findByText(/nombre requerido/i)).toBeInTheDocument();
  });

  it('posts valid input to /api/register with role=creator', async () => {
    render(<FormCreator />);
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Ana');
    await userEvent.type(screen.getByLabelText(/email/i), 'ana@example.com');
    await userEvent.type(screen.getByLabelText(/ciudad/i), 'Bogotá, CO');
    await userEvent.selectOptions(screen.getByLabelText(/nivel/i), 'beginner');
    await userEvent.click(screen.getByLabelText(/runway/i));
    await userEvent.click(screen.getByLabelText(/política de tratamiento/i));
    await userEvent.click(screen.getByRole('button', { name: /inscribirme/i }));

    expect(fetch).toHaveBeenCalledWith('/api/register', expect.objectContaining({ method: 'POST' }));
    const body = JSON.parse((fetch as any).mock.calls[0][1].body);
    expect(body).toMatchObject({
      role: 'creator',
      name: 'Ana',
      email: 'ana@example.com',
      cityCountry: 'Bogotá, CO',
      experienceLevel: 'beginner',
      tools: ['runway'],
    });
  });

  it('shows success message after submit', async () => {
    render(<FormCreator />);
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Ana');
    await userEvent.type(screen.getByLabelText(/email/i), 'ana@example.com');
    await userEvent.type(screen.getByLabelText(/ciudad/i), 'Bogotá, CO');
    await userEvent.selectOptions(screen.getByLabelText(/nivel/i), 'beginner');
    await userEvent.click(screen.getByLabelText(/runway/i));
    await userEvent.click(screen.getByLabelText(/política de tratamiento/i));
    await userEvent.click(screen.getByRole('button', { name: /inscribirme/i }));

    expect(await screen.findByText(/te avisaremos cuando abra el open call/i)).toBeInTheDocument();
  });
});
