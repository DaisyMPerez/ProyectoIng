import { createRoute, redirect } from '@tanstack/react-router';
import { Route as RootRoute } from './__root';
import Register from '../pages/Register';
import { tokenStorage } from '../utils/token';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/register',
  beforeLoad: () => {
    const token = tokenStorage.getToken();
    if (token) {
      throw redirect({ to: '/dashboard' });
    }
  },
  component: Register,
});
