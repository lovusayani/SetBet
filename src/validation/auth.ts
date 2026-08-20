import { z } from 'zod';

export const normalizePhone = (value: string) => value.replace(/[\s-]/g, '');

export const usernameSchema = z.string()
  .trim()
  .min(3, 'Use at least 3 characters.')
  .max(24, 'Use no more than 24 characters.')
  .regex(/^[a-zA-Z0-9_]+$/, 'Use only letters, numbers, and underscores.');

export const emailSchema = z.string()
  .trim()
  .min(1, 'Enter your email address.')
  .max(254, 'Email address is too long.')
  .email('Enter a valid email address.');

export const phoneSchema = z.string()
  .trim()
  .refine((value) => {
    if (value === '') return true;
    return /^\+?[\d\s-]+$/.test(value) && /^\+?\d{8,15}$/.test(normalizePhone(value));
  }, 'Enter a valid phone number.');

export const passwordSchema = z.string()
  .min(6, 'Use at least 6 characters.')
  .max(128, 'Use no more than 128 characters.');

export const registrationRequestSchema = z.object({
  username: usernameSchema,
  email: emailSchema,
  phone: phoneSchema.optional().default(''),
  password: passwordSchema
});

export const registrationFormSchema = registrationRequestSchema.extend({
  phone: phoneSchema,
  terms: z.boolean().refine(Boolean, 'You must accept the terms to continue.')
});

export const loginSchema = z.object({
  identifier: z.string().trim().min(1, 'Enter your phone, email, or username.').max(254, 'Login identifier is too long.'),
  password: z.string().min(1, 'Enter your password.').max(128, 'Password is too long.')
});

export type RegistrationValues = z.infer<typeof registrationFormSchema>;
export type LoginValues = z.infer<typeof loginSchema>;
