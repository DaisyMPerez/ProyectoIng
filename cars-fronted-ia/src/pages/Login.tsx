/**
 * Login Page
 * Renders the login form inside a centered card layout.
 */

import LoginForm from '../components/LoginForm';

const Login = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-sm text-gray-600">Sign in to manage your cars</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;
