/**
 * SearchResults component
 * Results grid with count display, skeleton loading, and empty state
 */
import type { Car } from '../types/car';
import CarCard from './CarCard';

interface SearchResultsProps {
  results: Car[];
  total: number;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

/** Skeleton placeholder card shown while loading */
const CarCardSkeleton = () => (
  <div className="bg-white rounded-lg shadow overflow-hidden animate-pulse" aria-hidden="true">
    <div className="h-48 bg-gray-200" />
    <div className="p-4 space-y-3">
      <div className="h-4 bg-gray-200 rounded w-3/4" />
      <div className="h-3 bg-gray-200 rounded w-1/3" />
      <div className="h-3 bg-gray-200 rounded w-full" />
      <div className="h-3 bg-gray-200 rounded w-4/5" />
      <div className="flex gap-2 mt-2">
        <div className="h-5 bg-gray-200 rounded-full w-16" />
        <div className="h-5 bg-gray-200 rounded-full w-16" />
      </div>
    </div>
  </div>
);

const SearchResults = ({
  results,
  total,
  isLoading,
  error,
  onRetry,
}: SearchResultsProps) => {
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
        <svg
          className="mx-auto h-10 w-10 text-red-400 mb-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="text-base font-semibold text-red-900 mb-1">Failed to load cars</h3>
        <p className="text-sm text-red-700 mb-4">{error}</p>
        <button
          onClick={onRetry}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition text-sm font-medium"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div>
        <div className="h-5 w-32 bg-gray-200 rounded animate-pulse mb-4" aria-hidden="true" />
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          aria-label="Loading cars"
          aria-busy="true"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <CarCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (total === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
        <svg
          className="mx-auto h-14 w-14 text-gray-300 mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
          />
        </svg>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">No cars found</h3>
        <p className="text-sm text-gray-500">Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-gray-600 mb-4" aria-live="polite" aria-atomic="true">
        Showing <span className="font-semibold text-gray-900">{total}</span>{' '}
        {total === 1 ? 'car' : 'cars'}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {results.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
