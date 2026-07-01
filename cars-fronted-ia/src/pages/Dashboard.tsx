import { useState, useEffect } from 'react';
import { useNavigate, Link } from '@tanstack/react-router';
import { useAuth } from '../contexts/AuthContext';
import { carsService } from '../services/cars';
import type { Car } from '../types/car';
import CarsListView from '../components/CarsListView';
//
import RegisterCarModal from '../components/RegisterCarModal';
//
import UpdateVehicleModal from '../components/UpdateVehicleModal';
import { tokenStorage } from '../utils/token';
//
import GrillaCarros from '../components/GrillaCarros';
import type { DetallesCarro } from '../types/detalles';


const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [cars, setCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<'overview' | 'cars-list' | 'detalles-carros'>('overview');
  //
   const [isRegisterCarOpen, setIsRegisterCarOpen] = useState<boolean>(false);
   //
    const [editingVehicle, setEditingVehicle] = useState<Car | null>(null);

  const fetchCars = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await carsService.getCars();
      setCars(data);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to load cars';
      setError(errorMessage);
      console.error('Error fetching cars:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleLogout = () => {
    logout();
    navigate({ to: '/login' });
  };

  const handleViewCars = () => {
    setActiveView('cars-list');
  };

  const handleBackToOverview = () => {
    setActiveView('overview');
  };

  const handleRetry = () => {
    fetchCars();
  };

  //
  const handleOpenRegisterCar = (): void => {
    setIsRegisterCarOpen(true);
  };

  const handleCloseRegisterCar = (): void => {
    setIsRegisterCarOpen(false);
  };

  const handleCarCreated = async (_car: Car): Promise<void> => {
    await fetchCars();
  };

  const handleCarsUpdate = (updatedCars: Car[]) => {
    setCars(updatedCars);
  }

  //
  /* Navega a la vista del carrusel de detalles de carros */
  const handleVerDetallesCarros = () => {
    setActiveView('detalles-carros');
  };

  /* Convierte la lista de Car[] al tipo DetallesCarro[] compatible con el carrusel */
  const carrosParaCarrusel: DetallesCarro[] = cars.map((car) => ({
    id: car.id,
    model: car.model,
    year: car.year,
    description: car.description,
    image: car.image,
    imageUrl: car.imageUrl,
    created_at: car.created_at,
    updated_at: car.updated_at,
    brand: car.brand,
    category: car.category,
    fuelType: car.fuelType,
  }));
  //

  // Show cars list view
  if (activeView === 'cars-list') {
    return (
      <>
      <CarsListView
        cars={cars}
        isLoading={isLoading}
        error={error}
        onRetry={handleRetry}
        onBack={handleBackToOverview}
        onEditClick={(car) => setEditingVehicle(car)}
        onCarsUpdate={handleCarsUpdate}
      />
      {editingVehicle && (
          <UpdateVehicleModal
            vehicle={editingVehicle}
            brands={Array.from(new Set(cars.map(c => c.brand.id))).map(id => {
              const car = cars.find(c => c.brand.id === id)!;
              return { id: car.brand.id, name: car.brand.name };
            })}
            categories={Array.from(new Set(cars.map(c => c.category.id))).map(id => {
              const car = cars.find(c => c.category.id === id)!;
              return { id: car.category.id, name: car.category.name };
            })}
            fuelTypes={Array.from(new Set(cars.map(c => c.fuelType.id))).map(id => {
              const car = cars.find(c => c.fuelType.id === id)!;
              return { id: car.fuelType.id, name: car.fuelType.name };
            })}
            token={tokenStorage.getToken() || ''}
            onClose={() => setEditingVehicle(null)}
            onSuccess={(updatedVehicle) => {
              setCars(prev => prev.map(c => c.id === updatedVehicle.id ? updatedVehicle : c));
              setEditingVehicle(null);
            }}
          />
        )}
      </>
    );
  }

  //
  if (activeView === 'detalles-carros') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Botón de regreso al dashboard */}
          <button
            onClick={handleBackToOverview}
            className="mb-6 text-indigo-600 hover:text-indigo-800 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
            aria-label="Regresar al panel principal"
          >
            <span aria-hidden="true">←</span> Volver al Panel
          </button>

          {/* Encabezado de la sección de detalles */}
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Detalles de Carros
          </h1>

          {/* Componente carrusel de detalles */}
          <GrillaCarros
            cars={carrosParaCarrusel}
            isLoading={isLoading}
            error={error}
            onRetry={handleRetry}
          />
        </div>
      </div>
    );
  }
  //

  // Show dashboard overview
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Car Management System</h1>
              <p className="text-sm text-gray-600 mt-1">
                Welcome, {user?.first_name} {user?.last_name}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* User Info Card */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">User Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Username:</span>
              <span className="ml-2 text-gray-900">{user?.username}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Email:</span>
              <span className="ml-2 text-gray-900">{user?.email}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">User ID:</span>
              <span className="ml-2 text-gray-900 font-mono text-xs">{user?.id}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Member Since:</span>
              <span className="ml-2 text-gray-900">
                {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div 
            onClick={handleViewCars}
            className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer"
          >
            <div className="text-3xl mb-2">🚗</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">View Cars</h3>
            <p className="text-sm text-gray-600">Browse all registered cars</p>
          </div>

          {/* Tarjeta de acceso al carrusel de detalles de carros */}
          <div
            onClick={handleVerDetallesCarros}
            role="button"
            tabIndex={0}
            aria-label="Ver detalles de todos los carros en carrusel"
            onKeyDown={(evento) => {
              if (evento.key === 'Enter' || evento.key === ' ') {
                handleVerDetallesCarros();
              }
            }}
            className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <div className="text-3xl mb-2">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Detalles</h3>
            <p className="text-sm text-gray-600">Ver detalles de los carros</p>
          </div>
          
          <div onClick={handleOpenRegisterCar} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer">
            <div className="text-3xl mb-2">➕</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Add Car</h3>
            <p className="text-sm text-gray-600">Register a new car</p>
          </div>
          
          <div onClick={handleViewCars} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer">
            <div className="text-3xl mb-2">✏️</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Edit Cars</h3>
            <p className="text-sm text-gray-600">Update car information</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer">
            <div className="text-3xl mb-2">🗑️</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Remove Cars</h3>
            <p className="text-sm text-gray-600">Delete car records</p>
          </div>
        </div>

        {/* Cars Summary */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Cars Overview</h2>
            <button
              onClick={handleRetry}
              className="text-sm text-indigo-600 hover:text-indigo-800"
            >
              Refresh
            </button>
          </div>
          
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
              <p className="text-gray-500 mt-4">Loading cars...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 text-red-600">
              <p className="mb-2">Failed to load cars</p>
              <button
                onClick={handleRetry}
                className="text-sm text-indigo-600 hover:text-indigo-800"
              >
                Try again
              </button>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-4xl font-bold text-indigo-600 mb-2">{cars.length}</p>
              <p className="text-gray-600">Total Registered Cars</p>
              <button
                onClick={handleViewCars}
                className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium"
              >
                View All Cars →
              </button>
              <Link to="/cars/search"
                className="mt-2 block text-indigo-600 hover:text-indigo-800 font-medium"
              >
                Advanced Search →
              </Link>
            </div>
          )}
        </div>
      </main>
      <RegisterCarModal
        isOpen={isRegisterCarOpen}
        onClose={handleCloseRegisterCar}
        onCarCreated={handleCarCreated}
      />
    </div>
  );
};

export default Dashboard;
