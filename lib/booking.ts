import { z } from 'zod';

// Shared by the booking form (client validation) and /api/booking (server).
export const MAX_PARTY_SELF_SERVE = 9; // 10+ must phone the pub

export const bookingSchema = z.object({
  name: z.string().trim().min(2, 'Please tell us your name').max(80),
  phone: z
    .string()
    .trim()
    .min(7, 'A phone number helps us confirm')
    .max(20)
    .regex(/^[0-9+()\s-]+$/, 'That doesn’t look like a phone number'),
  email: z.string().trim().email('Please check your email address').max(120),
  date: z.string().min(1, 'Pick a date'),
  time: z.string().min(1, 'Pick a time'),
  guests: z
    .number({ invalid_type_error: 'How many guests?' })
    .int()
    .min(1, 'At least one guest')
    .max(20, 'For 20+ please call us'),
  seating: z.enum(['Inside', 'Garden', 'No preference']),
  notes: z.string().trim().max(500).optional().or(z.literal('')),
  // Honeypot — must stay empty. Bots fill it in.
  company: z.string().max(0).optional().or(z.literal('')),
});

export type BookingInput = z.infer<typeof bookingSchema>;
