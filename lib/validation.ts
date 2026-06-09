import { z } from 'zod';

const TOOL_VALUES = ['sora', 'runway', 'veo', 'midjourney', 'stable-diffusion', 'kling', 'pika', 'other'] as const;

export const creatorSchema = z.object({
  role: z.literal('creator'),
  name: z.string().trim().min(1, 'Nombre requerido').max(120),
  email: z.string().email('Email inválido').max(200),
  cityCountry: z.string().trim().min(1, 'Ciudad/País requerido').max(120),
  experienceLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  tools: z.array(z.enum(TOOL_VALUES)).min(1, 'Selecciona al menos una herramienta'),
  portfolioUrl: z.string().url('URL inválida').max(300).optional().or(z.literal('')),
  howDidYouHear: z.string().max(300).optional(),
  consent: z.literal(true, { error: 'Debes aceptar la Política de Tratamiento de Datos' }),
});

export const audienceSchema = z.object({
  role: z.literal('audience'),
  name: z.string().trim().min(1, 'Nombre requerido').max(120),
  email: z.string().email('Email inválido').max(200),
  city: z.string().max(120).optional(),
  consent: z.literal(true, { error: 'Debes aceptar la Política de Tratamiento de Datos' }),
});

export const sponsorSchema = z.object({
  role: z.literal('sponsor'),
  company: z.string().trim().min(1, 'Empresa requerida').max(160),
  name: z.string().trim().min(1, 'Nombre requerido').max(120),
  email: z.string().email('Email inválido').max(200),
  tier: z.enum(['mecenas', 'aliado', 'patron', 'unsure']),
  message: z.string().trim().max(1000).optional(),
  consent: z.literal(true, { error: 'Debes aceptar la Política de Tratamiento de Datos' }),
});

export const registrationSchema = z.discriminatedUnion('role', [creatorSchema, audienceSchema, sponsorSchema]);

export type CreatorRegistration = z.infer<typeof creatorSchema>;
export type AudienceRegistration = z.infer<typeof audienceSchema>;
export type SponsorRegistration = z.infer<typeof sponsorSchema>;
export type Registration = z.infer<typeof registrationSchema>;
