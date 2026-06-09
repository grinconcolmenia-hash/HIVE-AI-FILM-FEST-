import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PoliticaDatosPage from '@/app/politica-de-datos/page';

describe('Política de datos page', () => {
  it('renders the title and the responsible party', () => {
    render(<PoliticaDatosPage />);
    expect(
      screen.getByRole('heading', { name: /Política de Tratamiento de Datos Personales/i, level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Gabriel Rincón/)).toBeInTheDocument();
  });

  it('renders all ten sections', () => {
    render(<PoliticaDatosPage />);
    expect(screen.getByRole('heading', { name: /Responsable del Tratamiento/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Derechos del Titular/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Vigencia/i })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(10);
  });
});
