/**
 * CAR ROUTES
 * This file defines all the routes (endpoints) for vehicle-related operations.
 * Routes specify the HTTP method (GET, POST, PUT, DELETE) and the URL path,
 * then connect them to the appropriate controller functions.
 */

import {Router} from 'express';
import {z} from 'zod';

// Import validation middleware
import {validateBody, validateParams, validateFile} from '../middleware/validations';

// ============================================================
// NEW FOR IMAGE UPLOADING
// ============================================================
// Import the upload middleware for handling file uploads
import {upload} from '../middleware/upload';
// ============================================================

// Import authentication middleware
import { authenticateToken} from '../middleware/auth';

//
import db from '../db/connection';
import { vehicle_brands, vehicles_categories, vehicles_fuel_types } from '../db/schema';

//

// Import controller functions that contain the business logic
import {
    createVehicle,
    getAllVehicles,
    getVehicleById,
    updateVehicle,
    deleteVehicle
} from '../controllers/carController';

/**
 * VALIDATION SCHEMAS
 * These Zod schemas define the expected structure and types for request data.
 * They help ensure that clients send valid data to our API.
 */

// Schema for creating a new vehicle
// When using multipart/form-data (with file upload), all fields come as strings
// so we need to transform the year to a number
const createVehicleSchema = z.object({
    brand_id: z.uuid('Brand ID must be a valid UUID'),
    category_id: z.uuid('Category ID must be a valid UUID'),
    fuel_type_id: z.uuid('Fuel type ID must be a valid UUID'),
    model: z.string().min(1, 'Model is required'),
    year: z.string()
        .transform((val) => parseInt(val, 10)) // Convert string to number
        .refine((val) => !isNaN(val), 'Year must be a number')
        .refine((val) => val >= 1900 && val <= new Date().getFullYear() + 1, 
            `Year must be between 1900 and ${new Date().getFullYear() + 1}`),
    description: z.string().optional()
});

// Schema for updating a vehicle (same as create)
const updateVehicleSchema = createVehicleSchema;

// Schema for validating vehicle ID in URL parameters
const vehicleIdSchema = z.object({
    id: z.uuid('Vehicle ID must be a valid UUID')
});

/**
 * ROUTER SETUP
 * Create an Express Router instance to define our routes
 */
const router = Router();

/**
 * AUTHENTICATION MIDDLEWARE
 * All routes below this line require authentication.
 * The authenticateToken middleware checks if the user has a valid JWT token.
 */
router.use(authenticateToken);

// brands
router.get('/cars-brands', async (req, res) => {
  const brands = await db.select().from(vehicle_brands);
  res.json(brands);
});

// categories
router.get('/cars-categories', async (req, res) => {
  const categories = await db.select().from(vehicles_categories);
  res.json(categories);
});

// fuel types
router.get('/cars-fuel-types', async (req, res) => {
  const fuelTypes = await db.select().from(vehicles_fuel_types);
  res.json(fuelTypes);
});

/**
 * GET ALL VEHICLES
 * Route: GET /api/vehicles
 * Description: Retrieves a list of all vehicles with their brand, category, and fuel type information
 * Authentication: Required
 * Response: Array of vehicle objects
 */
router.get('/', getAllVehicles);

/**
 * GET VEHICLE BY ID
 * Route: GET /api/vehicles/:id
 * Description: Retrieves a single vehicle by its ID
 * Authentication: Required
 * URL Parameter: id (UUID)
 * Response: Vehicle object or 404 if not found
 */
router.get('/:id', validateParams(vehicleIdSchema), getVehicleById);

// ============================================================
// NEW FOR IMAGE UPLOADING
// ============================================================
/**
 * CREATE NEW VEHICLE WITH IMAGE
 * Route: POST /api/vehicles
 * Description: Creates a new vehicle with an optional image
 * Authentication: Required
 * Body: multipart/form-data with vehicle information and optional image file
 * 
 * Middleware chain explanation:
 * 1. upload.single('image') - Handles the file upload (field name must be 'image')
 *    - Saves the file to the uploads folder
 *    - Generates a unique filename
 *    - Makes file info available in req.file
 * 
 * 2. validateFile({ required: false }) - Validates the uploaded file (optional)
 *    - Checks if file size is within limits
 *    - File is optional, so it won't error if no file is uploaded
 * 
 * 3. validateBody(createVehicleSchema) - Validates the vehicle data
 *    - Checks brand_id, category_id, fuel_type_id, model, year, description
 * 
 * 4. createVehicle - Controller function that saves vehicle to database
 */
router.post(
    '/', 
    upload.single('image'),              // Handle file upload first
    validateFile({ required: false }),    // Validate file (optional)
    validateBody(createVehicleSchema),    // Validate vehicle data
    createVehicle                         // Execute controller
);

/**
 * UPDATE VEHICLE WITH IMAGE
 * Route: PUT /api/vehicles/:id
 * Description: Updates an existing vehicle, optionally replacing its image
 * Authentication: Required
 * URL Parameter: id (UUID)
 * Body: multipart/form-data with vehicle information and optional new image file
 * 
 * If a new image is uploaded, the old image will be deleted automatically.
 */
router.put(
    '/:id',
    validateParams(vehicleIdSchema),      // Validate vehicle ID
    upload.single('image'),               // Handle optional new image
    validateFile({ required: false }),     // Validate file (optional)
    validateBody(updateVehicleSchema),     // Validate vehicle data
    updateVehicle                          // Execute controller
);
// ============================================================

/**
 * DELETE VEHICLE
 * Route: DELETE /api/vehicles/:id
 * Description: Deletes a vehicle and its associated image file
 * Authentication: Required
 * URL Parameter: id (UUID)
 * Response: Success message or 404 if vehicle not found
 */
router.delete('/:id', validateParams(vehicleIdSchema), deleteVehicle);

export default router;