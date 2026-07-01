/**
 * CAR CONTROLLER
 * This file contains all the business logic for vehicle-related operations.
 * Controllers handle the requests, process data, interact with the database,
 * and send responses back to the client.
 */

import { Request, Response } from 'express';
import db from '../db/connection';
import { vehicles, vehicle_brands, vehicles_categories, vehicles_fuel_types } from '../db/schema';
import { eq } from 'drizzle-orm';
import { deleteFile } from '../utils/fileHelper';

/**
 * CREATE VEHICLE CONTROLLER
 * This function handles the creation of a new vehicle with an optional image.
 * 
 * Process:
 * 1. Extract vehicle data from request body
 * 2. Get uploaded file information (if provided)
 * 3. Insert vehicle into database
 * 4. Return success response with vehicle data
 * 
 * If database insert fails and a file was uploaded, the file is deleted to prevent orphaned files.
 */
export const createVehicle = async (req: Request, res: Response) => {
    try {
        // Extract vehicle data from the request body
        // These fields are sent from the client in the form-data
        const { brand_id, category_id, fuel_type_id, model, year, description } = req.body;

        // ============================================================
        // NEW FOR IMAGE UPLOADING
        // ============================================================
        // Check if a file was uploaded
        // When using multer middleware (upload.single('image')), 
        // the uploaded file information is available in req.file
        let imageFilename: string | null = null;
        
        if (req.file) {
            // If a file was uploaded, multer automatically generates a unique filename
            // and saves it in the 'uploads' folder. We get the filename here.
            imageFilename = req.file.filename;
            console.log(`Image uploaded: ${imageFilename}`);
        }
        // ============================================================

        // Insert the new vehicle into the database
        // The .insert() method adds a new row to the vehicles table
        // The .returning() method returns the inserted data
        const [newVehicle] = await db
            .insert(vehicles)
            .values({
                brand_id,
                category_id,
                fuel_type_id,
                model,
                year: parseInt(year), // Ensure year is a number
                description: description || null, // Use null if description is empty
                image: imageFilename // Store the filename (or null if no image)
            })
            .returning(); // Returns the newly created vehicle with all fields including generated id

        // ============================================================
        // NEW FOR IMAGE UPLOADING
        // ============================================================
        // Construct the full image URL if an image was uploaded
        // This URL can be used by the frontend to display the image
        let imageUrl = null;
        if (newVehicle.image) {
            // Construct the URL based on the current request
            // Example: http://localhost:3000/uploads/550e8400-e29b-41d4-a716-446655440000.jpg
            imageUrl = `${req.protocol}://${req.get('host')}/uploads/${newVehicle.image}`;
        }
        // ============================================================

        // Send success response with the created vehicle data
        res.status(201).json({
            message: 'Vehicle created successfully',
            vehicle: {
                ...newVehicle,
                imageUrl // Include the full image URL in the response
            }
        });

    } catch (error) {
        // ============================================================
        // NEW FOR IMAGE UPLOADING
        // ============================================================
        // If an error occurs after the file was uploaded, we need to clean up
        // by deleting the uploaded file to prevent orphaned files on the server
        if (req.file) {
            await deleteFile(req.file.filename);
            console.log(`Cleaned up uploaded file after error: ${req.file.filename}`);
        }
        // ============================================================

        console.error('Error creating vehicle:', error);
        res.status(500).json({
            message: 'Failed to create vehicle',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
};

/**
 * GET ALL VEHICLES CONTROLLER
 * This function retrieves all vehicles from the database with their related information
 * (brand, category, fuel type) and includes the full image URL.
 * 
 * UPDATED: Now uses Drizzle's relational query API for better performance
 */
export const getAllVehicles = async (req: Request, res: Response) => {
    try {
        // Use Drizzle's relational query API (query.vehicles.findMany)
        // This is more efficient than manual joins when relations are defined
        const results = await db.query.vehicles.findMany({
            with: {
                brand: true,      // Automatically loads the related brand
                category: true,   // Automatically loads the related category
                fuelType: true    // Automatically loads the related fuel type
            }
        });

        // Transform results to include full image URLs
        const vehiclesWithImageUrls = results.map(vehicle => ({
            id: vehicle.id,
            model: vehicle.model,
            year: vehicle.year,
            description: vehicle.description,
            image: vehicle.image, // Keep the filename
            imageUrl: vehicle.image 
                ? `${req.protocol}://${req.get('host')}/uploads/${vehicle.image}` 
                : null, // Construct full URL if image exists
            created_at: vehicle.created_at,
            updated_at: vehicle.updated_at,
            brand: {
                id: vehicle.brand.id,
                name: vehicle.brand.name
            },
            category: {
                id: vehicle.category.id,
                name: vehicle.category.name
            },
            fuelType: {
                id: vehicle.fuelType.id,
                name: vehicle.fuelType.name
            }
        }));

        // Send the vehicles array as response
        res.status(200).json(vehiclesWithImageUrls);

    } catch (error) {
        console.error('Error fetching vehicles:', error);
        res.status(500).json({
            message: 'Failed to fetch vehicles',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
};

/**
 * GET VEHICLE BY ID CONTROLLER
 * This function retrieves a single vehicle by its ID with all related information.
 * 
 * UPDATED: Now uses Drizzle's relational query API for better performance
 */
export const getVehicleById = async (req: Request, res: Response) => {
    try {
        // Get the vehicle ID from the URL parameters
        // Ensure id is treated as a string (Express params can be string or string[])
        const id = req.params.id as string;

        // Use Drizzle's relational query API
        const vehicle = await db.query.vehicles.findFirst({
            where: eq(vehicles.id, id),
            with: {
                brand: true,
                category: true,
                fuelType: true
            }
        });

        // If vehicle not found, return 404 error
        if (!vehicle) {
            return res.status(404).json({
                message: 'Vehicle not found'
            });
        }

        // Construct the response with image URL
        const vehicleResponse = {
            id: vehicle.id,
            model: vehicle.model,
            year: vehicle.year,
            description: vehicle.description,
            image: vehicle.image,
            imageUrl: vehicle.image 
                ? `${req.protocol}://${req.get('host')}/uploads/${vehicle.image}` 
                : null,
            created_at: vehicle.created_at,
            updated_at: vehicle.updated_at,
            brand: {
                id: vehicle.brand.id,
                name: vehicle.brand.name
            },
            category: {
                id: vehicle.category.id,
                name: vehicle.category.name
            },
            fuelType: {
                id: vehicle.fuelType.id,
                name: vehicle.fuelType.name
            }
        };

        res.status(200).json(vehicleResponse);

    } catch (error) {
        console.error('Error fetching vehicle:', error);
        res.status(500).json({
            message: 'Failed to fetch vehicle',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
};

/**
 * UPDATE VEHICLE CONTROLLER
 * This function updates a vehicle's information, including replacing its image if a new one is uploaded.
 */
export const updateVehicle = async (req: Request, res: Response) => {
    try {
        // Get the vehicle ID from the URL parameters
        // Ensure id is treated as a string
        const id = req.params.id as string;
        const { brand_id, category_id, fuel_type_id, model, year, description } = req.body;

        // First, get the existing vehicle to access the old image filename
        const [existingVehicle] = await db
            .select()
            .from(vehicles)
            .where(eq(vehicles.id, id));

        if (!existingVehicle) {
            // If vehicle doesn't exist and a file was uploaded, delete it
            if (req.file) {
                await deleteFile(req.file.filename);
            }
            return res.status(404).json({
                message: 'Vehicle not found'
            });
        }

        // ============================================================
        // NEW FOR IMAGE UPLOADING
        // ============================================================
        // Handle image update
        let imageFilename = existingVehicle.image; // Keep the old image by default

        if (req.file) {
            // A new image was uploaded
            imageFilename = req.file.filename;
            
            // Delete the old image if it exists
            if (existingVehicle.image) {
                await deleteFile(existingVehicle.image);
                console.log(`Old image deleted: ${existingVehicle.image}`);
            }
        }
        // ============================================================

        // Update the vehicle in the database
        const [updatedVehicle] = await db
            .update(vehicles)
            .set({
                brand_id,
                category_id,
                fuel_type_id,
                model,
                year: parseInt(year),
                description: description || null,
                image: imageFilename,
                updated_at: new Date()
            })
            .where(eq(vehicles.id, id))
            .returning();

        // ============================================================
        // NEW FOR IMAGE UPLOADING
        // ============================================================
        const imageUrl = updatedVehicle.image 
            ? `${req.protocol}://${req.get('host')}/uploads/${updatedVehicle.image}` 
            : null;
        // ============================================================

        res.status(200).json({
            message: 'Vehicle updated successfully',
            vehicle: {
                ...updatedVehicle,
                imageUrl
            }
        });

    } catch (error) {
        // Clean up uploaded file if update fails
        if (req.file) {
            await deleteFile(req.file.filename);
        }

        console.error('Error updating vehicle:', error);
        res.status(500).json({
            message: 'Failed to update vehicle',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
};

/**
 * DELETE VEHICLE CONTROLLER
 * This function deletes a vehicle from the database and removes its associated image file.
 */
export const deleteVehicle = async (req: Request, res: Response) => {
    try {
        // Get the vehicle ID from the URL parameters
        // Ensure id is treated as a string
        const id = req.params.id as string;

        // First, get the vehicle to access the image filename
        const [existingVehicle] = await db
            .select()
            .from(vehicles)
            .where(eq(vehicles.id, id));

        if (!existingVehicle) {
            return res.status(404).json({
                message: 'Vehicle not found'
            });
        }

        // Delete the vehicle from the database
        await db
            .delete(vehicles)
            .where(eq(vehicles.id, id));

        // ============================================================
        // NEW FOR IMAGE UPLOADING
        // ============================================================
        // Delete the associated image file if it exists
        if (existingVehicle.image) {
            await deleteFile(existingVehicle.image);
            console.log(`Image deleted: ${existingVehicle.image}`);
        }
        // ============================================================

        res.status(200).json({
            message: 'Vehicle deleted successfully'
        });

    } catch (error) {
        console.error('Error deleting vehicle:', error);
        res.status(500).json({
            message: 'Failed to delete vehicle',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
};
