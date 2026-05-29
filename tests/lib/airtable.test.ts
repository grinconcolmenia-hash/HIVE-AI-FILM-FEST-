import { describe, it, expect, vi, beforeEach } from 'vitest';
import { insertRecord } from '@/lib/airtable';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn());
  process.env.AIRTABLE_API_KEY = 'pat-test';
  process.env.AIRTABLE_BASE_ID = 'app-test';
});

describe('insertRecord', () => {
  it('POSTs to Airtable with auth header and JSON body', async () => {
    (fetch as any).mockResolvedValue(
      new Response(JSON.stringify({ id: 'rec123', fields: {} }), { status: 200 }),
    );

    await insertRecord('tbl-test', { Name: 'Ana', Email: 'ana@example.com' });

    expect(fetch).toHaveBeenCalledOnce();
    const [url, init] = (fetch as any).mock.calls[0];
    expect(url).toBe('https://api.airtable.com/v0/app-test/tbl-test');
    expect(init.method).toBe('POST');
    expect(init.headers['Authorization']).toBe('Bearer pat-test');
    expect(init.headers['Content-Type']).toBe('application/json');
    expect(JSON.parse(init.body)).toEqual({
      fields: { Name: 'Ana', Email: 'ana@example.com' },
    });
  });

  it('returns the created record id on success', async () => {
    (fetch as any).mockResolvedValue(
      new Response(JSON.stringify({ id: 'rec456', fields: {} }), { status: 200 }),
    );
    const result = await insertRecord('tbl-test', { Name: 'Ana' });
    expect(result.id).toBe('rec456');
  });

  it('throws when Airtable returns non-2xx', async () => {
    (fetch as any).mockResolvedValue(
      new Response(JSON.stringify({ error: 'INVALID' }), { status: 422 }),
    );
    await expect(insertRecord('tbl-test', { Name: 'Ana' })).rejects.toThrow(/422/);
  });
});
