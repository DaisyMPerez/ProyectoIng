/**
 * COMPONENTE: GRILLA DE TARJETAS DE CARROS
 *
 * Renderiza la vista de listado de carros como una grilla responsive de
 * tarjetas de vista previa. Cada tarjeta muestra una imagen destacada,
 * el modelo y la información básica del vehículo para que el usuario pueda
 * identificarlo rápidamente sin necesidad de un carrusel.
 *
 * NOTA: El componente conserva su nombre actual por compatibilidad con los
 * imports existentes, pero su comportamiento real es el de una grilla de
 * tarjetas y no el de un carrusel horizontal.
 *
 * COMPORTAMIENTO:
 * - Muestra todos los carros disponibles en una grilla responsiva.
 * - Usa 1 columna en pantallas pequeñas, 2 en pantallas medianas y 3 en pantallas grandes.
 * - Cada tarjeta ofrece feedback visual al pasar el mouse o recibir foco.
 *
 * ESTADOS:
 * - Cargando: muestra un spinner centrado con texto descriptivo.
 * - Error: muestra un mensaje de error con botón de reintento.
 * - Sin datos: muestra un estado vacío cuando no hay carros registrados.
 * - Con datos: muestra la grilla de tarjetas de vista previa.
 *
 * ACCESIBILIDAD:
 * - Usa role="list" y role="listitem" para estructurar la grilla.
 * - Incluye aria-label descriptivos para la sección principal y las tarjetas.
 * - Cada tarjeta es navegable con teclado mediante el componente DetalleTarjeta.
 *
 * Props:
 * @param cars      - Lista de carros a mostrar.
 * @param isLoading - Estado de carga desde la API.
 * @param error     - Mensaje de error o null si no hay error.
 * @param onRetry   - Función para reintentar la carga en caso de error.
 *
 * Creado por: Jimena Venegas y Malu Vivas
 * Fecha: 22/6/2026
 */

import type { GrillaCarrosProps, DetallesCarro } from '../types/detalles';
import DetalleTarjeta from './DetalleTarjeta';

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENTE GRILLA DE CARROS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Grilla de tarjetas de carros. Muestra la lista de vehículos disponibles
 * como una vista previa visual y ordenada, priorizando la claridad del
 * contenido sin implementar navegación por carrusel.
 */
const GrillaCarros = ({ cars, isLoading, error, onRetry }: GrillaCarrosProps) => {

  // ─── ESTADO: CARGANDO ────────────────────────────────────────────────────

  if (isLoading) {
    return (
      <section
        aria-label="Cargando lista de carros"
        aria-busy="true"
        className="w-full py-12"
      >
        <div className="flex flex-col items-center justify-center gap-3 text-gray-500">
          
          <div
            role="status"
            aria-label="Cargando carros, por favor espere"
            className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"
          />
          <p className="text-sm">Cargando carros...</p>
        </div>
      </section>
    );
  }

  // ─── ESTADO: ERROR ────────────────────────────────────────────────────────

  if (error) {
    return (
      <section
        aria-label="Error al cargar los carros"
        role="alert"
        className="w-full"
      >
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          {/* Icono de error, oculto para lectores de pantalla (el texto ya describe el error) */}
          <svg
            className="mx-auto h-10 w-10 text-red-400 mb-3"
            aria-hidden="true"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h3 className="text-base font-semibold text-red-900 mb-1">
            No se pudieron cargar los carros
          </h3>
          <p className="text-sm text-red-700 mb-4">{error}</p>
          <button
            onClick={onRetry}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
          >
            Reintentar
          </button>
        </div>
      </section>
    );
  }

  // ─── ESTADO: SIN DATOS ───────────────────────────────────────────────────

  if (cars.length === 0) {
    return (
      <section
        aria-label="Sin carros registrados"
        className="w-full"
      >
        <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
          <svg
            className="mx-auto h-14 w-14 text-gray-400 mb-4"
            aria-hidden="true"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 17a2 2 0 11-4 0 2 2 0 014 0zm10 0a2 2 0 11-4 0 2 2 0 014 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M13 6H5l-2 6h18l-2-6h-6zm0 0V4"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No hay carros registrados
          </h3>
          <p className="text-gray-600 text-sm">
            Aún no existen carros en el sistema para mostrar.
          </p>
        </div>
      </section>
    );
  }

  // ─── ESTADO: GRILLA CON DATOS ────────────────────────────────────────────

  return (
    /*
     * Contenedor principal de la grilla.
     * role="region" con aria-label para identificarlo como área de interés
     * en la estructura del documento para lectores de pantalla.
     */
    <section
      aria-label={`Lista de carros disponibles, ${cars.length} en total`}
      className="w-full"
    >

      {/* ─── ENCABEZADO DE LA GRILLA ──────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">
          Carros Disponibles
          <span className="ml-2 text-sm font-normal text-gray-500">
            ({cars.length} {cars.length === 1 ? 'carro' : 'carros'})
          </span>
        </h2>
      </div>

      {/* ─── GRILLA DE TARJETAS DE VISTA PREVIA ─────────────────────────── */}
      {/*
       * Grilla responsiva: 1 columna en pantallas pequeñas, 2 en medianas
       * y 3 en pantallas grandes. Cada tarjeta muestra la imagen principal
       * y la información básica del carro para que la lista sea fácil de revisar.
       */}
      <div
        role="list"
        aria-label="Tarjetas de carros"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {cars.map((carro: DetallesCarro) => (
          <div key={carro.id} role="listitem">
            <DetalleTarjeta car={carro} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default GrillaCarros;
