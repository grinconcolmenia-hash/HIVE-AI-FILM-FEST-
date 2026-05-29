const AIRTABLE_API_URL = 'https://api.airtable.com/v0';

export type AirtableRecord = { id: string; fields: Record<string, unknown> };

export async function insertRecord(
  tableId: string,
  fields: Record<string, unknown>,
): Promise<AirtableRecord> {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;

  if (!apiKey || !baseId) {
    throw new Error('Missing AIRTABLE_API_KEY or AIRTABLE_BASE_ID');
  }

  const res = await fetch(`${AIRTABLE_API_URL}/${baseId}/${tableId}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ fields }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Airtable ${res.status}: ${text}`);
  }

  return (await res.json()) as AirtableRecord;
}
