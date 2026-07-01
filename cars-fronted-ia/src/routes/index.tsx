import { createRoute, redirect } from '@tanstack/react-router';
import { Route as RootRoute } from './__root';
import { tokenStorage } from '../utils/token';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/',
  beforeLoad: () => {
    const token = tokenStorage.getToken();
    if (token) {
      throw redirect({ to: '/dashboard' });
    } else {
      throw redirect({ to: '/login' });
    }
  },
});
