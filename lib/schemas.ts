import { z } from 'zod';

export const analysisInputSchema = z.object({
  kind: z.enum(['MESSAGE', 'JOB', 'URL']),
  content: z
    .string()
    .trim()
    .min(4, 'Enter at least 4 characters.')
    .max(12000, 'Keep the content under 12,000 characters.'),
  context: z.string().trim().max(1200).optional(),
  // This is intentionally validated on the server as well as in the UI. It
  // prevents a caller from bypassing the disclosure before content is sent to
  // an optional third-party analysis provider.
  privacyConsent: z.literal(
    true,
    'Confirm that you have removed sensitive information before analyzing.',
  ),
});

export const emergencyInputSchema = z.object({
  title: z.string().trim().min(5).max(120),
  description: z.string().trim().min(15).max(5000),
  category: z.enum([
    'Medical',
    'Fire',
    'Safety & protection',
    'Missing person',
    'Food',
    'Water',
    'Shelter',
    'Transport',
    'Other',
  ]),
  severity: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
  location: z.string().trim().max(180).optional(),
  contact: z.string().trim().max(100).optional(),
  anonymous: z.boolean().default(false),
  privacyConsent: z.literal(true),
});

export type AnalysisInput = z.infer<typeof analysisInputSchema>;
export type EmergencyInput = z.infer<typeof emergencyInputSchema>;
