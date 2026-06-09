import { describe, it, expect } from 'vitest';
import { creatorSchema, audienceSchema } from '@/lib/validation';

describe('creatorSchema', () => {
  const baseValid = {
    role: 'creator' as const,
    name: 'Ana Mendoza',
    email: 'ana@example.com',
    cityCountry: 'Bogotá, Colombia',
    experienceLevel: 'intermediate' as const,
    tools: ['runway', 'midjourney'] as const,
    consent: true,
  };

  it('accepts valid input with required fields', () => {
    const result = creatorSchema.safeParse(baseValid);
    expect(result.success).toBe(true);
  });

  it('accepts optional portfolioUrl when valid', () => {
    const result = creatorSchema.safeParse({ ...baseValid, portfolioUrl: 'https://ana.video' });
    expect(result.success).toBe(true);
  });

  it('rejects invalid email', () => {
    const result = creatorSchema.safeParse({ ...baseValid, email: 'not-an-email' });
    expect(result.success).toBe(false);
  });

  it('rejects empty tools array', () => {
    const result = creatorSchema.safeParse({ ...baseValid, tools: [] });
    expect(result.success).toBe(false);
  });

  it('rejects invalid portfolioUrl', () => {
    const result = creatorSchema.safeParse({ ...baseValid, portfolioUrl: 'not-a-url' });
    expect(result.success).toBe(false);
  });

  it('rejects unknown tool value', () => {
    const result = creatorSchema.safeParse({ ...baseValid, tools: ['unknown'] });
    expect(result.success).toBe(false);
  });
});

describe('audienceSchema', () => {
  it('accepts valid input', () => {
    const result = audienceSchema.safeParse({
      role: 'audience',
      name: 'Carlos',
      email: 'carlos@example.com',
      consent: true,
    });
    expect(result.success).toBe(true);
  });

  it('accepts optional city', () => {
    const result = audienceSchema.safeParse({
      role: 'audience',
      name: 'Carlos',
      email: 'carlos@example.com',
      city: 'Medellín',
      consent: true,
    });
    expect(result.success).toBe(true);
  });

  it('rejects missing email', () => {
    const result = audienceSchema.safeParse({ role: 'audience', name: 'Carlos' });
    expect(result.success).toBe(false);
  });
});
