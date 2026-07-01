/**
 * Register Page
 * Renders the registration form inside a centered card layout.
 */

import RegisterForm from '../components/RegisterForm';

const Register = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Create Account</h1>
          <p className="text-sm text-gray-600">Fill in the details to get started</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
};

export default Register;
