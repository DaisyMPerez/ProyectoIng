import { createRoute, redirect } from '@tanstack/react-router';
import { Route as RootRoute } from './__root';
import Login from '../pages/Login';
import { tokenStorage } from '../utils/token';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/login',
  beforeLoad: () => {
    const token = tokenStorage.getToken();
    if (token) {
      throw redirect({ to: '/dashboard' });
    }
  },
  component: Login,
});
