import type { Car } from '../types/car';

interface DeleteCarModalProps {
  car: Car | null;
  isOpen: boolean;
  isDeleting: boolean;
  error: string | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteCarModal = ({
  car,
  isOpen,
  isDeleting,
  error,
  onConfirm,
  onCancel,
}: DeleteCarModalProps) => {
  if (!isOpen || !car) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl ring-1 ring-black/10">
        <div className="px-6 py-5 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Confirm Delete</h3>
          <p className="text-sm text-gray-600 mt-1">
            Are you sure you want to delete <span className="font-semibold">{car.brand.name} {car.model}</span>?
          </p>
        </div>

        <div className="px-6 py-4">
          {error ? (
            <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700 mb-4">
              {error}
            </div>
          ) : (
            <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-3 text-sm text-yellow-800 mb-4">
              This action cannot be undone.
            </div>
          )}

          <div className="space-y-2 text-sm text-gray-700">
            <p>
              Deleting this car will remove it from the inventory and the list of registered cars.
            </p>
            <p className="text-gray-500">
              If you do not want to delete it, choose Cancel.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:justify-end sm:gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-full bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-400"
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting…' : 'Delete Car'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteCarModal;
