/**
 * TIPOS: DETALLES DE CARROS
 *
 * Define las interfaces TypeScript necesarias para la funcionalidad de visualización
 * de detalles de carros en el carrusel. Estos tipos son compatibles con la respuesta
 * del endpoint GET /api/cars del backend y con los tipos existentes en car.ts.
 *
 * Creado por: Jimena Venegas y Malu Vivas
 * Fecha: 22/6/2026
 */

import { z } from 'zod';

// ─────────────────────────────────────────────────────────────────────────────
// ESQUEMAS DE VALIDACIÓN CON ZOD
// Validan que los datos recibidos desde la API sean correctos y completos.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Esquema de validación para la marca del carro.
 * Verifica que el id y el nombre existan y no estén vacíos.
 */
export const marcaSchema = z.object({
  id: z.string().min(1, 'El id de la marca no puede estar vacío'),
  name: z.string().min(1, 'El nombre de la marca no puede estar vacío'),
});

/**
 * Esquema de validación para la categoría del carro.
 * Verifica que el id y el nombre existan y no estén vacíos.
 */
export const categoriaSchema = z.object({
  id: z.string().min(1, 'El id de la categoría no puede estar vacío'),
  name: z.string().min(1, 'El nombre de la categoría no puede estar vacío'),
});

/**
 * Esquema de validación para el tipo de combustible del carro.
 * Verifica que el id y el nombre existan y no estén vacíos.
 */
export const tipoCombustibleSchema = z.object({
  id: z.string().min(1, 'El id del tipo de combustible no puede estar vacío'),
  name: z.string().min(1, 'El nombre del tipo de combustible no puede estar vacío'),
});

/**
 * Esquema de validación para un carro completo recibido desde la API.
 * Verifica que todos los campos obligatorios de visualización estén presentes.
 * Nota: image e imageUrl pueden ser nulos si el carro no tiene imagen registrada.
 */
export const detallesCarroSchema = z.object({
  id: z.string().min(1, 'Este car no existe'),
  model: z.string().min(1, 'El modelo del carro no puede estar vacío'),
  year: z.number().int().positive('El año debe ser un número positivo'),
  description: z.string().nullable(),
  image: z.string().nullable(),
  imageUrl: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  brand: marcaSchema,
  category: categoriaSchema,
  fuelType: tipoCombustibleSchema,
});

/**
 * Esquema de validación para el arreglo completo de carros.
 * Verifica que la respuesta de la API sea un arreglo válido de carros.
 */
export const listaCarrosSchema = z.array(detallesCarroSchema);

// ─────────────────────────────────────────────────────────────────────────────
// INTERFACES TYPESCRIPT
// Derivadas de los esquemas Zod para garantizar consistencia entre validación y tipado.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Tipo inferido desde el esquema Zod del carro de detalles.
 * Representa la estructura completa de un carro con todos sus atributos
 * tal como los devuelve el endpoint GET /api/cars del backend.
 */
export type DetallesCarro = z.infer<typeof detallesCarroSchema>;

/**
 * Tipo que representa el arreglo de carros devuelto por la API.
 * Compatible con CarsResponse de car.ts pero con validación integrada.
 */
export type ListaCarros = z.infer<typeof listaCarrosSchema>;

/**
 * Props para el componente de carrusel de carros.
 * Recibe la lista de carros y los estados de carga/error desde el componente padre.
 */
export interface GrillaCarrosProps {
  /** Lista de carros a mostrar en la grilla */
  cars: DetallesCarro[];
  /** Indica si los datos están siendo cargados desde la API */
  isLoading: boolean;
  /** Mensaje de error si la carga falló, o null si no hay error */
  error: string | null;
  /** Función para reintentar la carga de datos desde la API */
  onRetry: () => void;
}

/**
 * Props para el componente de tarjeta individual de carro.
 * Recibe un único carro y muestra sus detalles en formato de tarjeta.
 */
export interface TarjetaCarroProps {
  /** Objeto carro con todos sus atributos a mostrar */
  car: DetallesCarro;
}
