import { describe, it, expect, vi, beforeEach } from 'vitest';
import { POST } from '@/app/api/register/route';

vi.mock('@/lib/airtable', () => ({
  insertRecord: vi.fn(async () => ({ id: 'rec-mock', fields: {} })),
}));

import * as airtable from '@/lib/airtable';

function makeRequest(body: unknown) {
  return new Request('http://localhost/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  process.env.AIRTABLE_CREATORS_TABLE_ID = 'tbl-creators';
  process.env.AIRTABLE_AUDIENCE_TABLE_ID = 'tbl-audience';
});

describe('POST /api/register', () => {
  it('inserts creator into Creators table', async () => {
    const req = makeRequest({
      role: 'creator',
      name: 'Ana',
      email: 'ana@example.com',
      cityCountry: 'Bogotá, CO',
      experienceLevel: 'beginner',
      tools: ['runway'],
      consent: true,
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    expect(airtable.insertRecord).toHaveBeenCalledWith(
      'tbl-creators',
      expect.objectContaining({ Name: 'Ana', Email: 'ana@example.com' }),
    );
  });

  it('inserts audience into Audience table', async () => {
    const req = makeRequest({
      role: 'audience',
      name: 'Carlos',
      email: 'carlos@example.com',
      consent: true,
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    expect(airtable.insertRecord).toHaveBeenCalledWith(
      'tbl-audience',
      expect.objectContaining({ Name: 'Carlos' }),
    );
  });

  it('returns 400 for invalid body', async () => {
    const req = makeRequest({ role: 'creator', email: 'not-an-email' });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.errors).toBeDefined();
  });

  it('returns 500 if Airtable fails', async () => {
    (airtable.insertRecord as any).mockRejectedValueOnce(new Error('Airtable 500'));
    const req = makeRequest({
      role: 'audience',
      name: 'Carlos',
      email: 'carlos@example.com',
      consent: true,
    });
    const res = await POST(req);
    expect(res.status).toBe(500);
  });
});
