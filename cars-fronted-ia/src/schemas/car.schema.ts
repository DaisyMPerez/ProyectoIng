import { z } from 'zod';

const MIN_CAR_YEAR = 1900;
const MAX_CAR_YEAR = new Date().getFullYear() + 1;

const optionalImageSchema = z
  .instanceof(File)
  .optional()
  .refine((file: File | undefined): boolean => {
    if (!file) {
      return true;
    }

    return file.type.startsWith('image/');
  }, 'Image must be a valid image file');

/**
 * Register Car Form Validation Schema
 * Validates relational catalog IDs and user-entered vehicle fields.
 */
export const registerCarSchema = z.object({
  brand_id: z.uuid('Brand must be a valid UUID'),
  category_id: z.uuid('Category must be a valid UUID'),
  fuel_type_id: z.uuid('Fuel type must be a valid UUID'),
  model: z.string().min(1, 'Model is required'),
  year: z.coerce
    .number('Year must be a number')
    .int('Year must be a whole number')
    .min(MIN_CAR_YEAR, `Year must be between ${MIN_CAR_YEAR} and ${MAX_CAR_YEAR}`)
    .max(MAX_CAR_YEAR, `Year must be between ${MIN_CAR_YEAR} and ${MAX_CAR_YEAR}`),
  description: z.string().optional(),
  image: optionalImageSchema,
});

export type RegisterCarFormData = z.infer<typeof registerCarSchema>;
