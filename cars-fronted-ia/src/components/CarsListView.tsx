import { useState } from 'react';
import type { Car } from '../types/car';
import CarCard from './CarCard';
import DeleteCarModal from './DeleteCarModal';
import { carsService } from '../services/cars';

interface CarsListViewProps {
  cars: Car[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onBack: () => void;
  onEditClick?: (car: Car) => void;
  onCarsUpdate: (cars: Car[]) => void;
}

const CarsListView = ({ cars, isLoading, error, onRetry, onBack, onEditClick, onCarsUpdate }: CarsListViewProps) => {
  //
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleDeleteClick = (id: string) => {
    const car = cars.find((item) => item.id === id) ?? null;
    setSelectedCar(car);
    setDeleteError(null);
    setIsDeleteModalOpen(true);
  };

  const handleCancel = () => {
    setSelectedCar(null);
    setDeleteError(null);
    setIsDeleteModalOpen(false);
  };

  const handleConfirm = async () => {
    if (!selectedCar) {
      return;
    }

    setIsDeleting(true);
    setDeleteError(null);

    try {
      await carsService.deleteCar(selectedCar.id);
      const updatedCars = cars.filter((car) => car.id !== selectedCar.id);
      onCarsUpdate(updatedCars);
      setSelectedCar(null);
      setIsDeleteModalOpen(false);
    } catch (err: any) {
      const message = err?.response?.data?.message || err?.message || 'Failed to delete the car. Please try again.';
      setDeleteError(message);
      console.error('Error deleting car:', err);
    } finally {
      setIsDeleting(false);
    }
  };
  //
  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={onBack}
            className="mb-6 text-indigo-600 hover:text-indigo-800 flex items-center gap-2"
          >
            <span>←</span> Back to Dashboard
          </button>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Registered Cars</h2>
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={onBack}
            className="mb-6 text-indigo-600 hover:text-indigo-800 flex items-center gap-2"
          >
            <span>←</span> Back to Dashboard
          </button>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Registered Cars</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
            <svg
              className="mx-auto h-12 w-12 text-red-400 mb-4"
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
            <h3 className="text-lg font-semibold text-red-900 mb-2">Failed to Load Cars</h3>
            <p className="text-red-700 mb-4">{error}</p>
            <button
              onClick={onRetry}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Empty State
  if (cars.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={onBack}
            className="mb-6 text-indigo-600 hover:text-indigo-800 flex items-center gap-2"
          >
            <span>←</span> Back to Dashboard
          </button>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Registered Cars</h2>
          <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
            <svg
              className="mx-auto h-16 w-16 text-gray-400 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Cars Found</h3>
            <p className="text-gray-600 mb-4">
              There are no registered cars yet. Start by adding your first car!
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Cars List
  return (
    <div className="min-h-screen bg-gray-50">
      <DeleteCarModal
        car={selectedCar}
        isOpen={isDeleteModalOpen}
        isDeleting={isDeleting}
        error={deleteError}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={onBack}
            className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2"
          >
            <span>←</span> Back to Dashboard
          </button>
          <button
            onClick={onRetry}
            className="text-gray-600 hover:text-gray-800 flex items-center gap-2"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Refresh
          </button>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          All Registered Cars ({cars.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} onEditClick={onEditClick} onDelete={handleDeleteClick}  />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CarsListView;
