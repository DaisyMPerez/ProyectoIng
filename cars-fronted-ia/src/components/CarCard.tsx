import type { Car } from '../types/car';

interface CarCardProps {
  car: Car;
  onEditClick?: (car: Car) => void;
  onDelete?: (id: string) => void;
}

const CarCard = ({ car, onEditClick, onDelete }: CarCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden">
      {/* Car Image */}
      <div className="h-48 bg-gray-200 overflow-hidden shrink-0">
        {car.imageUrl ? (
          <img
            src={car.imageUrl}
            alt={`${car.brand.name} ${car.model}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 22V12h6v10" />
            </svg>
          </div>
        )}
      </div>

      {/* Car Details */}
      <div className="p-4 grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {car.brand.name} {car.model}
            </h3>
            <p className="text-sm text-gray-600">Year: {car.year}</p>
          </div>
          {onDelete ? (
            <button
              type="button"
              onClick={() => onDelete(car.id)}
              className="rounded-full border border-red-200 bg-red-50 text-red-700 px-3 py-1 text-xs font-semibold transition hover:bg-red-100"
            >
              Delete
            </button>
          ) : null}
        </div>

        <p className="text-sm text-gray-700 mb-3 line-clamp-2 grow">{car.description}</p>

        <div className="flex flex-wrap gap-2 text-xs mb-3">
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
            {car.category.name}
          </span>
          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full">
            {car.fuelType.name}
          </span>
        </div>
        {onEditClick && (
          <div className="mt-auto pt-3 border-t border-gray-100 flex justify-end">
            <button
              onClick={() => onEditClick(car)}
              className="text-indigo-600 hover:text-indigo-800 font-medium text-sm flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              Edit
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarCard;
