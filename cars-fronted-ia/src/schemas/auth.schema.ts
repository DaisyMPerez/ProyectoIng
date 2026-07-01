import { z } from 'zod';

/**
 * Login Form Validation Schema
 * Uses Zod for type-safe validation with custom error messages
 */
export const loginSchema = z.object({
  email: z
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

/**
 * Type inference from the schema
 * Automatically generates TypeScript types from Zod schema
 */
export type LoginFormData = z.infer<typeof loginSchema>;

/**
 * Registration Form Validation Schema
 * Uses Zod for type-safe validation with custom error messages
 */
export const registerSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  username: z
    .string()
    .min(1, 'Username is required')
    .min(3, 'Username must be at least 3 characters')
    .max(50),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
  firstName: z
    .string()
    .min(1, 'First name is required'),
  lastName: z
    .string()
    .min(1, 'Last name is required'),
  pin: z
    .string()
    .min(1, 'PIN is required')
    .regex(/^\d{6}$/, 'PIN must contain exactly 6 digits'),
});

/**
 * Type inference from the registration schema
 */
export type RegisterFormData = z.infer<typeof registerSchema>;
