import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@/lib/airtable', () => ({
  insertRecord: vi.fn(async () => ({ id: 'rec123', fields: {} })),
}));

import { POST } from '@/app/api/register/route';
import { insertRecord } from '@/lib/airtable';

const mockedInsert = vi.mocked(insertRecord);

function makeReq(body: unknown) {
  return new Request('http://localhost/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

const audienceBody = (consent: unknown) => ({
  role: 'audience',
  name: 'Ana',
  email: 'ana@example.co',
  consent,
});

describe('POST /api/register consent', () => {
  beforeEach(() => {
    mockedInsert.mockClear();
    process.env.AIRTABLE_AUDIENCE_TABLE_ID = 'tblAudience';
  });

  it('rejects when consent is missing', async () => {
    const res = await POST(makeReq({ role: 'audience', name: 'Ana', email: 'ana@example.co' }));
    expect(res.status).toBe(400);
    expect(mockedInsert).not.toHaveBeenCalled();
  });

  it('rejects when consent is false', async () => {
    const res = await POST(makeReq(audienceBody(false)));
    expect(res.status).toBe(400);
    expect(mockedInsert).not.toHaveBeenCalled();
  });

  it('stores Consent and Consent At when consent is true', async () => {
    const res = await POST(makeReq(audienceBody(true)));
    expect(res.status).toBe(200);
    expect(mockedInsert).toHaveBeenCalledTimes(1);
    const [, fields] = mockedInsert.mock.calls[0];
    expect(fields).toMatchObject({ Consent: true });
    expect(typeof (fields as Record<string, unknown>)['Consent At']).toBe('string');
  });
});
