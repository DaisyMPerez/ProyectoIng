import { z } from 'zod';

/**
 * Zod validation schema for search filter state
 */
export const searchFiltersSchema = z.object({
  query: z
    .string()
    .max(100, 'Search query max 100 characters')
    .optional()
    .default(''),

  brands: z
    .array(z.string())
    .optional()
    .default([]),

  fuelTypes: z
    .array(z.string())
    .optional()
    .default([]),

  yearMin: z
    .number()
    .min(1900, 'Year must be 1900 or later')
    .optional()
    .nullable()
    .default(null),

  yearMax: z
    .number()
    .max(new Date().getFullYear() + 1, 'Year exceeds valid range')
    .optional()
    .nullable()
    .default(null),

  sortBy: z
    .enum(['name', 'year', 'brand'])
    .optional()
    .default('name'),

  sortOrder: z
    .enum(['asc', 'desc'])
    .optional()
    .default('asc'),
}).refine(
  (data) => !data.yearMin || !data.yearMax || data.yearMin <= data.yearMax,
  { message: 'Minimum year cannot exceed maximum year', path: ['yearMin'] }
);

export type SearchFiltersSchema = z.infer<typeof searchFiltersSchema>;
