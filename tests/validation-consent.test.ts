import { describe, it, expect } from 'vitest';
import { creatorSchema, audienceSchema, sponsorSchema } from '@/lib/validation';

const creatorBase = {
  role: 'creator' as const,
  name: 'Ana',
  email: 'ana@example.co',
  cityCountry: 'Bogotá, Colombia',
  experienceLevel: 'beginner' as const,
  tools: ['sora' as const],
};
const audienceBase = { role: 'audience' as const, name: 'Ana', email: 'ana@example.co' };
const sponsorBase = {
  role: 'sponsor' as const,
  company: 'Acme',
  name: 'Ana',
  email: 'ana@example.co',
  tier: 'aliado' as const,
};

describe('consent on registration schemas', () => {
  it('rejects creator without consent', () => {
    expect(creatorSchema.safeParse(creatorBase).success).toBe(false);
  });
  it('rejects creator with consent=false', () => {
    expect(creatorSchema.safeParse({ ...creatorBase, consent: false }).success).toBe(false);
  });
  it('accepts creator with consent=true', () => {
    expect(creatorSchema.safeParse({ ...creatorBase, consent: true }).success).toBe(true);
  });

  it('rejects audience without consent', () => {
    expect(audienceSchema.safeParse(audienceBase).success).toBe(false);
  });
  it('accepts audience with consent=true', () => {
    expect(audienceSchema.safeParse({ ...audienceBase, consent: true }).success).toBe(true);
  });

  it('rejects sponsor without consent', () => {
    expect(sponsorSchema.safeParse(sponsorBase).success).toBe(false);
  });
  it('accepts sponsor with consent=true', () => {
    expect(sponsorSchema.safeParse({ ...sponsorBase, consent: true }).success).toBe(true);
  });

  it('reports the error on the consent path', () => {
    const result = creatorSchema.safeParse({ ...creatorBase, consent: false });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some(i => i.path[0] === 'consent')).toBe(true);
    }
  });
});
