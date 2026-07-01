import { createRoute, redirect } from '@tanstack/react-router';
import { Route as RootRoute } from './__root';
import Dashboard from '../pages/Dashboard';
import { tokenStorage } from '../utils/token';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/dashboard',
  beforeLoad: () => {
    const token = tokenStorage.getToken();
    if (!token) {
      throw redirect({ to: '/login' });
    }
  },
  component: Dashboard,
});
