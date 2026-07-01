/**
 * COMPONENTE: TARJETA DE CARRO
 *
 * Muestra los detalles de un carro individual en formato de tarjeta vertical,
 * con la imagen grande en la parte superior y los datos debajo. Este formato
 * prioriza que la imagen y los detalles del carro se vean claramente, en vez
 * de un carrusel.
 *
 
 * ACCESIBILIDAD:
 * - Alt descriptivo en la imagen para lectores de pantalla
 * - Roles ARIA correctos para el contenido
 * - Contraste suficiente en todos los textos (mínimo 4.5:1 WCAG AA)
 * - Navegable con teclado (focusable)
 * - No se exponen ids de base de datos en texto visible
 *
 * SEGURIDAD:
 * - El id del carro no se muestra en texto plano visible al usuario final
 * - Los datos son solo de lectura, no hay inputs ni formularios
 *
 * Props:
 * @param car - Objeto DetallesCarro con todos los atributos a mostrar
 *
 * Creado por: Jimena Venegas y Malu Vivas
 * Fecha: 22/6/2026
 */

import type { TarjetaCarroProps } from '../types/detalles';

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENTE TARJETA CARRO
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Tarjeta vertical que muestra la imagen del carro en grande en la parte
 * superior y sus datos debajo, en el orden indicado por la especificación:
 * modelo (negrita), categoría, año, tipo de combustible y descripción.
 *

 */
const TarjetaCarro = ({ car }: TarjetaCarroProps) => {

  /**
   * Genera el texto alternativo descriptivo para la imagen del carro.
   * Este texto es utilizado por lectores de pantalla para describir la imagen
   * a personas con discapacidad visual.
   */
  const textoAltImagen = car.imageUrl
    ? `Fotografía del ${car.brand.name} ${car.model} año ${car.year}, ` +
      `categoría ${car.category.name}, combustible ${car.fuelType.name}`
    : `No hay imagen disponible para el ${car.brand.name} ${car.model}`;

  return (
    /*
     * Contenedor principal de la tarjeta.
     * - tabIndex={0}: permite navegación con teclado (Tab)
     * - role="article": semántica correcta para un elemento de contenido independiente
     * - aria-label: describe la tarjeta para lectores de pantalla
     * - transition + hover:scale: efecto de agrandamiento al pasar el mouse
     * - focus-visible: anillo de foco visible para usuarios de teclado
     */
    <article
      tabIndex={0}
      role="article"
      aria-label={`Detalles del carro: ${car.brand.name} ${car.model}, año ${car.year}`}
      className={[
        /* Estructura y espaciado: columna vertical, imagen arriba y datos abajo */
        'flex flex-col',
        'bg-white rounded-lg shadow-md',
        'overflow-hidden',
        'h-full',
        /* Interacción y accesibilidad */
        'cursor-pointer',
        'transition-transform duration-200 ease-in-out',
        'hover:scale-[1.03]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
      ].join(' ')}
    >
      {/* ─── SECCIÓN SUPERIOR: IMAGEN GRANDE DEL CARRO ───────────────────── */}
      <div
        className="w-full h-56 shrink-0 bg-gray-100 overflow-hidden"
        aria-hidden={!car.imageUrl}
      >
        {car.imageUrl ? (
          /*
           * Imagen del carro.
           * El alt es descriptivo y detallado para cumplir con accesibilidad WCAG 2.1.
           * object-cover mantiene las proporciones sin distorsionar la imagen.
           */
          <img
            src={car.imageUrl}
            alt={textoAltImagen}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          /*
           * Icono de sustitución cuando no hay imagen disponible.
           * aria-hidden="true" porque el texto alternativo ya lo describe el contenedor.
           */
          <div
            className="w-full h-full flex flex-col items-center justify-center text-gray-400"
            aria-label="Sin imagen disponible"
          >
            <svg
              className="w-16 h-16 mb-2"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Icono de auto simplificado */}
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
            <span className="text-sm text-center leading-tight">
              Sin imagen
            </span>
          </div>
        )}
      </div>

      {/* ─── SECCIÓN INFERIOR: DATOS DEL CARRO ───────────────────────────── */}
      <div className="flex flex-col justify-between p-4 flex-1 min-w-0">

        {/* Bloque superior: modelo como título principal en negrita */}
        <div>
          {/*
           * Modelo del carro: segundo elemento según la especificación,
           * mostrado como título prominente de la tarjeta.
           * Incluye la marca para dar contexto completo.
           */}
          <h3 className="text-lg font-bold text-gray-900 leading-snug truncate">
            {car.brand.name} {car.model}
          </h3>

          {/*
           * Categoría del carro: tercer elemento según la especificación.
           * Muestra el tipo de vehículo (ej: Sedán, SUV, etc.)
           */}
          <p className="text-sm text-gray-600 mt-0.5">
            <span className="sr-only">Categoría: </span>
            {car.category.name}
          </p>
        </div>

        {/* Bloque medio: año y tipo de combustible en fila */}
        <div className="flex flex-wrap gap-2 my-3">
          {/*
           * Año del carro: cuarto elemento según la especificación.
           * Badge con fondo gris claro para diferenciarlo visualmente.
           */}
          <span
            className="inline-flex items-center bg-gray-100 text-gray-700 text-xs font-medium px-2 py-0.5 rounded-full"
            aria-label={`Año de fabricación: ${car.year}`}
          >
            {car.year}
          </span>

          {/*
           * Tipo de combustible: quinto elemento según la especificación.
           * Badge verde para distinguirlo del año de forma accesible (no solo color).
           */}
          <span
            className="inline-flex items-center bg-green-100 text-green-800 text-xs font-medium px-2 py-0.5 rounded-full"
            aria-label={`Tipo de combustible: ${car.fuelType.name}`}
          >
            {car.fuelType.name}
          </span>
        </div>

        {/* Bloque inferior: descripción del carro */}
        {/*
         * Descripción: sexto y último elemento según la especificación.
         * Se limita a 3 líneas para mantener uniformidad en las tarjetas de la grilla.
         * Si es null se muestra un texto alternativo accesible.
         */}
        <p
          className="text-sm text-gray-600 leading-relaxed line-clamp-3"
          aria-label={
            car.description
              ? `Descripción: ${car.description}`
              : 'Sin descripción disponible para este carro'
          }
        >
          {car.description ?? (
            <span className="italic text-gray-400">Sin descripción disponible</span>
          )}
        </p>
      </div>
    </article>
  );
};

export default TarjetaCarro;
