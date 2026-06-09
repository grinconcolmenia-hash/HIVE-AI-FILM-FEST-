import { NextResponse } from 'next/server';
import { registrationSchema, type Registration } from '@/lib/validation';
import { insertRecord } from '@/lib/airtable';

function mapCreatorFields(input: Extract<Registration, { role: 'creator' }>) {
  return {
    Name: input.name,
    Email: input.email,
    'City / Country': input.cityCountry,
    'Experience Level': input.experienceLevel,
    Tools: input.tools,
    'Portfolio URL': input.portfolioUrl || undefined,
    'How Did You Hear': input.howDidYouHear || undefined,
    'Submitted At': new Date().toISOString(),
    Consent: true,
    'Consent At': new Date().toISOString(),
  };
}

function mapAudienceFields(input: Extract<Registration, { role: 'audience' }>) {
  return {
    Name: input.name,
    Email: input.email,
    City: input.city || undefined,
    'Submitted At': new Date().toISOString(),
    Consent: true,
    'Consent At': new Date().toISOString(),
  };
}

function mapSponsorFields(input: Extract<Registration, { role: 'sponsor' }>) {
  return {
    Company: input.company,
    Name: input.name,
    Email: input.email,
    Tier: input.tier,
    Message: input.message || undefined,
    'Submitted At': new Date().toISOString(),
    Consent: true,
    'Consent At': new Date().toISOString(),
  };
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, errors: ['invalid json'] }, { status: 400 });
  }

  const parsed = registrationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: parsed.error.issues }, { status: 400 });
  }

  try {
    if (parsed.data.role === 'creator') {
      const tableId = process.env.AIRTABLE_CREATORS_TABLE_ID!;
      const record = await insertRecord(tableId, mapCreatorFields(parsed.data));
      return NextResponse.json({ ok: true, id: record.id });
    } else if (parsed.data.role === 'audience') {
      const tableId = process.env.AIRTABLE_AUDIENCE_TABLE_ID!;
      const record = await insertRecord(tableId, mapAudienceFields(parsed.data));
      return NextResponse.json({ ok: true, id: record.id });
    } else {
      const tableId = process.env.AIRTABLE_SPONSORS_TABLE_ID!;
      const record = await insertRecord(tableId, mapSponsorFields(parsed.data));
      return NextResponse.json({ ok: true, id: record.id });
    }
  } catch (err) {
    console.error('register error', err);
    return NextResponse.json({ ok: false, errors: ['server error'] }, { status: 500 });
  }
}
