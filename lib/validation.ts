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
});

export const audienceSchema = z.object({
  role: z.literal('audience'),
  name: z.string().trim().min(1, 'Nombre requerido').max(120),
  email: z.string().email('Email inválido').max(200),
  city: z.string().max(120).optional(),
});

export const registrationSchema = z.discriminatedUnion('role', [creatorSchema, audienceSchema]);

export type CreatorRegistration = z.infer<typeof creatorSchema>;
export type AudienceRegistration = z.infer<typeof audienceSchema>;
export type Registration = z.infer<typeof registrationSchema>;
